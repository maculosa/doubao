import { batch, Picker, Scroll, signal, Text, View } from "nsh";
import { getDraft, saveDraft } from "../core/store";
import {
  errorMessage,
  type Attachment,
  type ToolDefinition,
  type ToolResult,
  type ToolValues,
} from "../core/types";
import { initialValues } from "../tools";
import { Button } from "./Button";
import { Field } from "./Field";
import { Icon } from "./Icon";
import { ResultPanel } from "./ToolShell";

/** 当前工具的执行状态，随组件创建并在切换工具时销毁。 */
type RunState = {
  result: ToolResult | null;
  error: string | null;
  running: boolean;
  hasRun: boolean;
};

/**
 * 单个工具的工作区。
 * 组件只创建一次；所有输入与结果都从 signal 在读取处更新。
 */
export function ToolWorkspace(props: { tool: ToolDefinition }) {
  const existing = getDraft(props.tool.id);
  const values = signal<ToolValues>(existing ?? initialValues(props.tool));
  const attachments = signal<Record<string, Attachment>>({});
  const runState = signal<RunState>({ result: null, error: null, running: false, hasRun: false });
  const fieldErrors = signal<Record<string, string>>({});
  let revision = 0;

  const resolveFields = (current: ToolValues) => {
    const definitionFields = props.tool.fields;
    if (typeof definitionFields === "function") return definitionFields(current);
    return definitionFields ?? [];
  };
  const fields = () => resolveFields(values());

  const updateField = (key: string, value: string | boolean) => {
    batch(() => {
      values.update((current) => {
        const next = { ...current, [key]: value };
        // 动态字段首次出现时补入默认值；已填写的同名字段保持不变。
        const currentFields = resolveFields(next);
        for (const field of currentFields) {
          const shouldReset = field.resetOn?.includes(key) && field.defaultValue !== undefined;
          if ((next[field.key] === undefined || shouldReset) && field.defaultValue !== undefined) {
            next[field.key] = field.defaultValue;
          }
        }
        return next;
      });
      fieldErrors.update((errors) => ({ ...errors, [key]: "" }));
    });
    saveDraft(props.tool.id, values());
    runState.set({ result: null, error: null, running: false, hasRun: false });
    revision += 1;
  };

  const loadExample = () => {
    const example = props.tool.example ?? initialValues(props.tool);
    values.set({ ...values(), ...example });
    saveDraft(props.tool.id, values());
    runState.set({ result: null, error: null, running: false, hasRun: false });
    revision += 1;
  };

  const pickFile = async (key: string) => {
    try {
      const picked = await Picker.pickFiles({ multiple: false });
      const file = picked[0]?.file;
      if (!file) return;
      const bytes = new Uint8Array(await file.arrayBuffer());
      attachments.update((current) => ({ ...current, [key]: { name: file.name, bytes } }));
      updateField(key, values()[key] ?? "");
    } catch (error) {
      runState.update((state) => ({ ...state, error: `无法读取所选文件：${errorMessage(error)}` }));
    }
  };

  const run = async () => {
    if (!props.tool.run || runState().running) return;
    const currentRevision = ++revision;
    runState.set({ result: null, error: null, running: true, hasRun: true });
    try {
      const result = await props.tool.run(values(), { attachments: attachments() });
      if (currentRevision !== revision) return;
      runState.set({ result, error: null, running: false, hasRun: true });
    } catch (error) {
      if (currentRevision !== revision) return;
      const message = errorMessage(error);
      runState.set({ result: null, error: message, running: false, hasRun: true });
      const firstField = fields()[0]?.key;
      if (firstField) fieldErrors.set({ [firstField]: message });
    }
  };

  return (
    <View class="min-h-0 flex-1 flex-row">
      <View class="min-h-0 w-[420px] shrink-0 border-r border-border">
        {/* 标题与执行操作保持固定，只有字段随表单滚动。 */}
        <View class="shrink-0 gap-4 px-6 pb-5 pt-6">
          <View class="gap-2">
            <Text role="header" class="text-xl font-semibold text-foreground">{props.tool.name}</Text>
            <Text class="text-sm leading-6 text-muted-foreground">{props.tool.description}</Text>
          </View>

          <View class="flex-row items-center gap-2">
            <Button variant="primary" onPress={() => void run()} disabled={runState().running} testID="run-tool">
              <Icon name="play" size="sm" class="tint-primary-foreground" />
              <Text class="text-sm font-medium text-primary-foreground">{runState().running ? "处理中" : "运行"}</Text>
            </Button>
            <Button variant="ghost" onPress={loadExample}>
              <Icon name="reset" size="sm" class="tint-muted-foreground" />
              <Text class="text-xs text-muted-foreground">填入示例</Text>
            </Button>
          </View>
        </View>

        <Scroll class="min-h-0 flex-1" contentClass="gap-5 px-6 pb-6">
          <Each of={fields()} key={(field) => field.key}>
            {(field) => (
              <Field
                field={field()}
                value={values()[field().key] ?? field().defaultValue ?? ""}
                error={fieldErrors()[field().key]}
                onChange={(next) => updateField(field().key, next)}
                onPickFile={() => void pickFile(field().key)}
                fileName={attachments()[field().key]?.name}
              />
            )}
          </Each>
        </Scroll>
      </View>

      <View class="min-w-0 flex-1 bg-background p-6">
        <ResultPanel
          result={runState().result}
          error={runState().error}
          running={runState().running}
          hasRun={runState().hasRun}
        />
      </View>
    </View>
  );
}
