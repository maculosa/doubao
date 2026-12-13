import { integerField, sourceText } from "../core/inputs";
import {
  boolValue,
  result,
  textValue,
  type RunContext,
  type ToolDefinition,
  type ToolField,
  type ToolValues,
} from "../core/types";

/** 公历日期，字段均为未做时区转换的自然年月日。 */
interface CivilDate {
  /** 年份，支持 1 至 9999。 */
  year: number;
  /** 月份，范围为 1 至 12。 */
  month: number;
  /** 日，范围由具体年月决定。 */
  day: number;
}

/** 解析后的 ISO 日期时间，时区偏移以分钟表示。 */
interface ParsedDateTime {
  /** 日期部分。 */
  date: CivilDate;
  /** 小时，0 至 23。 */
  hour: number;
  /** 分钟，0 至 59。 */
  minute: number;
  /** 秒，0 至 59。 */
  second: number;
  /** 微秒，0 至 999999。 */
  microsecond: number;
  /** 显式时区偏移；null 表示输入未带时区。 */
  offsetMinutes: number | null;
}

/** 随机整数源，接口与 Python 的 _randbelow 调用方式一致。 */
interface RandomSource {
  /** 返回大于等于 0、小于 bound 的随机整数。 */
  below(bound: number): number;
}

const DATE_FORMAT_ERROR = "日期格式应为 YYYY-MM-DD，例如 2026-12-10";
const TIME_FORMAT_ERROR = "时间格式应为 YYYY-MM-DD 或 ISO 日期时间，例如 2026-12-11 09:30:00";
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/u;
const ISO_DATE_TIME_PATTERN = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:[.,](\d+))?)?(Z|[+-]\d{2}:?\d{2})?)?$/iu;
const MICROSECONDS_PER_DAY = 86_400_000_000n;
const MICROSECONDS_PER_MINUTE = 60_000_000n;
const MICROSECONDS_PER_SECOND = 1_000_000n;

/**
 * 判断指定年份是否为公历闰年。
 * @param year 公历年份。
 * @returns 闰年返回 true，否则返回 false。
 */
