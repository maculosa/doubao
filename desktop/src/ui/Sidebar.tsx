import { Scroll, Text, View } from "nsh";
import { titleBar } from "nsh/desktop";
import { Input } from "nsh/base";
import { Button } from "./Button";
import {
  favorites,
  recents,
  searchQuery,
  selectedToolId,
  selectTool,
  toggleFavorite,
} from "../core/store";
import type { ToolCategory, ToolDefinition } from "../core/types";
import { categories, tools } from "../tools";
import { Icon, categoryIcons, type IconName } from "./Icon";

/** 搜索匹配名称、描述、分类及旧 CLI 关键词。 */
function matches(tool: ToolDefinition, query: string): boolean {
  if (!query) return true;
  const haystack = [tool.name, tool.description, ...(tool.keywords ?? [])].join(" ").toLocaleLowerCase();
  return haystack.includes(query.toLocaleLowerCase());
}

/** 侧栏中的单行工具；星标按钮与导航使用各自的语义按钮。 */
function ToolRow(props: { tool: ToolDefinition }) {
  const active = () => selectedToolId() === props.tool.id;
  const favorite = () => favorites().includes(props.tool.id);
  return (
    <View class="min-h-8 flex-row items-center rounded-md pr-1">
      <Button
        variant="ghost"
        size="sm"
        selected={active()}
        accessibilityLabel={props.tool.name}
        onPress={() => selectTool(props.tool.id)}
        class={`min-h-8 flex-1 justify-start gap-2 px-2 hover:bg-sidebar-accent active:bg-sidebar-accent/80 ${active() ? "bg-sidebar-accent" : ""}`}
      >
        <Icon name={categoryIcons[props.tool.category] as IconName} size="sm" class={active() ? "tint-primary" : "tint-muted-foreground"} />
        <Text class={`flex-1 text-left text-xs ${active() ? "font-medium text-sidebar-accent-foreground" : "text-sidebar-foreground"}`}>{props.tool.name}</Text>
      </Button>
      <Button
        variant="ghost"
        size="sm"
        accessibilityLabel={favorite() ? `取消收藏${props.tool.name}` : `收藏${props.tool.name}`}
        onPress={() => toggleFavorite(props.tool.id)}
        class="size-7 px-0 opacity-70 focus-visible:opacity-100"
      >
        <Icon name="star" size="sm" class={favorite() ? "tint-primary" : "tint-muted-foreground"} />
      </Button>
    </View>
  );
}

/** 一个分类及其工具列表。 */
function CategorySection(props: { title: string; items: ToolDefinition[] }) {
  return (
    <View class="gap-0.5">
      <Text class="px-2 pb-1 pt-3 text-xs font-medium text-muted-foreground">{props.title}</Text>
      <Each of={props.items} key={(tool) => tool.id}>
        {(tool) => <ToolRow tool={tool()} />}
      </Each>
    </View>
  );
}

/** 应用侧栏：窗口控制行、品牌、搜索、收藏、最近使用和全部分类。 */
export function Sidebar(props: { onToggle: () => void }) {
  const query = () => searchQuery().trim();
  const filtered = () => tools.filter((tool) => matches(tool, query()));
  const favoriteTools = () => tools.filter((tool) => favorites().includes(tool.id) && matches(tool, query()));
  const recentTools = () => recents().map((id) => tools.find((tool) => tool.id === id)).filter((tool): tool is ToolDefinition => !!tool && matches(tool, query())).slice(0, 4);

  return (
    <View class="w-64 shrink-0 border-r border-sidebar-border bg-sidebar">
      <View
        class="h-10 shrink-0 flex-row items-center justify-end pr-3"
        desktop={{ windowDrag: true }}
        style={{ paddingLeft: Math.max(12, titleBar().left + 8), paddingRight: Math.max(12, titleBar().right + 8) }}
      >
        <Button
          size="sm"
          variant="ghost"
          accessibilityLabel="收起侧边栏"
          tooltip="收起侧边栏"
          onPress={props.onToggle}
          class="size-7 px-0"
        >
          <Icon name="panel-left-close" size="sm" class="tint-muted-foreground" />
        </Button>
      </View>

      <View class="h-9 shrink-0 flex-row items-center gap-2 px-4 pb-1">
        <View class="size-7 items-center justify-center rounded-md bg-primary">
          <Icon name="sparkles" size="sm" class="tint-primary-foreground" />
        </View>
        <Text class="text-sm font-semibold text-sidebar-foreground">豆包工具箱</Text>
      </View>

      <View class="px-3 pb-2 pt-2">
        <View class="min-h-9 flex-row items-center gap-2 rounded-(--radius) border border-sidebar-border bg-card px-2.5 focus-within:ring-2 focus-within:ring-ring/20">
          <Icon name="search" size="sm" class="tint-muted-foreground" />
          <Input
            value={searchQuery()}
            onChange={({ value }) => searchQuery.set(value)}
            placeholder="搜索工具"
            accessibilityLabel="搜索工具"
            autoCorrect={false}
            autoCapitalize="none"
            class="h-8 flex-1 text-xs text-foreground"
          />
        </View>
      </View>

      <Scroll class="min-h-0 flex-1" contentClass="px-3 pb-5">
        <Button
          variant="ghost"
          size="md"
          selected={selectedToolId() === null}
          onPress={() => selectTool(null)}
          class={`mb-0.5 w-full justify-start gap-2 px-2 ${selectedToolId() === null ? "bg-sidebar-accent" : ""}`}
        >
          <Icon name="home" size="sm" class="tint-muted-foreground" />
          <Text class="text-xs text-sidebar-foreground">工具总览</Text>
        </Button>
        <Button
          variant="ghost"
          size="md"
          selected={selectedToolId() === "stopwatch"}
          onPress={() => selectTool("stopwatch")}
          class={`w-full justify-start gap-2 px-2 ${selectedToolId() === "stopwatch" ? "bg-sidebar-accent" : ""}`}
        >
          <Icon name="stopwatch" size="sm" class="tint-muted-foreground" />
          <Text class="text-xs text-sidebar-foreground">离线秒表</Text>
        </Button>

        <If when={favoriteTools().length > 0 && !query()}>
          <CategorySection title="收藏" items={favoriteTools()} />
        </If>
        <If when={recentTools().length > 0 && !query()}>
          <CategorySection title="最近使用" items={recentTools()} />
        </If>

        <If when={!!query()}>
          <CategorySection title={`搜索结果 · ${filtered().length}`} items={filtered()} />
        </If>
        <If when={!query()}>
          <Each of={categories} key={(category) => category.id}>
            {(category) => (
              <CategorySection
                title={category().name}
                items={tools.filter((tool) => tool.category === (category().id as ToolCategory))}
              />
            )}
          </Each>
        </If>

        <If when={query() && filtered().length === 0}>
          <View class="items-center gap-2 px-4 py-10">
            <Text class="text-sm text-muted-foreground">没有找到匹配的工具</Text>
            <Text role="button" onPress={() => searchQuery.set("")} class="text-xs text-primary">清空搜索</Text>
          </View>
        </If>
      </Scroll>

      <View class="border-t border-sidebar-border px-4 py-3">
        <Text class="text-xs text-muted-foreground">本地运行 · 不上传输入内容</Text>
      </View>
    </View>
  );
}
