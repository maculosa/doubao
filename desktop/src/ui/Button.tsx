import { Text, type JSX } from "nsh";
import { Button as BaseButton, Tooltip } from "nsh/base";

/** 按钮语义变体；页面不直接指定颜色。 */
type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
/** 按钮尺寸，高度、内边距和文字一起变化。 */
type ButtonSize = "sm" | "md";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/80",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 active:bg-secondary/70",
  outline: "border border-input bg-card text-foreground hover:bg-accent active:bg-accent/80",
  ghost: "text-muted-foreground hover:bg-accent hover:text-accent-foreground active:bg-accent/80",
  danger: "border border-destructive/40 bg-card text-destructive hover:bg-destructive/10 active:bg-destructive/15",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-7 gap-1.5 rounded-md px-2.5 text-xs",
  md: "min-h-9 gap-2 rounded-(--radius) px-3.5 text-sm",
};

/**
 * 应用统一按钮，封装 nsh/base 的键盘与无障碍行为。
 * @param variant 语义外观。
 * @param size 控件尺寸。
 * @param disabled 是否禁用。
 * @param selected 侧栏/工具行等选中状态。
 * @param accessibilityLabel 图标按钮的可读名称。
 * @param tooltip 桌面端悬停或键盘聚焦时显示的补充说明。
 * @param onPress 激活回调。
 */
export function Button(props: {
  children: JSX.Element;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  selected?: boolean;
  accessibilityLabel?: string;
  tooltip?: string;
  testID?: string;
  class?: string;
  onPress?: () => void;
}) {
  return (
    <BaseButton
      onPress={props.onPress}
      disabled={props.disabled}
      selected={props.selected}
      accessibilityLabel={props.accessibilityLabel}
      testID={props.testID}
      tooltip={props.tooltip ? (
        <Tooltip
          class="rounded-md border border-border bg-popover px-2 py-1 shadow-sm"
          startingClass="opacity-0"
          endingClass="opacity-0"
        >
          <Text class="text-xs text-popover-foreground">{props.tooltip}</Text>
        </Tooltip>
      ) : undefined}
      class={`flex-row items-center justify-center transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-40 ${variants[props.variant ?? "outline"]} ${sizes[props.size ?? "md"]} ${props.class ?? ""}`}
    >
      {props.children}
    </BaseButton>
  );
}
