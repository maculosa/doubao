import { createHash, randomUUID } from "crypto";
import { integerField, sourceBytes, sourceText } from "../core/inputs";
import {
  boolValue,
  result,
  textValue,
  type FieldOption,
  type RunContext,
  type ToolDefinition,
  type ToolField,
  type ToolValues,
} from "../core/types";

/** 标准 Base64 必须由完整四字符组构成，并只在末尾使用 = 填充。 */
const BASE64_PATTERN = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/u;
/** 六位 HEX 颜色，# 可省略。 */
const HEX_COLOR_PATTERN = /^#?([0-9a-f]{6})$/iu;
/** 普通十进制或科学计数法，不接受十六进制和 Infinity。 */
const NUMBER_PATTERN = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/iu;
/** URL 百分号编码使用的十六进制字符表。 */
const HEX_DIGITS = "0123456789abcdef";

/** RGB 颜色，三个通道均为 0 到 255 的整数。 */
interface RgbColor {
  /** 红色通道。 */
  red: number;
  /** 绿色通道。 */
  green: number;
  /** 蓝色通道。 */
  blue: number;
}

/** HSL 颜色，色相为 0 到 360，饱和度和亮度为 0 到 100。 */
interface HslColor {
  /** 色相角度。 */
  hue: number;
  /** 饱和度百分比。 */
  saturation: number;
  /** 亮度百分比。 */
  lightness: number;
}

/**
 * 判断输入框或附件是否确实提供了内容。
 * @param values 表单值。
 * @param context 附件上下文。
 * @param key 输入字段键。
 * @returns 存在附件或文本非空时返回 true。
 */
function hasInput(values: ToolValues, context: RunContext, key = "input"): boolean {
  return context.attachments[key] !== undefined || textValue(values, key) !== "";
}

/**
 * 将原始字节编码为 Base64。
 * @param bytes 待编码字节。
 * @returns 标准 Base64 字符串。
 */
function encodeBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 0x8000;
  for (let start = 0; start < bytes.length; start += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(start, start + chunkSize));
  }
  return btoa(binary);
}

/**
 * 严格解码 Base64，拒绝空白、缺填充和多余字符。
 * @param raw Base64 文本。
 * @returns 解码后的原始字节。
 * @throws 输入不符合标准 Base64 规则时抛出中文修复建议。
 */
