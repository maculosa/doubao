import { LayoutAnimation, colorScheme, keymap, mount, reduceMotion, setColorScheme, signal, Text, View } from "nsh";
import { titleBar } from "nsh/desktop";
import { hydrateStore, selectedToolId, selectTool, toggleFavorite, favorites, sidebarCollapsed } from "./src/core/store";
import type { PaletteCommand } from "./src/core/command-search";
import { toolById } from "./src/tools";
import { HomePage } from "./src/pages/Home";
import { StopwatchPage } from "./src/pages/Stopwatch";
import { Sidebar } from "./src/ui/Sidebar";
import { ToolWorkspace } from "./src/ui/ToolWorkspace";
import { Button } from "./src/ui/Button";
import { Icon } from "./src/ui/Icon";
import { motionDuration } from "./src/ui/motion";
import { CommandPalette } from "./src/ui/CommandPalette";

/** 侧栏开关与当前工具操作；收藏和外观切换在所有页面保持一致。 */
function TopBar(props: { onToggleSidebar: () => void; onOpenSearch: () => void }) {
  const id = () => selectedToolId();
  const toolName = () => id() === "stopwatch" ? "离线秒表" : toolById(id() ?? "")?.name;
  const favorite = () => {
    const current = id();
    return current ? favorites().includes(current) : false;
  };
  return (
    <View
      class="h-10 shrink-0 flex-row items-center gap-2 border-b border-border bg-card px-3"
      desktop={{ windowDrag: true }}
      style={{
        paddingLeft: sidebarCollapsed() ? Math.max(12, titleBar().left + 8) : 12,
        paddingRight: Math.max(12, titleBar().right + 8),
      }}
    >
      <If when={sidebarCollapsed()}>
        <Button
          size="sm"
          variant="ghost"
          accessibilityLabel="展开侧边栏"
          tooltip="展开侧边栏"
          onPress={props.onToggleSidebar}
          class="size-7 px-0"
        >
          <Icon name="panel-left" size="sm" class="tint-muted-foreground" />
        </Button>
      </If>
      <Text class="min-w-0 flex-1 truncate text-xs font-medium text-foreground">{toolName() ?? "工具总览"}</Text>
      <Button
        size="sm"
        variant="outline"
        accessibilityLabel="搜索工具和命令"
        tooltip="搜索工具和命令"
        onPress={props.onOpenSearch}
        testID="open-command-palette"
        class="h-7 gap-2 px-2"
      >
        <Icon name="search" size="sm" class="tint-muted-foreground" />
        <Text class="hidden text-xs text-muted-foreground sm:flex">搜索</Text>
        <Text class="hidden rounded border border-border bg-muted px-1 py-0.5 text-[11px] text-muted-foreground md:flex">
          {keymap.label("mod+k")}
        </Text>
      </Button>
      <If when={!!toolName() && id() !== "stopwatch"}>
        <Button
          size="sm"
          variant="ghost"
          accessibilityLabel={favorite() ? "取消收藏当前工具" : "收藏当前工具"}
          onPress={() => id() && toggleFavorite(id()!)}
        >
          <Icon name="star" size="sm" class={favorite() ? "tint-primary" : "tint-muted-foreground"} />
          <Text class="text-xs text-muted-foreground">{favorite() ? "已收藏" : "收藏"}</Text>
        </Button>
      </If>
      <Button
        size="sm"
        variant="ghost"
        accessibilityLabel={colorScheme() === "dark" ? "切换到浅色外观" : "切换到深色外观"}
        onPress={() => setColorScheme(colorScheme() === "dark" ? "light" : "dark")}
        class="size-7 px-0"
      >
        <Icon name={colorScheme() === "dark" ? "sun" : "moon"} size="sm" class="tint-muted-foreground" />
      </Button>
    </View>
  );
}

/** 根据稳定工具 id 选择页面；分支变化时由 If 销毁旧页面和计时器。 */
function CurrentPage() {
  return (
    <If when={selectedToolId() === null} else={<ToolPage />}>
      <HomePage />
    </If>
  );
}

/** 非首页内容：秒表与普通工作区互斥。 */
function ToolPage() {
  return (
    <If when={selectedToolId() === "stopwatch"} else={<GenericToolPage />}>
      <StopwatchPage />
    </If>
  );
}

/** 当前 id 参与 JSX 绑定，切换工具时重建工作区，避免沿用旧表单和异步结果。 */
function GenericToolPage() {
  return (
    <>
      {selectedToolId() && toolById(selectedToolId()!) ? (
        <ToolWorkspace tool={toolById(selectedToolId()!)!} />
      ) : <HomePage />}
    </>
  );
}

/** 侧栏布局变化使用统一的快速过渡；减少动态效果时立即提交。 */
function toggleSidebar() {
  if (!reduceMotion()) {
    LayoutAnimation.configureNext(LayoutAnimation.create(motionDuration.fast, "easeInEaseOut", "opacity"));
  }
  sidebarCollapsed.update((collapsed) => !collapsed);
}

/** 应用内容；独立桌面窗口与嵌入式测试宿主共用。 */
function AppContent() {
  const commandOpen = signal(false);

  /** 关闭面板；macOS 上由原生 Dialog 把焦点交还给打开前的控件。 */
  const closeCommands = () => {
    commandOpen.set(false);
  };

  /** 顶栏按钮与 mod+k 共用开关，保证重复触发时行为一致。 */
  const toggleCommands = () => {
    if (commandOpen()) closeCommands();
    else commandOpen.set(true);
  };

  keymap.bind("mod+k", toggleCommands);

  /**
   * 分发面板命令；面板已经先关闭，避免在浮层卸载后更新其查询。
   * @param command 已通过 id 校验的命令。
   */
  const runCommand = (command: PaletteCommand) => {
    if (command.action === "open-tool" || command.action === "home") {
      selectTool(command.action === "home" ? null : command.toolId ?? null);
    } else if (command.action === "stopwatch") {
      selectTool("stopwatch");
    } else if (command.action === "toggle-theme") {
      setColorScheme(colorScheme() === "dark" ? "light" : "dark");
    } else if (command.action === "toggle-sidebar") {
      toggleSidebar();
    } else if (command.action === "toggle-favorite" && command.toolId) {
      toggleFavorite(command.toolId);
    }
  };

  return (
    <View class="flex-1 flex-row bg-background text-foreground">
      <If when={!sidebarCollapsed()}>
        <Sidebar onToggle={toggleSidebar} />
      </If>
      <View class="min-w-0 flex-1">
        <TopBar
          onToggleSidebar={toggleSidebar}
          onOpenSearch={() => commandOpen.set(true)}
        />
        <CurrentPage />
      </View>
      <CommandPalette
        open={commandOpen()}
        onClose={closeCommands}
        onRun={runCommand}
      />
    </View>
  );
}

/** 应用根内容；nsh run、测试和打包宿主均提供主窗口。 */
function App() {
  void hydrateStore();
  return <AppContent />;
}

mount(App);