function isLeapYear(year: number): boolean {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

/**
 * 获取指定年月的真实天数。
 * @param year 公历年份。
 * @param month 月份，范围为 1 至 12。
 * @returns 该月的天数。
 */
function daysInMonth(year: number, month: number): number {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

/**
 * 校验并构造一个公历日期。
 * @param year 年份。
 * @param month 月份。
 * @param day 日。
 * @returns 校验通过的日期对象。
 * @throws 当年月日超出 Python date 支持范围或不是真实日期时抛出中文错误。
 */
function civilDate(year: number, month: number, day: number): CivilDate {
  if (year < 1 || year > 9999 || month < 1 || month > 12) {
    throw new Error("日期年份或月份超出可处理范围（0001-01-01 至 9999-12-31）");
  }
  if (day < 1 || day > daysInMonth(year, month)) {
    throw new Error("日期不是真实存在的，请检查年月日（例如 2026-02-30 无效）");
  }
  return { year, month, day };
}

/**
 * 严格解析 YYYY-MM-DD 日期，不允许 Date 的自动进位。
 * @param raw 原始输入。
 * @returns 解析后的日期。
 * @throws 格式错误或日期不存在时抛出中文错误。
 */
function parseDate(raw: string): CivilDate {
  const match = DATE_PATTERN.exec(raw.trim());
  if (!match) throw new Error(DATE_FORMAT_ERROR);
  return civilDate(Number(match[1]), Number(match[2]), Number(match[3]));
}

/**
 * 将日期格式化为四位年份的 YYYY-MM-DD。
 * @param date 公历日期。
 * @returns 补零后的日期字符串。
 */
function formatDate(date: CivilDate): string {
  const year = String(date.year).padStart(4, "0");
  const month = String(date.month).padStart(2, "0");
  const day = String(date.day).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * 将公历日期转换为相对 1970-01-01 的天数。
 * @param date 已校验的公历日期。
 * @returns 公历序号，1970-01-01 为 0，之前为负数。
 */
function dayNumber(date: CivilDate): number {
  const adjustedYear = date.year - (date.month <= 2 ? 1 : 0);
  const era = Math.floor(adjustedYear / 400);
  const yearOfEra = adjustedYear - era * 400;
  const adjustedMonth = date.month + (date.month > 2 ? -3 : 9);
  const dayOfYear = Math.floor((153 * adjustedMonth + 2) / 5) + date.day - 1;
  const dayOfEra = yearOfEra * 365 + Math.floor(yearOfEra / 4) - Math.floor(yearOfEra / 100) + dayOfYear;
  return era * 146_097 + dayOfEra - 719_468;
}

/**
 * 将相对 1970-01-01 的天数还原为公历日期。
 * @param serial 公历序号。
 * @returns 还原后的日期；超出支持范围时由调用方校验。
 */
function dateFromDayNumber(serial: number): CivilDate {
  const shifted = serial + 719_468;
  const era = Math.floor(shifted / 146_097);
  const dayOfEra = shifted - era * 146_097;
  const yearOfEra = Math.floor(
    (dayOfEra - Math.floor(dayOfEra / 1460) + Math.floor(dayOfEra / 36_524) - Math.floor(dayOfEra / 146_096)) / 365,
  );
  let year = yearOfEra + era * 400;
  const dayOfYear = dayOfEra - (365 * yearOfEra + Math.floor(yearOfEra / 4) - Math.floor(yearOfEra / 100));
  const monthPrime = Math.floor((5 * dayOfYear + 2) / 153);
  const day = dayOfYear - Math.floor((153 * monthPrime + 2) / 5) + 1;
  const month = monthPrime + (monthPrime < 10 ? 3 : -9);
  if (month <= 2) year += 1;
  return { year, month, day };
}

/**
 * 获取系统当前的本地自然日期，对应 Python 的 date.today()。
 * @returns 当前本地年月日。
 */
function todayCivilDate(): CivilDate {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}

/**
 * 计算两个日期的绝对相差天数，整周之外保留余数天。
 * @param values 表单值，读取 a 与 b。
 * @returns 相差天数及存在整周时的周数说明。
 */
function diffDates(values: ToolValues) {
  const start = parseDate(textValue(values, "a"));
  const end = parseDate(textValue(values, "b"));
  const delta = Math.abs(dayNumber(end) - dayNumber(start));
  const weeks = Math.floor(delta / 7);
  const remainingDays = delta % 7;
  const lines = [`相差天数: ${delta}`];
  if (weeks > 0) lines.push(`约 ${weeks} 周 ${remainingDays} 天`);
  return result(lines.join("\n"));
}

/**
 * 计算基准日期前后指定天数的日期。
 * @param values 表单值，读取 date 与 days。
 * @returns 偏移后的 YYYY-MM-DD 日期。
 * @throws 天数不是安全整数或结果超出 0001 至 9999 年时抛出中文错误。
 */
function addDays(values: ToolValues) {
  const base = parseDate(textValue(values, "date"));
  const days = integerField(values, "days", "偏移天数");
  const targetSerial = dayNumber(base) + days;
  if (targetSerial < dayNumber({ year: 1, month: 1, day: 1 }) || targetSerial > dayNumber({ year: 9999, month: 12, day: 31 })) {
    throw new Error("结果日期超出可处理范围（0001-01-01 至 9999-12-31）");
  }
  return result(`结果日期: ${formatDate(dateFromDayNumber(targetSerial))}`);
}

/**
 * 按 Python 的逐年月日借位算法计算年龄。
 * @param values 表单值，读取 birthday 与可空的 today。
 * @returns 岁、月、天均按借位后的结果输出。
 * @throws 生日晚于参考日期或日期无效时抛出中文错误。
 */
function calculateAge(values: ToolValues) {
  const birthday = parseDate(textValue(values, "birthday"));
  const rawToday = textValue(values, "today").trim();
  const today = rawToday ? parseDate(rawToday) : todayCivilDate();
  if (dayNumber(birthday) > dayNumber(today)) throw new Error("生日日期不能晚于参考日期");

  let years = today.year - birthday.year;
  let months = today.month - birthday.month;
  let days = today.day - birthday.day;

  if (days < 0) {
    const previousMonth = today.month - 1 || 12;
    const previousYear = today.month > 1 ? today.year : today.year - 1;
    days += daysInMonth(previousYear, previousMonth);
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }
  return result(`年龄: ${years} 岁 ${months} 个月 ${days} 天`);
}

/**
 * 解析 ISO 字符串中的显式时区偏移。
 * @param raw 时区部分，例如 Z、+08:00 或 -0530。
 * @returns 相对 UTC 的分钟数，东区为正。
 * @throws 偏移小时或分钟超出常见 ISO 范围时抛出中文错误。
 */
function parseOffset(raw: string): number {
  if (raw === "Z" || raw === "z") return 0;
  const match = /^([+-])(\d{2}):?(\d{2})$/u.exec(raw);
  if (!match) throw new Error(TIME_FORMAT_ERROR);
  const hours = Number(match[2]);
  const minutes = Number(match[3]);
  if (hours > 23 || minutes > 59) throw new Error("时区偏移无效，小时不能超过 23，分钟不能超过 59");
  const sign = match[1] === "+" ? 1 : -1;
  return sign * (hours * 60 + minutes);
}

/**
 * 严格解析 YYYY-MM-DD 或常见 ISO 日期时间。
 * @param raw 原始日期或时间字符串。
 * @returns 包含微秒和可选时区偏移的解析结果。
 * @throws 格式、真实日期、时分秒或时区不合法时抛出中文错误。
 */
function parseDateTime(raw: string): ParsedDateTime {
  const match = ISO_DATE_TIME_PATTERN.exec(raw.trim());
  if (!match) throw new Error(TIME_FORMAT_ERROR);
  const date = civilDate(Number(match[1]), Number(match[2]), Number(match[3]));
  const hour = match[4] === undefined ? 0 : Number(match[4]);
  const minute = match[5] === undefined ? 0 : Number(match[5]);
  const second = match[6] === undefined ? 0 : Number(match[6]);
  if (hour > 23 || minute > 59 || second > 59) throw new Error("时间无效，时、分、秒必须分别在 00-23、00-59、00-59 范围内");
  const fraction = (match[7] ?? "").padEnd(6, "0").slice(0, 6);
  return {
    date,
    hour,
    minute,
    second,
    microsecond: Number(fraction || 0),
    offsetMinutes: match[8] === undefined ? null : parseOffset(match[8]),
  };
}

/**
 * 获取某一时刻在运行环境中的本地时区偏移。
 * @param utcMilliseconds 用于判断日期的 UTC 毫秒近似值。
 * @returns UTC 减本地时间的分钟数，例如中国时区为 -480。
 */
function localTimezoneOffset(utcMilliseconds: number): number {
  // 输入年份限定为 1 至 9999，对应毫秒数必然处于 Date 的合法范围内。
  return new Date(utcMilliseconds).getTimezoneOffset();
}

/**
 * 将年份格式化为 ISO 8601 年份字段。
 * @param year JS Date 返回的年份，可能超出 0 至 9999。
 * @returns 普通四位年份，或带正负号的六位扩展年份。
 */
function formatIsoYear(year: number): string {
  if (year >= 0 && year <= 9999) return String(year).padStart(4, "0");
  const sign = year < 0 ? "-" : "+";
  return `${sign}${String(Math.abs(year)).padStart(6, "0")}`;
}

/**
 * 将 Date 格式化为带时区偏移的 ISO 日期时间。
 * @param date 有效 Date 对象。
 * @param utc true 时输出 UTC；false 时输出运行环境本地时间。
 * @returns 例如 2026-12-10T15:43:24+00:00 的 ISO 字符串。
 */
function formatIsoDateTime(date: Date, utc: boolean): string {
  const year = utc ? date.getUTCFullYear() : date.getFullYear();
  const month = utc ? date.getUTCMonth() + 1 : date.getMonth() + 1;
  const day = utc ? date.getUTCDate() : date.getDate();
  const hour = utc ? date.getUTCHours() : date.getHours();
  const minute = utc ? date.getUTCMinutes() : date.getMinutes();
  const second = utc ? date.getUTCSeconds() : date.getSeconds();
  const millisecond = utc ? date.getUTCMilliseconds() : date.getMilliseconds();
  const timezoneOffset = utc ? 0 : -date.getTimezoneOffset();
  const sign = timezoneOffset >= 0 ? "+" : "-";
  const absoluteOffset = Math.abs(timezoneOffset);
  const fraction = millisecond === 0 ? "" : `.${String(millisecond).padStart(3, "0")}000`;
  const offset = `${sign}${String(Math.floor(absoluteOffset / 60)).padStart(2, "0")}:${String(absoluteOffset % 60).padStart(2, "0")}`;
  return `${formatIsoYear(year)}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}${fraction}${offset}`;
}

/**
 * 将 Unix 秒时间戳转换为 Unix、UTC ISO 和本地 ISO。
 * @param values 表单值，读取 timestamp 与 unit。
 * @returns 三行转换结果。
 * @throws 时间戳不是有限数字或超出 JS Date 可表示范围时抛出中文错误。
 */
function fromEpoch(values: ToolValues) {
  const raw = textValue(values, "timestamp").trim();
  if (!raw || !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/u.test(raw)) {
    throw new Error("时间戳必须是数字");
  }
  const inputValue = Number(raw);
  if (!Number.isFinite(inputValue)) throw new Error("时间戳超出可转换范围");
  const seconds = textValue(values, "unit") === "milliseconds" ? inputValue / 1000 : inputValue;
  const date = new Date(seconds * 1000);
  if (!Number.isFinite(date.getTime())) throw new Error("时间戳超出 JavaScript Date 可转换范围");
  const unixText = String(Object.is(seconds, -0) ? 0 : seconds);
  return result(`Unix 时间戳: ${unixText}\nUTC ISO: ${formatIsoDateTime(date, true)}\n本地 ISO: ${formatIsoDateTime(date, false)}`);
}

/**
 * 将日期或 ISO 时间转换为 Unix 秒，微秒用 BigInt 计算以保留负小数截断行为。
 * @param values 表单值，读取 time 与 utc 开关。
 * @returns Unix 时间戳（秒，向零取整）。
 * @throws 输入时间无效或本地时区无法确定时抛出中文错误。
 */
function toEpoch(values: ToolValues) {
  const parsed = parseDateTime(textValue(values, "time"));
  const localAsUtcMilliseconds = dayNumber(parsed.date) * 86_400_000
    + ((parsed.hour * 60 + parsed.minute) * 60 + parsed.second) * 1000;
  const useUtc = boolValue(values, "utc");
  let offsetMinutes = parsed.offsetMinutes ?? 0;
  if (useUtc) offsetMinutes = 0;
  else if (parsed.offsetMinutes === null) offsetMinutes = -localTimezoneOffset(localAsUtcMilliseconds);

  const microseconds = BigInt(dayNumber(parsed.date)) * MICROSECONDS_PER_DAY
    + BigInt(((parsed.hour * 60 + parsed.minute) * 60 + parsed.second) * 1_000_000 + parsed.microsecond)
    - BigInt(offsetMinutes) * MICROSECONDS_PER_MINUTE;
  const seconds = microseconds / MICROSECONDS_PER_SECOND;
  return result(`Unix 时间戳: ${seconds.toString()}`);
}

/**
 * 生成不指定种子的随机整数，统一使用 Math.random。
 */
class NativeRandom implements RandomSource {
  /**
   * 返回指定上界内的随机整数。
   * @param bound 排他上界，必须大于 0。
   * @returns 0 至 bound-1 的整数。
   */
  below(bound: number): number {
    return Math.floor(Math.random() * bound);
  }
}

/**
 * CPython random.Random 的 MT19937 实现，含整数种子初始化和拒绝采样。
 */
class PythonRandom implements RandomSource {
  /** MT19937 状态长度。 */
  private static readonly STATE_SIZE = 624;
  /** 扭曲偏移量。 */
  private static readonly TWIST_OFFSET = 397;
  /** 状态数组。 */
  private readonly state = new Uint32Array(PythonRandom.STATE_SIZE);
  /** 下一个待读取的状态下标，达到 624 时重新扭曲。 */
  private index = PythonRandom.STATE_SIZE;

  /**
   * 用与 Python version=2 相同的整数种子初始化随机数发生器。
   * @param seed 已取绝对值的任意精度整数种子。
   */
  constructor(seed: bigint) {
    this.initGenrand(19_650_218);
    const key: number[] = [];
    let remaining = seed;
    if (remaining === 0n) key.push(0);
    while (remaining > 0n) {
      key.push(Number(remaining & 0xffff_ffffn));
      remaining >>= 32n;
    }
    this.initByArray(key);
  }

  /**
   * 执行 MT19937 的单字初始化。
   * @param seed 初始化种子字。
   */
  private initGenrand(seed: number): void {
    this.state[0] = seed >>> 0;
    for (let index = 1; index < PythonRandom.STATE_SIZE; index += 1) {
      const previous = this.state[index - 1];
      this.state[index] = (Math.imul(1_812_433_253, previous ^ (previous >>> 30)) + index) >>> 0;
    }
  }

  /**
   * 按 CPython init_by_array 混合任意长度的 32 位种子数组。
   * @param key 小端顺序的 32 位种子字数组，不能为空。
   */
  private initByArray(key: number[]): void {
    let stateIndex = 1;
    let keyIndex = 0;
    let passes = Math.max(PythonRandom.STATE_SIZE, key.length);
    for (; passes > 0; passes -= 1) {
      const previous = this.state[stateIndex - 1];
      this.state[stateIndex] = (
        (this.state[stateIndex] ^ Math.imul(previous ^ (previous >>> 30), 1_664_525))
        + key[keyIndex] + keyIndex
      ) >>> 0;
      stateIndex += 1;
      keyIndex += 1;
      if (stateIndex >= PythonRandom.STATE_SIZE) {
        this.state[0] = this.state[PythonRandom.STATE_SIZE - 1];
        stateIndex = 1;
      }
      if (keyIndex >= key.length) keyIndex = 0;
    }
    for (let remaining = PythonRandom.STATE_SIZE - 1; remaining > 0; remaining -= 1) {
      const previous = this.state[stateIndex - 1];
      this.state[stateIndex] = (
        (this.state[stateIndex] ^ Math.imul(previous ^ (previous >>> 30), 1_566_083_941)) - stateIndex
      ) >>> 0;
      stateIndex += 1;
      if (stateIndex >= PythonRandom.STATE_SIZE) {
        this.state[0] = this.state[PythonRandom.STATE_SIZE - 1];
        stateIndex = 1;
      }
    }
    this.state[0] = 0x8000_0000;
    this.index = PythonRandom.STATE_SIZE;
  }

  /**
   * 生成一个经过 MT19937 回火的 32 位无符号整数。
   * @returns 0 至 0xffffffff 的整数。
   */
  private nextUint32(): number {
    if (this.index >= PythonRandom.STATE_SIZE) this.twist();
    let value = this.state[this.index];
    this.index += 1;
    value ^= value >>> 11;
    value ^= (value << 7) & 0x9d2c_5680;
    value ^= (value << 15) & 0xefc6_0000;
    value ^= value >>> 18;
    return value >>> 0;
  }

  /** 对全部状态字执行一次 MT19937 扭曲。 */
  private twist(): void {
    for (let index = 0; index < PythonRandom.STATE_SIZE; index += 1) {
      const next = (index + 1) % PythonRandom.STATE_SIZE;
      const mixed = (this.state[index] & 0x8000_0000) | (this.state[next] & 0x7fff_ffff);
      const twist = this.state[(index + PythonRandom.TWIST_OFFSET) % PythonRandom.STATE_SIZE]
        ^ (mixed >>> 1)
        ^ ((mixed & 1) === 1 ? 0x9908_b0df : 0);
      this.state[index] = twist >>> 0;
    }
    this.index = 0;
  }

  /**
   * 读取 Python getrandbits(k) 的低 k 位。
   * @param bits 位数，当前算法只使用 1 至 32。
   * @returns 指定位数的随机整数。
   */
  private getBits(bits: number): number {
    const value = this.nextUint32();
    return bits === 32 ? value : value >>> (32 - bits);
  }

  /**
   * 复刻 Python _randbelow_with_getrandbits 的拒绝采样。
   * @param bound 排他上界。
   * @returns 0 至 bound-1 的随机整数。
   */
  below(bound: number): number {
    const bits = 32 - Math.clz32(bound);
    let value = this.getBits(bits);
    while (value >= bound) value = this.getBits(bits);
    return value;
  }
}

/**
 * 读取并清理每行一个的候选项。
 * @param values 表单值。
 * @param context 文件附件上下文。
 * @returns 去除行首尾空白并忽略空行后的候选列表。
 * @throws 没有任何候选项或上传文件不是 UTF-8 时抛出中文错误。
 */
function readCandidates(values: ToolValues, context: RunContext): string[] {
  const raw = sourceText(values, context, "items");
  // 桌面输入推荐每行一项，同时兼容原 CLI 的逗号分隔 --items。
  const tokens = raw.includes("\n") || raw.includes("\r") ? raw.split(/\r\n|\r|\n/u) : raw.split(",");
  const items = tokens.map((item) => item.trim()).filter(Boolean);
  if (items.length === 0) throw new Error("至少提供一个候选项，每行一项");
  return items;
}

/**
 * 根据可空种子创建随机源；有种子时复刻 Python，无种子时使用 Math.random。
 * @param values 表单值，读取可空的 seed。
 * @returns 随机整数源。
 * @throws 种子不是十进制整数时抛出中文错误。
 */
function createRandom(values: ToolValues): RandomSource {
  const rawSeed = textValue(values, "seed").trim();
  if (!rawSeed) return new NativeRandom();
  if (!/^[+-]?\d+$/u.test(rawSeed)) throw new Error("随机种子必须是整数");
  try {
    return new PythonRandom(BigInt(rawSeed.replace(/^[+-]/u, "")));
  } catch {
    throw new Error("随机种子必须是有效整数");
  }
}

/**
 * 执行不重复抽样；小集合使用 Python 的池中交换算法，大集合使用去重集合算法。
 * @param items 候选项。
 * @param count 抽样数量。
 * @param random 随机整数源。
 * @returns 按抽取顺序排列的结果。
 */
function sampleCandidates(items: string[], count: number, random: RandomSource): string[] {
  const total = items.length;
  const sampled: string[] = new Array(count);
  let setSize = 21;
  if (count > 5) setSize += 4 ** Math.ceil(Math.log(count * 3) / Math.log(4));

  if (total <= setSize) {
    const pool = items.slice();
    for (let index = 0; index < count; index += 1) {
      const selected = random.below(total - index);
      sampled[index] = pool[selected];
      pool[selected] = pool[total - index - 1];
    }
    return sampled;
  }

  const selectedIndexes = new Set<number>();
  for (let index = 0; index < count; index += 1) {
    let selected = random.below(total);
    while (selectedIndexes.has(selected)) selected = random.below(total);
    selectedIndexes.add(selected);
    sampled[index] = items[selected];
  }
  return sampled;
}

/**
 * 就地交换式 Fisher-Yates 打乱，随机调用顺序与 Python shuffle 一致。
 * @param items 待打乱数组。
 * @param random 随机整数源。
 * @returns 同一个数组，便于直接格式化输出。
 */
function shuffleCandidates(items: string[], random: RandomSource): string[] {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const selected = random.below(index + 1);
    [items[index], items[selected]] = [items[selected], items[index]];
  }
  return items;
}

/**
 * 将多项结果格式化为 Python 命令行的编号列表。
 * @param items 结果项。
 * @returns 每行一个编号结果。
 */
function formatNumberedItems(items: string[]): string {
  return items.map((item, index) => `${index + 1}. ${item}`).join("\n");
}

/**
 * 随机选择、抽样或打乱候选项。
 * @param values 表单值，读取 mode、items、count 与 seed。
 * @param context 文件附件上下文。
 * @returns 单选文本或带编号的多项结果。
 * @throws 候选为空、抽样数量越界或模式不受支持时抛出中文错误。
 */
function pickItems(values: ToolValues, context: RunContext) {
  const items = readCandidates(values, context);
  const mode = textValue(values, "mode");
  const random = createRandom(values);
  if (mode === "pick") return result(items[random.below(items.length)]);
  if (mode === "sample") {
    const count = integerField(values, "count", "抽样数量", 1);
    if (count > items.length) throw new Error("抽样数量不能超过候选项数量");
    return result(formatNumberedItems(sampleCandidates(items, count, random)));
  }
  if (mode === "shuffle") return result(formatNumberedItems(shuffleCandidates(items.slice(), random)));
  throw new Error("不支持的随机选择方式");
}

/**
 * 根据日期计算方式返回当前需要的字段，切换模式时隐藏无关输入。
 * @param values 当前表单值。
 * @returns 日期模式及对应参数字段。
 */
function dateFields(values: ToolValues): ToolField[] {
  const mode = textValue(values, "mode");
  if (mode === "add") {
    return [
      { key: "mode", label: "计算方式", kind: "select", defaultValue: "diff", options: DATE_MODES },
      { key: "date", label: "基准日期", kind: "text", placeholder: "2026-12-10" },
      { key: "days", label: "偏移天数", kind: "text", defaultValue: "14", help: "负数表示向前推算" },
    ];
  }
  if (mode === "age") {
    return [
      { key: "mode", label: "计算方式", kind: "select", defaultValue: "diff", options: DATE_MODES },
      { key: "birthday", label: "出生日期", kind: "text", placeholder: "2024-02-29" },
      { key: "today", label: "参考日期", kind: "text", placeholder: "留空则使用今天", help: "按年月日借位计算，参考日期不能早于出生日期" },
    ];
  }
  return [
    { key: "mode", label: "计算方式", kind: "select", defaultValue: "diff", options: DATE_MODES },
    { key: "a", label: "开始日期", kind: "text", placeholder: "2026-12-01" },
    { key: "b", label: "结束日期", kind: "text", placeholder: "2026-12-10" },
  ];
}

/**
 * 根据时间戳方向返回字段：时间戳输入或日期时间输入。
 * @param values 当前表单值。
 * @returns 对应方向所需的表单字段。
 */
function timestampFields(values: ToolValues): ToolField[] {
  const mode = textValue(values, "mode");
  if (mode === "to-time") {
    return [
      { key: "mode", label: "转换方向", kind: "select", defaultValue: "from-time", options: TIMESTAMP_MODES },
      { key: "time", label: "日期或 ISO 时间", kind: "text", placeholder: "2026-12-11 09:30:00", help: "支持 YYYY-MM-DD、ISO 日期时间和显式时区" },
      { key: "utc", label: "按 UTC 解析", kind: "switch", defaultValue: false, help: "关闭时，未带时区的时间按本地时区解析；已带时区的输入仍按原时区" },
    ];
  }
  return [
    { key: "mode", label: "转换方向", kind: "select", defaultValue: "from-time", options: TIMESTAMP_MODES },
    { key: "timestamp", label: "Unix 时间戳", kind: "text", placeholder: "1796917404" },
    { key: "unit", label: "时间戳单位", kind: "select", defaultValue: "seconds", options: [{ value: "seconds", label: "秒" }, { value: "milliseconds", label: "毫秒" }] },
  ];
}

/**
 * 根据随机工具模式返回字段，仅抽样时显示数量。
 * @param values 当前表单值。
 * @returns 模式、候选项、可选数量与种子字段。
 */
function choiceFields(values: ToolValues): ToolField[] {
  const fields: ToolField[] = [
    { key: "mode", label: "选择方式", kind: "select" as const, defaultValue: "pick", options: CHOICE_MODES },
    { key: "items", label: "候选项", kind: "textarea" as const, minHeight: "md" as const, fileMode: "text", placeholder: "每行一项，例如：\n早饭\n午饭\n晚饭", help: "忽略空行和每行首尾空白；可粘贴文本或选择本地 UTF-8 文本文件" },
  ];
  if (textValue(values, "mode") === "sample") {
    fields.push({ key: "count", label: "抽样数量", kind: "text" as const, defaultValue: "2" });
  }
  fields.push({ key: "seed", label: "随机种子（可空）", kind: "text" as const, placeholder: "例如 42", help: "填写整数后结果可复现；留空则每次随机" });
  return fields;
}

/** 日期计算的三种模式。 */
const DATE_MODES = [
  { value: "diff", label: "计算日期差" },
  { value: "add", label: "日期加减天数" },
  { value: "age", label: "计算年龄" },
];

/** 时间戳转换的两个方向。 */
const TIMESTAMP_MODES = [
  { value: "from-time", label: "时间戳转日期" },
  { value: "to-time", label: "日期转时间戳" },
];

/** 随机选择的三种模式。 */
const CHOICE_MODES = [
  { value: "pick", label: "随机选择一项" },
  { value: "sample", label: "随机抽取多项" },
  { value: "shuffle", label: "打乱顺序" },
];

/** 日期、时间戳与随机选择工具定义。 */
export const timeTools: ToolDefinition[] = [
  {
    id: "date-calculator",
    name: "日期计算",
    category: "time",
    description: "计算日期差、推算偏移日期或按年月日计算年龄",
    keywords: ["date", "diff", "add", "age", "日期差", "年龄"],
    fields: dateFields,
    example: { mode: "diff", a: "2026-12-01", b: "2026-12-10", date: "2026-12-10", days: "14", birthday: "2024-02-29", today: "2026-12-10" },
    run: (values) => {
      const mode = textValue(values, "mode");
      if (mode === "add") return addDays(values);
      if (mode === "age") return calculateAge(values);
      if (mode === "diff" || mode === "") return diffDates(values);
      throw new Error("不支持的日期计算方式");
    },
  },
  {
    id: "timestamp-converter",
    name: "时间戳转换",
    category: "time",
    description: "Unix 秒或毫秒与 UTC、本地 ISO 日期时间互转",
    keywords: ["unix", "timestamp", "epoch", "时间戳", "UTC"],
    fields: timestampFields,
    example: { mode: "from-time", timestamp: "1796917404", unit: "seconds", time: "2026-12-11", utc: true },
    run: (values) => textValue(values, "mode") === "to-time" ? toEpoch(values) : fromEpoch(values),
  },
  {
    id: "choice-picker",
    name: "随机选择",
    category: "time",
    description: "随机单选、不重复抽样或打乱顺序，可使用固定种子复现",
    keywords: ["random", "choice", "sample", "shuffle", "抽签", "随机"],
    fields: choiceFields,
    example: { mode: "pick", items: "早饭\n午饭\n晚饭", seed: "42", count: "2" },
    run: pickItems,
  },
];