function decodeBase64(raw: string): Uint8Array {
  if (!BASE64_PATTERN.test(raw)) {
    throw new Error("Base64 格式不正确：请使用标准字母表并保留末尾正确的 = 填充，同时移除空格或换行");
  }
  const binary = atob(raw);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

/**
 * 将 Base64 解码结果按严格 UTF-8 转为文本。
 * @param bytes 已解码的字节。
 * @returns UTF-8 文本。
 * @throws 字节不是合法 UTF-8 时提示改用文本原文。
 */
function decodeUtf8Text(bytes: Uint8Array): string {
  try {
    return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
  } catch {
    throw new Error("Base64 解码结果不是合法 UTF-8 文本；请确认原文为文本，二进制内容不适合在此直接显示");
  }
}

/**
 * 执行 Base64 文本或文件编解码。
 * @param values 包含 mode 和 input 的表单值。
 * @param context 文件附件上下文。
 * @returns 编码字符串或解码后的 UTF-8 文本。
 * @throws 未提供输入、模式错误或输入无效时抛出中文错误。
 */
function runBase64(values: ToolValues, context: RunContext) {
  const mode = textValue(values, "mode");
  if (mode !== "encode" && mode !== "decode") throw new Error("请选择编码或解码模式");
  if (!hasInput(values, context)) throw new Error("请输入待处理文本，或选择一个本地文件");

  if (mode === "encode") return result(encodeBase64(sourceBytes(values, context)));
  const raw = sourceText(values, context);
  return result(decodeUtf8Text(decodeBase64(raw)));
}

/**
 * 返回 ASCII 字符对应的十六进制数值。
 * @param code 字符的 UTF-16 码元。
 * @returns 0 到 15；不是十六进制字符时返回 -1。
 */
function hexNibble(code: number): number {
  if (code >= 48 && code <= 57) return code - 48;
  if (code >= 65 && code <= 70) return code - 55;
  if (code >= 97 && code <= 102) return code - 87;
  return -1;
}

/**
 * 按 Python urllib.parse.quote 的规则对 UTF-8 字节做百分号编码。
 * @param text 待编码文本。
 * @param safe 额外保留的 ASCII 字符。
 * @returns 百分号编码字符串。
 */
function encodeUrl(text: string, safe: string): string {
  const bytes = new TextEncoder().encode(text);
  let output = "";
  for (const byte of bytes) {
    const char = String.fromCharCode(byte);
    const alphaNumeric = (byte >= 48 && byte <= 57) || (byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122);
    if (alphaNumeric || "-._~".includes(char) || (byte < 128 && safe.includes(char))) {
      output += char;
    } else {
      output += `%${HEX_DIGITS[byte >> 4]}${HEX_DIGITS[byte & 15]}`.toUpperCase();
    }
  }
  return output;
}

/**
 * 按 Python urllib.parse.unquote 的规则解码：非法 % 序列保留，坏 UTF-8 字节使用替换字符。
 * @param text 百分号编码文本。
 * @returns 解码后的文本，加号保持不变。
 */
function decodeUrl(text: string): string {
  const bytes = new TextEncoder().encode(text);
  const output = new Uint8Array(bytes.length);
  let length = 0;
  for (let index = 0; index < bytes.length;) {
    const first = bytes[index] === 37 ? hexNibble(bytes[index + 1]) : -1;
    const second = first >= 0 ? hexNibble(bytes[index + 2]) : -1;
    if (first >= 0 && second >= 0) {
      output[length] = first * 16 + second;
      length += 1;
      index += 3;
    } else {
      output[length] = bytes[index];
      length += 1;
      index += 1;
    }
  }
  return new TextDecoder("utf-8", { fatal: false, ignoreBOM: true }).decode(output.subarray(0, length));
}

/**
 * 执行 URL 百分号编解码。
 * @param values 包含 mode、input 和可选 safe 的表单值。
 * @param context 可选 UTF-8 文件附件。
 * @returns 编码或解码后的文本。
 * @throws 未提供输入、模式错误或文件不是 UTF-8 时抛出中文错误。
 */
function runUrlCodec(values: ToolValues, context: RunContext) {
  const mode = textValue(values, "mode");
  if (mode !== "encode" && mode !== "decode") throw new Error("请选择 URL 编码或解码模式");
  if (!hasInput(values, context)) throw new Error("请输入待处理文本，或选择一个 UTF-8 文本文件");
  const input = sourceText(values, context);
  if (mode === "decode") return result(decodeUrl(input));
  return result(encodeUrl(input, textValue(values, "safe")));
}

/**
 * 根据 URL 操作模式动态显示字段，仅编码时需要 safe。
 * @param values 当前表单值。
 * @returns 操作、可选保留字符和输入字段。
 */
function urlFields(values: ToolValues): ToolField[] {
  const fields: ToolField[] = [{
    key: "mode", label: "操作", kind: "select", defaultValue: "encode",
    options: [{ value: "encode", label: "编码" }, { value: "decode", label: "解码" }],
  }];
  if (textValue(values, "mode") !== "decode") {
    fields.push({
      key: "safe", label: "编码时保留的字符", kind: "text", defaultValue: "",
      placeholder: "例如 / 或 /?=", help: "仅填写需要额外保留的 ASCII 字符；字母、数字和 -._~ 默认保留",
    });
  }
  fields.push({
    key: "input", label: "输入文本或 UTF-8 文件", kind: "textarea", minHeight: "md", fileMode: "text",
    placeholder: "例如：中文 空格 或 %E4%B8%AD%E6%96%87",
  });
  return fields;
}

/**
 * 根据摘要输入来源动态显示文本框或文件选择说明。
 * @param values 当前表单值。
 * @returns 来源和算法字段，以及当前来源对应的输入字段。
 */
function hashFields(values: ToolValues): ToolField[] {
  const useFile = textValue(values, "source") === "file";
  return [
    {
      key: "source", label: "输入来源", kind: "select", defaultValue: "text",
      options: [{ value: "text", label: "文本（UTF-8）" }, { value: "file", label: "文件（原始字节）" }],
    },
    {
      key: "algorithm", label: "摘要算法", kind: "select", defaultValue: "sha256",
      options: [{ value: "sha256", label: "SHA-256" }, { value: "sha1", label: "SHA-1" }, { value: "md5", label: "MD5" }],
    },
    useFile
      ? { key: "file", label: "待摘要文件", kind: "textarea", fileMode: "bytes", help: "选择文件后直接读取原始字节；文本框内容不参与计算" }
      : { key: "text", label: "待摘要文本", kind: "textarea", minHeight: "md", defaultValue: "Hello doubao", help: "文本固定按 UTF-8 编码；清空后可计算空文本摘要" },
  ];
}

/**
 * 计算文本 UTF-8 字节或附件原始字节的摘要。
 * @param values 包含 source、algorithm 和对应输入字段。
 * @param context 文件附件上下文。
 * @returns 小写十六进制摘要。
 * @throws 未选文件、算法不受支持或运行时计算失败时抛出中文建议。
 */
function runHash(values: ToolValues, context: RunContext) {
  const algorithm = textValue(values, "algorithm");
  if (!["sha256", "sha1", "md5"].includes(algorithm)) throw new Error("请选择 sha256、sha1 或 md5 摘要算法");
  const source = textValue(values, "source");
  if (source !== "text" && source !== "file") throw new Error("请选择文本或文件作为摘要输入");
  if (source === "file" && !context.attachments.file) throw new Error("请先选择要计算摘要的本地文件");

  const key = source === "file" ? "file" : "text";
  const bytes = sourceBytes(values, context, key);
  try {
    return result(createHash(algorithm).update(bytes).digest("hex"));
  } catch {
    throw new Error(`${algorithm} 摘要计算失败；请改用 sha256，或重新选择文件后重试`);
  }
}

/**
 * 生成指定数量的 UUID v4。
 * @param values 包含 count、uppercase 和 noHyphens。
 * @returns 每行一个 UUID 的文本。
 * @throws 数量不是 1 到 100 的整数时抛出带修复建议的中文错误。
 */
function runUuid(values: ToolValues) {
  let count: number;
  try {
    count = integerField(values, "count", "生成数量", 1, 100);
  } catch (error) {
    const reason = error instanceof Error ? error.message : "生成数量无效";
    throw new Error(`${reason}；请输入 1 到 100 之间的整数`);
  }

  const uppercase = boolValue(values, "uppercase");
  const noHyphens = boolValue(values, "noHyphens");
  const identifiers = Array.from({ length: count }, () => {
    let identifier: string = randomUUID();
    if (noHyphens) identifier = identifier.replace(/-/gu, "");
    if (uppercase) identifier = identifier.toUpperCase();
    return identifier;
  });
  return result(identifiers.join("\n"));
}

/**
 * 解析并校验有界数字字段。
 * @param values 表单值。
 * @param key 字段键。
 * @param label 中文字段名。
 * @param min 允许的最小值。
 * @param max 允许的最大值。
 * @returns 校验通过的有限数值。
 * @throws 格式错误、非有限值或越界时抛出中文修复建议。
 */
function boundedNumber(values: ToolValues, key: string, label: string, min: number, max: number): number {
  const raw = textValue(values, key).trim();
  if (!NUMBER_PATTERN.test(raw)) throw new Error(`${label}必须是数字；请输入 ${min} 到 ${max} 之间的值`);
  const value = Number(raw);
  if (!Number.isFinite(value) || value < min || value > max) {
    throw new Error(`${label}超出范围；请输入 ${min} 到 ${max} 之间的有限数字`);
  }
  return value;
}

/**
 * 解析六位 HEX 颜色。
 * @param values 包含 hex 字段的表单值。
 * @returns RGB 颜色。
 * @throws HEX 格式错误时给出示例和修复建议。
 */
function parseHexColor(values: ToolValues): RgbColor {
  const raw = textValue(values, "hex").trim();
  const match = HEX_COLOR_PATTERN.exec(raw);
  if (!match || !match[1]) throw new Error("HEX 颜色格式不正确：请输入 #RRGGBB 或 RRGGBB，例如 #7c3aed");
  const hex = match[1];
  return {
    red: Number.parseInt(hex.slice(0, 2), 16),
    green: Number.parseInt(hex.slice(2, 4), 16),
    blue: Number.parseInt(hex.slice(4, 6), 16),
  };
}

/**
 * 将 RGB 转为小写六位 HEX。
 * @param rgb RGB 颜色。
 * @returns 以 # 开头的 HEX 颜色。
 */
function rgbToHex(rgb: RgbColor): string {
  const channels = [rgb.red, rgb.green, rgb.blue].map((channel) => channel.toString(16).padStart(2, "0"));
  return `#${channels.join("")}`;
}

/**
 * 对非负数执行 Python round 的银行家舍入，保持原颜色脚本的临界值行为。
 * @param value 待舍入数值。
 * @returns 最接近的整数；小数部分恰为 0.5 时取偶数。
 */
function pythonRound(value: number): number {
  const floor = Math.floor(value);
  const fraction = value - floor;
  if (fraction < 0.5) return floor;
  if (fraction > 0.5 || floor % 2 !== 0) return floor + 1;
  return floor;
}

/**
 * 将 RGB 转换为 HSL，计算顺序对应 Python colorsys.rgb_to_hls。
 * @param rgb RGB 颜色。
 * @returns 各分量取整后的 HSL 颜色。
 */
function rgbToHsl(rgb: RgbColor): HslColor {
  const red = rgb.red / 255;
  const green = rgb.green / 255;
  const blue = rgb.blue / 255;
  const maximum = Math.max(red, green, blue);
  const minimum = Math.min(red, green, blue);
  const lightness = (maximum + minimum) / 2;
  if (maximum === minimum) return { hue: 0, saturation: 0, lightness: pythonRound(lightness * 100) };

  const delta = maximum - minimum;
  const saturation = lightness <= 0.5 ? delta / (maximum + minimum) : delta / (2 - maximum - minimum);
  let hue: number;
  if (maximum === red) hue = (green - blue) / delta;
  else if (maximum === green) hue = 2 + (blue - red) / delta;
  else hue = 4 + (red - green) / delta;
  hue = (hue / 6) % 1;
  if (hue < 0) hue += 1;
  return {
    hue: pythonRound(hue * 360),
    saturation: pythonRound(saturation * 100),
    lightness: pythonRound(lightness * 100),
  };
}

/**
 * 计算 HSL 到 RGB 转换时的单个临时通道值。
 * @param first 临时亮度下界。
 * @param second 临时亮度上界。
 * @param hue 已偏移的色相。
 * @returns 0 到 1 的通道值。
 */
function hueToRgb(first: number, second: number, hue: number): number {
  const normalized = ((hue % 1) + 1) % 1;
  if (normalized < 1 / 6) return first + (second - first) * 6 * normalized;
  if (normalized < 1 / 2) return second;
  if (normalized < 2 / 3) return first + (second - first) * (2 / 3 - normalized) * 6;
  return first;
}

/**
 * 将 HSL 转换为 RGB，计算顺序对应 Python colorsys.hls_to_rgb。
 * @param hsl HSL 颜色。
 * @returns 取整后的 RGB 颜色。
 */
function hslToRgb(hsl: HslColor): RgbColor {
  const hue = hsl.hue / 360;
  const saturation = hsl.saturation / 100;
  const lightness = hsl.lightness / 100;
  if (saturation === 0) {
    const channel = pythonRound(lightness * 255);
    return { red: channel, green: channel, blue: channel };
  }
  const second = lightness <= 0.5
    ? lightness * (1 + saturation)
    : lightness + saturation - lightness * saturation;
  const first = 2 * lightness - second;
  return {
    red: pythonRound(hueToRgb(first, second, hue + 1 / 3) * 255),
    green: pythonRound(hueToRgb(first, second, hue) * 255),
    blue: pythonRound(hueToRgb(first, second, hue - 1 / 3) * 255),
  };
}

/**
 * 根据颜色模式只显示该模式需要的输入分量。
 * @param values 当前表单值。
 * @returns 模式选择和对应颜色输入字段。
 */
function colorFields(values: ToolValues): ToolField[] {
  const mode = textValue(values, "mode");
  const fields: ToolField[] = [{
    key: "mode", label: "输入格式", kind: "select", defaultValue: "hex",
    options: [{ value: "hex", label: "HEX" }, { value: "rgb", label: "RGB" }, { value: "hsl", label: "HSL" }],
  }];
  if (mode === "rgb") {
    fields.push(
      { key: "r", label: "R 红色通道", kind: "text", defaultValue: "124" },
      { key: "g", label: "G 绿色通道", kind: "text", defaultValue: "58" },
      { key: "b", label: "B 蓝色通道", kind: "text", defaultValue: "237" },
    );
  } else if (mode === "hsl") {
    fields.push(
      { key: "h", label: "H 色相（0-360）", kind: "text", defaultValue: "261" },
      { key: "s", label: "S 饱和度（0-100）", kind: "text", defaultValue: "70" },
      { key: "l", label: "L 亮度（0-100）", kind: "text", defaultValue: "58" },
    );
  } else {
    fields.push({ key: "hex", label: "HEX 颜色", kind: "text", defaultValue: "#7c3aed", placeholder: "#7c3aed 或 7c3aed" });
  }
  return fields;
}

/**
 * 执行 HEX、RGB 与 HSL 互转。
 * @param values 包含 mode 及当前模式的颜色分量。
 * @returns 三种格式的文本，以及合法 HEX 数据色。
 * @throws 颜色格式或分量范围无效时抛出中文修复建议。
 */
function runColor(values: ToolValues) {
  const mode = textValue(values, "mode");
  let rgb: RgbColor;
  let hsl: HslColor;
  if (mode === "hex") {
    rgb = parseHexColor(values);
    hsl = rgbToHsl(rgb);
  } else if (mode === "rgb") {
    rgb = {
      red: Math.trunc(boundedNumber(values, "r", "R 红色通道", 0, 255)),
      green: Math.trunc(boundedNumber(values, "g", "G 绿色通道", 0, 255)),
      blue: Math.trunc(boundedNumber(values, "b", "B 蓝色通道", 0, 255)),
    };
    hsl = rgbToHsl(rgb);
  } else if (mode === "hsl") {
    hsl = {
      hue: pythonRound(boundedNumber(values, "h", "H 色相", 0, 360)),
      saturation: pythonRound(boundedNumber(values, "s", "S 饱和度", 0, 100)),
      lightness: pythonRound(boundedNumber(values, "l", "L 亮度", 0, 100)),
    };
    rgb = hslToRgb(hsl);
  } else {
    throw new Error("请选择 HEX、RGB 或 HSL 输入格式");
  }

  const hex = rgbToHex(rgb);
  const lines = {
    hex: [`HEX: ${hex}`, `RGB: rgb(${rgb.red}, ${rgb.green}, ${rgb.blue})`, `HSL: hsl(${hsl.hue}, ${hsl.saturation}%, ${hsl.lightness}%)`],
    rgb: [`RGB: rgb(${rgb.red}, ${rgb.green}, ${rgb.blue})`, `HEX: ${hex}`, `HSL: hsl(${hsl.hue}, ${hsl.saturation}%, ${hsl.lightness}%)`],
    hsl: [`HSL: hsl(${hsl.hue}, ${hsl.saturation}%, ${hsl.lightness}%)`, `RGB: rgb(${rgb.red}, ${rgb.green}, ${rgb.blue})`, `HEX: ${hex}`],
  }[mode];
  return { ...result(lines.join("\n")), dataColor: hex };
}

/** 可换算的单位类别。 */
type UnitCategory = "length" | "weight" | "temperature";

/** 长度、重量和温度的中文单位列表。 */
const UNIT_NAMES: Record<UnitCategory, string[]> = {
  length: ["米", "千米", "厘米", "毫米", "英尺", "英寸"],
  weight: ["千克", "克", "吨", "磅", "盎司"],
  temperature: ["摄氏度", "华氏度", "开尔文"],
};

/** 长度和重量单位换算到基准单位的系数，基准分别为米和千克。 */
const UNIT_FACTORS: Record<"length" | "weight", Record<string, number>> = {
  length: { 米: 1, 千米: 1000, 厘米: 0.01, 毫米: 0.001, 英尺: 0.3048, 英寸: 0.0254 },
  weight: { 千克: 1, 克: 0.001, 吨: 1000, 磅: 0.45359237, 盎司: 0.0283495231 },
};

/** 各类别默认的起始和目标单位。 */
const DEFAULT_UNITS: Record<UnitCategory, { from: string; to: string }> = {
  length: { from: "米", to: "千米" },
  weight: { from: "千克", to: "克" },
  temperature: { from: "摄氏度", to: "华氏度" },
};

/**
 * 判断类别是否受支持。
 * @param value 表单中的类别值。
 * @returns 是 length、weight 或 temperature 时返回 true。
 */
function isUnitCategory(value: string): value is UnitCategory {
  return value === "length" || value === "weight" || value === "temperature";
}

/**
 * 生成中文单位下拉选项。
 * @param category 单位类别。
 * @returns 可用于 from/to 字段的选项。
 */
function unitOptions(category: UnitCategory): FieldOption[] {
  return UNIT_NAMES[category].map((unit) => ({ value: unit, label: unit }));
}

/**
 * 根据单位类别动态更新 from/to 选项。
 * @param values 当前表单值。
 * @returns 类别、数值、起始单位和目标单位字段。
 */
function unitFields(values: ToolValues): ToolField[] {
  const rawCategory = textValue(values, "category");
  const category = isUnitCategory(rawCategory) ? rawCategory : "length";
  return [
    {
      key: "category", label: "换算类别", kind: "select", defaultValue: "length",
      options: [{ value: "length", label: "长度" }, { value: "weight", label: "重量" }, { value: "temperature", label: "温度" }],
    },
    { key: "value", label: "数值", kind: "text", defaultValue: "1", placeholder: "支持小数和科学计数法" },
    { key: "from", label: "从", kind: "select", defaultValue: DEFAULT_UNITS[category].from, resetOn: ["category"], options: unitOptions(category) },
    { key: "to", label: "到", kind: "select", defaultValue: DEFAULT_UNITS[category].to, resetOn: ["category"], options: unitOptions(category) },
  ];
}

/**
 * 解析单位换算数值。
 * @param values 包含 value 字段的表单值。
 * @returns 有限数值。
 * @throws 为空、格式错误或结果不是有限数时抛出中文建议。
 */
function unitValue(values: ToolValues): number {
  const raw = textValue(values, "value").trim();
  if (!NUMBER_PATTERN.test(raw)) throw new Error("请输入有效数值，例如 12、-3.5 或 1e6；不要留空或包含单位名称");
  const value = Number(raw);
  if (!Number.isFinite(value)) throw new Error("数值超出可处理范围，请输入绝对值更小的数字");
  return value;
}

/**
 * 执行温度换算。
 * @param value 起始温度数值。
 * @param from 起始温度单位。
 * @param to 目标温度单位。
 * @returns 目标温度数值。
 */
function convertTemperature(value: number, from: string, to: string): number {
  const celsius = from === "摄氏度"
    ? value
    : from === "华氏度"
      ? (value - 32) * 5 / 9
      : value - 273.15;
  if (to === "摄氏度") return celsius;
  if (to === "华氏度") return celsius * 9 / 5 + 32;
  return celsius + 273.15;
}

/**
 * 执行长度、重量或温度换算，结果保留四位小数。
 * @param values 包含 category、value、from 和 to。
 * @returns 中文单位的换算等式。
 * @throws 类别或单位无效、数值非法、结果溢出时抛出中文修复建议。
 */
function runUnitConverter(values: ToolValues) {
  const rawCategory = textValue(values, "category");
  if (!isUnitCategory(rawCategory)) throw new Error("请选择长度、重量或温度类别");
  const from = textValue(values, "from");
  const to = textValue(values, "to");
  if (!UNIT_NAMES[rawCategory].includes(from) || !UNIT_NAMES[rawCategory].includes(to)) {
    throw new Error("起始或目标单位不属于当前类别；请重新选择该类别下的中文单位");
  }
  const value = unitValue(values);
  const output = rawCategory === "temperature"
    ? convertTemperature(value, from, to)
    : value * UNIT_FACTORS[rawCategory][from] / UNIT_FACTORS[rawCategory][to];
  if (!Number.isFinite(output)) throw new Error("换算结果超出可处理范围，请减小数值或改用更大的目标单位");
  return result(`${value} ${from} = ${output.toFixed(4)} ${to}`);
}

/** 格式转换工具集合；顺序作为工具分组内的展示顺序。 */
export const convertTools: ToolDefinition[] = [
  {
    id: "base64", name: "Base64 编解码", category: "convert",
    description: "文本按 UTF-8 编码，文件按原始字节编码；解码结果按 UTF-8 显示",
    keywords: ["base64", "编码", "解码", "codec", "文件"],
    fields: [
      {
        key: "mode", label: "操作", kind: "select", defaultValue: "encode",
        options: [{ value: "encode", label: "编码" }, { value: "decode", label: "解码" }],
      },
      {
        key: "input", label: "输入文本或选择文件", kind: "textarea", minHeight: "md", fileMode: "bytes",
        placeholder: "编码可输入任意文本；解码请粘贴标准 Base64",
        help: "选择文件后优先使用文件内容；解码文件也必须是合法 UTF-8 Base64 文本",
      },
    ],
    example: { mode: "encode", input: "Hello doubao" },
    run: runBase64,
  },
  {
    id: "url-codec", name: "URL 编解码", category: "convert",
    description: "按 UTF-8 对 URL 做百分号编码或解码，可指定保留字符",
    keywords: ["url", "percent", "encode", "decode", "百分号"],
    fields: urlFields,
    example: { mode: "encode", safe: "", input: "中文 空格" },
    run: runUrlCodec,
  },
  {
    id: "hash", name: "哈希摘要", category: "convert",
    description: "计算 UTF-8 文本或文件原始字节的 SHA-256、SHA-1、MD5 摘要",
    keywords: ["hash", "digest", "sha256", "sha1", "md5", "校验"],
    fields: hashFields,
    example: { source: "text", algorithm: "sha256", text: "Hello doubao" },
    run: runHash,
  },
  {
    id: "uuid", name: "UUID 生成", category: "convert",
    description: "批量生成 UUID v4，可改为大写或移除连字符",
    keywords: ["uuid", "guid", "random", "标识"],
    fields: [
      { key: "count", label: "生成数量（1-100）", kind: "text", defaultValue: "1" },
      { key: "uppercase", label: "使用大写", kind: "switch", defaultValue: false },
      { key: "noHyphens", label: "移除连字符", kind: "switch", defaultValue: false },
    ],
    example: { count: "3", uppercase: false, noHyphens: false },
    run: runUuid,
  },
  {
    id: "color", name: "颜色转换", category: "convert",
    description: "在 HEX、RGB 与 HSL 之间转换，并显示颜色预览数据",
    keywords: ["color", "hex", "rgb", "hsl", "颜色"],
    fields: colorFields,
    example: { mode: "hex", hex: "#7c3aed", r: "124", g: "58", b: "237", h: "261", s: "70", l: "58" },
    run: runColor,
  },
  {
    id: "unit-converter", name: "单位换算", category: "convert",
    description: "长度、重量和温度换算，结果保留四位小数",
    keywords: ["unit", "length", "weight", "temperature", "长度", "重量", "温度"],
    fields: unitFields,
    example: { category: "length", value: "1", from: "米", to: "千米" },
    run: runUnitConverter,
  },
];
