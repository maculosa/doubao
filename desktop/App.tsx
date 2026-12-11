import { colorScheme, mount, setColorScheme, Text, View } from "nsh";
import { titleBar } from "nsh/desktop";
import { hydrateStore, selectedToolId, toggleFavorite, favorites } from "./src/core/store";
import { toolById } from "./src/tools";
import { HomePage } from "./src/pages/Home";
import { StopwatchPage } from "./src/pages/Stopwatch";
import { Sidebar } from "./src/ui/Sidebar";
import { ToolWorkspace } from "./src/ui/ToolWorkspace";
import { Button } from "./src/ui/Button";
import { Icon } from "./src/ui/Icon";

/** 右侧当前工具标题栏，收藏与外观切换在所有页面保持一致。 */
function TopBar() {
  const id = () => selectedToolId();
  const tool = () => {
    const current = id();
    return current ? toolById(current) : undefined;
  };
  const favorite = () => {
    const current = id();
    return current ? favorites().includes(current) : false;
  };
  return (
    <View
      class="h-12 shrink-0 flex-row items-center gap-3 border-b border-border bg-card px-5"
      desktop={{ windowDrag: true }}
      style={{ paddingLeft: Math.max(20, titleBar().left ? titleBar().left + 12 : 20), paddingRight: Math.max(20, titleBar().right + 12) }}
    >
      <If when={!!tool()}>
        <View class="flex-1">
          <Text class="text-sm font-medium text-foreground">{tool()?.name}</Text>
        </View>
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
      <If when={id() === "stopwatch"}>
        <View class="flex-1" />
      </If>
      <Button
        size="sm"
        variant="ghost"
        accessibilityLabel={colorScheme() === "dark" ? "切换到浅色外观" : "切换到深色外观"}
        onPress={() => setColorScheme(colorScheme() === "dark" ? "light" : "dark")}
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

/** 应用内容；独立桌面窗口与嵌入式测试宿主共用。 */
function AppContent() {
  return (
    <View class="flex-1 flex-row bg-background text-foreground">
      <Sidebar />
      <View class="min-w-0 flex-1">
        <TopBar />
        <CurrentPage />
      </View>
    </View>
  );
}

/** 应用根内容；nsh run、测试和打包宿主均提供主窗口。 */
function App() {
  void hydrateStore();
  return <AppContent />;
}

mount(App);
