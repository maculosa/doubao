import { Clipboard, signal, Scroll, Text, View } from "nsh";
import { errorMessage, type ToolResult } from "../core/types";
import { Button } from "./Button";
import { Icon } from "./Icon";

/** 结果面板：空态、错误、统计卡片和可复制正文共用一个出口。 */
export function ResultPanel(props: {
  result: ToolResult | null;
  error: string | null;
  running: boolean;
  hasRun: boolean;
}) {
  const copied = signal(false);
  const copy = async () => {
    if (!props.result?.text) return;
    try {
      await Clipboard.writeText(props.result.text);
      copied.set(true);
      setTimeout(() => copied.set(false), 1600);
    } catch (error) {
      // 剪贴板不可用时保留可选择文本，用户仍可手动复制。
      console.warn(errorMessage(error));
    }
  };

  return (
    <View class="min-h-0 flex-1 gap-3">
      <View class="flex-row items-center justify-between gap-3">
        <Text role="header" class="text-sm font-semibold text-foreground">结果</Text>
        <If when={!!props.result}>
          <View class="flex-row items-center gap-1">
            <Button size="sm" variant="ghost" onPress={copy} accessibilityLabel="复制结果">
              <Icon name={copied() ? "check" : "copy"} size="sm" class="tint-primary" />
              <Text class="text-xs text-foreground">{copied() ? "已复制" : "复制"}</Text>
            </Button>
          </View>
        </If>
      </View>

      <If when={props.running}>
        <View class="gap-2 rounded-(--radius) border border-border bg-card p-4">
          <Text class="text-sm text-muted-foreground">正在处理本地数据…</Text>
        </View>
      </If>

      <If when={!!props.error && !props.running}>
        <View class="gap-2 rounded-(--radius) border border-destructive/40 bg-destructive/5 p-4">
          <Text class="text-sm font-medium text-destructive">无法完成计算</Text>
          <View selectable>
            <Text class="text-sm leading-6 text-destructive">{props.error}</Text>
          </View>
        </View>
      </If>

      <If when={!props.error && !props.result && !props.running}>
        <View class="min-h-52 flex-1 items-center justify-center gap-3 rounded-(--radius) border border-dashed border-border bg-card/50 p-8">
          <View class="size-11 items-center justify-center rounded-(--radius) bg-secondary">
            <Icon name="sparkles" size="md" class="tint-primary" />
          </View>
          <Text class="text-sm font-medium text-foreground">{props.hasRun ? "没有可显示的结果" : "准备就绪"}</Text>
          <Text class="max-w-72 text-center text-xs leading-5 text-muted-foreground">
            {props.hasRun ? "请检查输入后重新运行" : "填写左侧内容并运行，结果会显示在这里。所有数据仅在本机处理。"}
          </Text>
        </View>
      </If>

      <If when={!!props.result && !props.running}>
        <Scroll class="min-h-0 flex-1 rounded-(--radius) border border-border bg-card" contentClass="gap-4 p-4">
          <If when={!!props.result?.dataColor}>
            <View class="h-16 rounded-md border border-border" style={{ backgroundColor: props.result?.dataColor }} />
          </If>
          <If when={(props.result?.metrics?.length ?? 0) > 0}>
            <View class="flex-row flex-wrap gap-2">
              <Each of={props.result?.metrics ?? []} key={(metric) => metric.label}>
                {(metric) => (
                  <View class="min-w-28 flex-1 gap-1 rounded-md bg-muted p-3">
                    <Text class="text-xs text-muted-foreground">{metric().label}</Text>
                    <Text class="text-lg font-semibold tabular-nums text-foreground">{metric().value}</Text>
                  </View>
                )}
              </Each>
            </View>
          </If>
          <View selectable>
            <Text class="font-mono text-sm leading-6 text-foreground">{props.result?.text ?? ""}</Text>
          </View>
        </Scroll>
      </If>
    </View>
  );
}
