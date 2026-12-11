import { textValue, type RunContext, type ToolValues } from "./types";

/**
 * 获取字段对应的文件字节；未选择文件时使用文本框的 UTF-8 编码。
 * @param values 表单值。
 * @param context 文件附件上下文。
 * @param key 输入字段键，默认 input。
 * @returns 原始字节。
 */
export function sourceBytes(values: ToolValues, context: RunContext, key = "input"): Uint8Array {
  return context.attachments[key]?.bytes ?? new TextEncoder().encode(textValue(values, key));
}

/**
 * 获取文本输入；文件按严格 UTF-8 解码，错误时提示更换文件。
 * @throws 文件不是合法 UTF-8 或没有任何输入。
 */
export function sourceText(values: ToolValues, context: RunContext, key = "input"): string {
  const attachment = context.attachments[key];
  if (!attachment) return textValue(values, key);
  // 不同工具可能把文件字段命名为 file/items；调用方传入自己的键。
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(attachment.bytes);
  } catch {
    throw new Error("文件不是合法的 UTF-8 文本，请选择文本文件");
  }
}

/** 解析必填整数，并检查允许范围。 */
export function integerField(values: ToolValues, key: string, label: string, min?: number, max?: number): number {
  const raw = textValue(values, key).trim();
  if (!/^[+-]?\d+$/u.test(raw)) throw new Error(`${label}必须是整数`);
  const value = Number(raw);
  if (!Number.isSafeInteger(value)) throw new Error(`${label}超出可处理范围`);
  if (min !== undefined && value < min) throw new Error(`${label}不能小于 ${min}`);
  if (max !== undefined && value > max) throw new Error(`${label}不能大于 ${max}`);
  return value;
}
