/** 工具分类标识；顺序同时决定侧栏中的分组顺序。 */
export type ToolCategory = "text" | "number" | "convert" | "time" | "repo";

/** 表单控件类型；数值仍以字符串保存，避免输入过程中丢失精度。 */
export type FieldKind = "text" | "textarea" | "select" | "switch";

/** 下拉选项。 */
export interface FieldOption {
  /** 提交给计算函数的值。 */
  value: string;
  /** 界面显示的名称。 */
  label: string;
}

/** 一个工具输入字段的声明。 */
export interface ToolField {
  /** 表单值键名，需与计算函数读取的键一致。 */
  key: string;
  /** 可见字段名称，同时用作无障碍名称。 */
  label: string;
  /** 控件种类。 */
  kind: FieldKind;
  /** 输入为空时的提示，不能替代标签。 */
  placeholder?: string;
  /** 字段下方的帮助或边界说明。 */
  help?: string;
  /** 下拉框选项。 */
  options?: FieldOption[];
  /** 初始字符串或布尔值。 */
  defaultValue?: string | boolean;
  /** 当这些键变化时，将本字段恢复为默认值，例如单位类别变化后重置单位。 */
  resetOn?: string[];
  /** 多行文本的最小高度档位。 */
  minHeight?: "sm" | "md" | "lg";
  /** 允许用户选择本地文本或二进制文件。 */
  fileMode?: "text" | "bytes";
}

/** 表单当前值：文本字段为 string，开关为 boolean。 */
export type ToolValues = Record<string, string | boolean>;

/** 用户主动选择的文件；字节只在内存中保留。 */
export interface Attachment {
  /** 文件名，仅用于界面反馈。 */
  name: string;
  /** 原始字节；文本模式也保留，供需要字节的算法使用。 */
  bytes: Uint8Array;
}

/** 计算函数的运行上下文。 */
export interface RunContext {
  /** 按字段键存放的用户所选文件。 */
  attachments: Record<string, Attachment>;
}

/** 一条结构化结果，用于统计卡片或明细。 */
export interface ResultMetric {
  /** 指标名称。 */
  label: string;
  /** 已格式化的指标值。 */
  value: string;
}

/** 工具执行成功后的统一结果。 */
export interface ToolResult {
  /** 可复制、可导出的完整文本。 */
  text: string;
  /** 可选的结构化指标。 */
  metrics?: ResultMetric[];
  /** 颜色转换结果的数据色，不参与主题 token。 */
  dataColor?: string;
}

/** 工具定义：描述界面，并提供无副作用的执行函数。 */
export interface ToolDefinition {
  /** 稳定唯一标识，用于测试和导航。 */
  id: string;
  /** 工具名称。 */
  name: string;
  /** 一句话说明用途。 */
  description: string;
  /** 所属分类。 */
  category: ToolCategory;
  /** 搜索关键词，包含旧命令名和常见别名。 */
  keywords?: string[];
  /** 表单字段；可根据当前选项返回相关字段，专用工具可以为空。 */
  fields?: ToolField[] | ((values: ToolValues) => ToolField[]);
  /** 可一键填入的示例值。 */
  example?: ToolValues;
  /** 执行工具；输入不合法时抛出带中文修复建议的 Error。 */
  run?: (values: ToolValues, context: RunContext) => ToolResult | Promise<ToolResult>;
}

/** 分类展示信息。 */
export interface CategoryDefinition {
  id: ToolCategory;
  name: string;
  description: string;
}

/** 读取字符串字段；缺失时返回空串。 */
export function textValue(values: ToolValues, key: string): string {
  const value = values[key];
  return typeof value === "string" ? value : "";
}

/** 读取开关字段；缺失时按 false 处理。 */
export function boolValue(values: ToolValues, key: string): boolean {
  return values[key] === true;
}

/** 构造成功结果，减少各工具重复的对象样板。 */
export function result(text: string, metrics?: ResultMetric[]): ToolResult {
  return { text, metrics };
}

/** 将异常转换为可展示的中文消息。 */
export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
