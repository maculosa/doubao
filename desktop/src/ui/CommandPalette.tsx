import { colorScheme, reduceMotion, signal, Text, View, windowSize } from "nsh";
import { Command, Dialog, type CommandEntry, type CommandItem, type CommandRef } from "nsh/base";
import { favorites, recents, selectedToolId, sidebarCollapsed } from "../core/store";
import { categories, toolById } from "../tools";
import {
  buildPaletteCommands,
  type PaletteCommand,
  type PaletteGroup,
} from "../core/command-search";
import { categoryIcons, Icon, type IconName } from "./Icon";

/** 分组 id 到可见标题；相邻同组项由 Command 合并渲染。 */
const groupNames: Record<PaletteGroup, string> = {
  primary: "页面与操作",
  recent: "收藏与最近",
  "all-tools": "全部工具",
  tools: "工具",
  pages: "页面",
  actions: "操作",
};

/**
 * 将应用命令转换为原生列表项。
 * @param command 已完成排序的应用命令。
 * @returns Command 所需的唯一 id、分组和搜索词。
 */
function toCommandItem(command: PaletteCommand): CommandItem {
  return {
    id: command.id,
    label: command.label,
    group: groupNames[command.group],
    keywords: command.keywords,
  };
}

/**
 * 根据稳定命令 id 选择图标，避免每个可见行重复计算搜索结果。
 * @param id 带命名空间的命令 id。
 * @returns Icon 组件中的图标名称。
 */
function commandIcon(id: string): IconName {
  if (id.startsWith("tool:")) {
    const category = toolById(id.slice("tool:".length))?.category ?? "text";
    return categoryIcons[category];
  }
  if (id === "page:home") return "home";
  if (id === "page:stopwatch") return "stopwatch";
  if (id === "action:theme") return colorScheme() === "dark" ? "sun" : "moon";
  if (id === "action:sidebar") return "panel-left";
  return "star";
}

/** 分类名称；工具分类是静态注册表的一部分。 */
const categoryLabels = new Map(categories.map((category) => [category.id, category.name]));

/** 面板属性；打开状态和命令副作用由 App 统一持有。 */
interface CommandPaletteProps {
  /** 是否显示模态面板。 */
  open: boolean;
  /** 请求关闭；Esc、遮罩和选中命令共用。 */
  onClose: () => void;
  /** 执行已选中的命令；调用方应先关闭面板。 */
  onRun: (command: PaletteCommand) => void;
}

/**
 * 全局命令面板。
 * 查询词只保留在本次组件实例中，关闭即清空，不写入持久化存储。
 */
export function CommandPalette(props: CommandPaletteProps) {
  const query = signal("");
  let commandRef: CommandRef | undefined;

  const commands = () => buildPaletteCommands(query(), {
    favorites: favorites(),
    recents: recents(),
    currentToolId: selectedToolId(),
    theme: colorScheme(),
    sidebarCollapsed: sidebarCollapsed(),
  });
  const items = () => commands().map(toCommandItem);
  const panelWidth = () => Math.min(620, windowSize().width - 32);
  const listHeight = () => Math.min(380, Math.max(140, windowSize().height * 0.7 - 112));

  /** 关闭时立即丢弃搜索词，避免下次打开看到旧结果。 */
  const close = () => {
    query.set("");
    props.onClose();
  };

  /**
   * 执行原生选中的唯一命令。
   * @param id 带命名空间的命令 id。
   */
  const selectCommand = (id: string) => {
    const command = commands().find((entry) => entry.id === id);
    if (!command) return;
    close();
    props.onRun(command);
  };

  /**
   * 绘制一行结果；高亮由 itemClass 的 focus: 状态负责。
   * @param entry 原生列表项，包含 id、名称和快捷键提示。
   */
  const renderItem = (entry: CommandEntry) => {
    const category = entry.id.startsWith("tool:")
      ? toolById(entry.id.slice("tool:".length))?.category
      : undefined;
    return (
      <View class="min-w-0 flex-1 flex-row items-center gap-2.5">
        <Icon name={commandIcon(entry.id)} size="sm" class="tint-muted-foreground group-focus:tint-accent-foreground" />
        <Text class="min-w-0 flex-1 truncate text-sm text-popover-foreground group-focus:text-accent-foreground">
          {entry.label}
        </Text>
        <If when={!!category}>
          <Text class="shrink-0 text-xs text-muted-foreground group-focus:text-accent-foreground">
            {category ? categoryLabels.get(category) : ""}
          </Text>
        </If>
        <If when={!!entry.shortcutLabel}>
          <Text class="shrink-0 text-xs text-muted-foreground">{entry.shortcutLabel}</Text>
        </If>
      </View>
    );
  };

  return (
    <Dialog
      open={props.open}
      accessibilityLabel="搜索工具和命令"
      animation={reduceMotion() ? "none" : "fade"}
      closeOnEscape={false}
      backdropClass="bg-overlay"
      onOpenChange={({ open }) => { if (!open) close(); }}
      onOpen={() => {
        query.set("");
        commandRef?.focus();
      }}
      class="m-auto overflow-hidden rounded-(--radius) border border-border bg-popover shadow-2xl"
      style={{ width: panelWidth() }}
      testID="command-dialog"
    >
      <Command
        ref={(ref) => { commandRef = ref; }}
        items={items()}
        query={query()}
        filterable={false}
        placeholder="搜索工具或命令…"
        accessibilityLabel="工具和命令"
        searchAccessibilityLabel="搜索工具和命令"
        autoFocus
        testID="command-palette"
        onQueryChange={({ query: next }) => query.set(next)}
        onSelect={({ id }) => selectCommand(id)}
        onCancel={close}
        class="w-full bg-popover text-popover-foreground"
        searchBarClass="h-12 shrink-0 flex-row items-center gap-2 border-b border-border px-3.5"
        searchClass="h-11 flex-1 text-sm text-popover-foreground placeholder:text-muted-foreground"
        searchPrefix={<Icon name="search" size="sm" class="tint-muted-foreground" />}
        searchSuffix={(
          <View class="rounded border border-border bg-muted px-1.5 py-0.5">
            <Text class="text-[11px] text-muted-foreground">Esc</Text>
          </View>
        )}
        listClass="p-1.5"
        listStyle={{ maxHeight: listHeight() }}
        groupClass="px-2 pb-1 pt-2.5 text-xs font-medium text-muted-foreground"
        separatorClass="mx-2 my-1 h-px bg-border"
        itemClass={`group min-h-9 flex-row items-center gap-2 rounded-md px-2.5 text-sm hover:bg-accent focus:bg-accent active:bg-accent/80 ${reduceMotion() ? "" : "transition-colors duration-150"}`}
        empty={(
          <View class="items-center gap-1.5 px-6 py-10" testID="command-empty">
            <Text class="text-sm font-medium text-popover-foreground">没有找到匹配的工具或命令</Text>
            <Text class="text-xs leading-5 text-muted-foreground">试试工具名称、英文命令或分类，例如 JSON、时间戳、编码</Text>
          </View>
        )}
        footer={(
          <View class="h-9 shrink-0 flex-row items-center justify-between border-t border-border px-3.5">
            <Text class="text-[11px] text-muted-foreground">↑↓ 选择 · 回车打开 · Esc 清空/关闭</Text>
            <Text class="text-[11px] text-muted-foreground" testID="command-result-count">{commands().length} 项</Text>
          </View>
        )}
        renderItem={renderItem}
      />
    </Dialog>
  );
}
