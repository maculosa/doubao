import type { CategoryDefinition, ToolDefinition, ToolValues } from "../core/types";
import { convertTools } from "./convert";
import { numberTools } from "./number";
import { repoTools } from "./repo";
import { textTools } from "./text";
import { timeTools } from "./time";

/** 侧栏分类及一句话用途。 */
export const categories: CategoryDefinition[] = [
  { id: "text", name: "文本与表格", description: "整理、统计、查找和转换文本" },
  { id: "number", name: "数值计算", description: "金额、百分比、整数和数列" },
  { id: "convert", name: "编码与转换", description: "Base64、URL、摘要、颜色和单位" },
  { id: "time", name: "日期与随机", description: "日期、时间戳、随机选择和标识" },
  { id: "repo", name: "仓库维护", description: "只读检查与开发记录汇总" },
];

/** 全部已迁移工具；新增实现只需在此登记。 */
export const tools: ToolDefinition[] = [
  ...textTools,
  ...numberTools,
  ...convertTools,
  ...timeTools,
  ...repoTools,
];

/** 按稳定 id 查找工具。 */
export function toolById(id: string): ToolDefinition | undefined {
  return tools.find((tool) => tool.id === id);
}

/**
 * 由字段默认值构造一份独立表单状态。
 * 动态字段在首次显示时补入默认值，切换模式不会丢失已填内容。
 */
export function initialValues(tool: ToolDefinition): ToolValues {
  const values: ToolValues = {};
  const fields = typeof tool.fields === "function" ? tool.fields({}) : tool.fields;
  for (const field of fields ?? []) {
    if (field.defaultValue !== undefined) values[field.key] = field.defaultValue;
  }
  for (const [key, value] of Object.entries(tool.example ?? {})) {
    if (values[key] === undefined) values[key] = value;
  }
  return values;
}
