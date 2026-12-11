import { Text, View } from "nsh";
import { Input, Select, Switch } from "nsh/base";
import type { ToolField } from "../core/types";
import { Icon } from "./Icon";

/** 输入框共享的边框、焦点与错误样式。 */
const inputClass = "w-full rounded-(--radius) border border-input bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20";

/**
 * 渲染一个带可见标签、帮助或错误信息的工具字段。
 * 控件值由 ToolWorkspace 持有，避免形成第二份隐藏状态。
 */
export function Field(props: {
  field: ToolField;
  value: string | boolean;
  error?: string;
  onChange: (value: string | boolean) => void;
  onPickFile?: () => void;
  fileName?: string;
}) {
  const field = props.field;
  const message = props.error ?? field.help;
  const height = field.minHeight === "lg" ? "min-h-56" : field.minHeight === "md" ? "min-h-36" : "min-h-24";

  return (
    <View class="gap-1.5">
      <If when={field.kind !== "switch"}>
        <Text class="text-sm font-medium text-foreground">{field.label}</Text>
      </If>

      <If when={field.kind === "text" || field.kind === "textarea"}>
        <Input
          value={typeof props.value === "string" ? props.value : ""}
          onChange={({ value }) => props.onChange(value)}
          placeholder={field.placeholder}
          accessibilityLabel={field.label}
          testID={`field-${field.key}`}
          accessibilityState={{ invalid: !!props.error }}
          multiline={field.kind === "textarea"}
          submitBehavior={field.kind === "textarea" ? "newline" : "blurAndSubmit"}
          autoCapitalize="none"
          autoCorrect={false}
          class={`${inputClass} ${field.kind === "textarea" ? height : "min-h-9"} ${props.error ? "border-destructive" : ""}`}
        />
      </If>

      <If when={field.kind === "select"}>
        <Select
          items={(field.options ?? []).map((option) => ({ value: option.value, title: option.label }))}
          value={typeof props.value === "string" ? props.value : null}
          onChange={({ value }) => value !== null && props.onChange(value)}
          accessibilityLabel={field.label}
          searchable={(field.options?.length ?? 0) > 8}
          popupClass="rounded-(--radius) border border-border bg-popover p-1 shadow-lg"
          itemClass="rounded-md px-2.5 py-2 text-sm text-popover-foreground focus:bg-accent selected:bg-secondary selected:text-secondary-foreground"
          trigger={
            <View
              testID={`select-${field.key}`}
              accessibilityLabel={field.label}
              class={`min-h-9 flex-row items-center justify-between gap-3 rounded-(--radius) border border-input bg-card px-3 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/20 ${props.error ? "border-destructive" : ""}`}
            >
              <Text class="flex-1 text-sm text-foreground">
                {field.options?.find((option) => option.value === props.value)?.label ?? "请选择"}
              </Text>
              <Icon name="chevron-down" size="sm" class="tint-muted-foreground" />
            </View>
          }
        />
      </If>

      <If when={field.kind === "switch"}>
        <Switch
          checked={props.value === true}
          onChange={({ checked }) => props.onChange(checked)}
          accessibilityLabel={field.label}
          class="min-h-8 flex-row items-center gap-2"
          trackClass="h-6 w-10 rounded-full bg-input p-0.5 transition-colors duration-150 checked:bg-primary disabled:opacity-40"
          thumbClass="size-5 rounded-full bg-card shadow-sm transition-transform duration-150 checked:translate-x-4"
        >
          <Text class="text-sm text-foreground">{field.label}</Text>
        </Switch>
      </If>

      <If when={!!field.fileMode}>
        <View class="flex-row items-center gap-2">
          <ButtonPickFile label={field.label} onPick={props.onPickFile} />
          <Text class="flex-1 text-xs text-muted-foreground">{props.fileName ?? "未选择文件；也可直接粘贴文本"}</Text>
        </View>
      </If>

      <If when={!!message}>
        <Text class={`text-xs leading-5 ${props.error ? "text-destructive" : "text-muted-foreground"}`}>{message}</Text>
      </If>
    </View>
  );
}

/** 文件选择按钮单独封装，保持字段主体简洁。 */
function ButtonPickFile(props: { label: string; onPick?: () => void }) {
  return (
    <View
      role="button"
      accessibilityLabel={`选择${props.label}文件`}
      onPress={props.onPick}
      class="min-h-7 flex-row items-center gap-1.5 rounded-md border border-input px-2.5 py-1 hover:bg-accent active:bg-accent/80 focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Icon name="file" size="sm" class="tint-muted-foreground" />
      <Text class="text-xs text-foreground">选择文件</Text>
    </View>
  );
}
