/** 十进制数：value = units / 10^scale。用 BigInt 避免金额与统计浮点误差。 */
export interface DecimalValue {
  units: bigint;
  scale: number;
}

const ZERO: DecimalValue = { units: 0n, scale: 0 };

/**
 * 解析普通十进制或科学计数法。
 * @param raw 用户输入。
 * @returns 规范化后的十进制值；空串、NaN、Infinity 均抛出错误。
 */
export function parseDecimal(raw: string): DecimalValue {
  const text = raw.trim();
  const match = /^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/.exec(text);
  if (!match || (!match[2] && !match[3])) throw new Error(`“${raw}”不是有效数字`);

  const sign = match[1] === "-" ? -1n : 1n;
  const fraction = match[3] ?? "";
  const exponent = Number(match[4] ?? "0");
  if (!Number.isSafeInteger(exponent) || Math.abs(exponent) > 1000) {
    throw new Error(`“${raw}”的指数超出可处理范围`);
  }

  let units = BigInt(`${match[2] || "0"}${fraction}`) * sign;
  let scale = fraction.length - exponent;
  if (scale < 0) {
    units *= 10n ** BigInt(-scale);
    scale = 0;
  }
  return normalize({ units, scale });
}

/** 去掉小数末尾多余的零。 */
export function normalize(value: DecimalValue): DecimalValue {
  let { units, scale } = value;
  if (units === 0n) return ZERO;
  while (scale > 0 && units % 10n === 0n) {
    units /= 10n;
    scale -= 1;
  }
  return { units, scale };
}

/** 将两个值对齐到同一小数位。 */
function align(left: DecimalValue, right: DecimalValue): [bigint, bigint, number] {
  const scale = Math.max(left.scale, right.scale);
  const a = left.units * 10n ** BigInt(scale - left.scale);
  const b = right.units * 10n ** BigInt(scale - right.scale);
  return [a, b, scale];
}

/** 加法。 */
export function addDecimal(left: DecimalValue, right: DecimalValue): DecimalValue {
  const [a, b, scale] = align(left, right);
  return normalize({ units: a + b, scale });
}

/** 减法。 */
export function subtractDecimal(left: DecimalValue, right: DecimalValue): DecimalValue {
  const [a, b, scale] = align(left, right);
  return normalize({ units: a - b, scale });
}

/** 乘法。 */
export function multiplyDecimal(left: DecimalValue, right: DecimalValue): DecimalValue {
  return normalize({ units: left.units * right.units, scale: left.scale + right.scale });
}

/**
 * 除法，保留约 28 位有效数字并去除尾零。
 * @param significantDigits 有效数字位数，默认 28，与原 Decimal 上下文一致。
 */
export function divideDecimal(left: DecimalValue, right: DecimalValue, significantDigits = 28): DecimalValue {
  if (right.units === 0n) throw new Error("除数不能为 0");
  const magnitude = decimalMagnitude(left) - decimalMagnitude(right);
  const precision = Math.max(0, significantDigits - magnitude - 1);
  const scale = precision + right.scale - left.scale;
  let units: bigint;
  if (scale >= 0) {
    units = (left.units * 10n ** BigInt(scale)) / right.units;
  } else {
    units = left.units / (right.units * 10n ** BigInt(-scale));
  }
  return normalize({ units, scale: Math.max(0, precision) });
}

/** 返回十进制数量级 floor(log10(abs(value)))；0 的数量级为 0。 */
function decimalMagnitude(value: DecimalValue): number {
  if (value.units === 0n) return 0;
  return (value.units < 0n ? -value.units : value.units).toString().length - value.scale - 1;
}

/** 比较两个十进制值，返回 -1、0 或 1。 */
export function compareDecimal(left: DecimalValue, right: DecimalValue): number {
  const [a, b] = align(left, right);
  return a < b ? -1 : a > b ? 1 : 0;
}

/** 按 ROUND_HALF_UP 保留指定小数位。 */
export function roundDecimal(value: DecimalValue, places: number): DecimalValue {
  if (value.scale <= places) return value;
  const remove = value.scale - places;
  const divisor = 10n ** BigInt(remove);
  const negative = value.units < 0n;
  const absolute = negative ? -value.units : value.units;
  let quotient = absolute / divisor;
  if ((absolute % divisor) * 2n >= divisor) quotient += 1n;
  return normalize({ units: negative ? -quotient : quotient, scale: places });
}

/** 格式化为普通十进制字符串，不使用科学计数法。 */
export function formatDecimal(value: DecimalValue): string {
  const normalized = normalize(value);
  const negative = normalized.units < 0n;
  const digits = (negative ? -normalized.units : normalized.units).toString();
  if (normalized.scale === 0) return `${negative ? "-" : ""}${digits}`;
  const padded = digits.padStart(normalized.scale + 1, "0");
  const split = padded.length - normalized.scale;
  return `${negative ? "-" : ""}${padded.slice(0, split)}.${padded.slice(split)}`;
}

/** 保留两位小数并格式化，对应原工具的金额/百分比输出。 */
export function fixed2(value: DecimalValue): string {
  const rounded = roundDecimal(value, 2);
  const whole = formatDecimal(rounded);
  if (rounded.scale === 0) return `${whole}.00`;
  const [integer, fraction = ""] = whole.split(".");
  return `${integer}.${fraction.padEnd(2, "0")}`;
}

/** 转换为 Number，仅用于绘图或确定不会超出安全范围的场景。 */
export function toNumber(value: DecimalValue): number {
  return Number(formatDecimal(value));
}
