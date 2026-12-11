import { cleanup, effect, List, Scroll, signal, Text, View } from "nsh";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";

/** 将毫秒格式化为 mm:ss.cc，对应原离线秒表。 */
export function formatStopwatch(milliseconds: number): string {
  const minutes = Math.floor(milliseconds / 60_000);
  const seconds = Math.floor((milliseconds % 60_000) / 1000);
  const centiseconds = Math.floor((milliseconds % 1000) / 10);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(2, "0")}`;
}

/** 单条计圈记录。 */
interface Lap {
  /** 稳定圈号。 */
  id: number;
  /** 本圈用时。 */
  lap: number;
  /** 截至本圈的总用时。 */
  total: number;
}

/** 离线秒表：基于时间戳计算，避免 setInterval 漂移。 */
export function StopwatchPage() {
  const elapsed = signal(0);
  const running = signal(false);
  const laps = signal<Lap[]>([]);
  let startedAt = 0;
  let resumeElapsed = 0;
  let lastLap = 0;
  let nextLap = 1;

  effect(() => {
    if (!running()) return;
    const timer = setInterval(() => elapsed.set(Date.now() - startedAt), 50);
    cleanup(() => clearInterval(timer));
  });

  const toggle = () => {
    if (running()) {
      elapsed.set(Date.now() - startedAt);
      resumeElapsed = elapsed();
      running.set(false);
      return;
    }
    startedAt = Date.now() - resumeElapsed;
    running.set(true);
  };

  const addLap = () => {
    if (!elapsed()) return;
    const total = elapsed();
    laps.update((items) => [{ id: nextLap++, lap: total - lastLap, total }, ...items]);
    lastLap = total;
  };

  const reset = () => {
    running.set(false);
    elapsed.set(0);
    resumeElapsed = 0;
    lastLap = 0;
    nextLap = 1;
    laps.set([]);
  };

  return (
    <Scroll class="min-h-0 flex-1 bg-background" contentClass="grow items-center justify-center p-8">
      <View class="w-full max-w-xl gap-6">
        <View class="items-center gap-2">
          <Text role="header" class="text-xl font-semibold text-foreground">离线秒表</Text>
          <Text class="text-sm text-muted-foreground">开始、暂停、计圈与重置，不发送任何数据</Text>
        </View>

        <View class="items-center rounded-2xl border border-border bg-card px-8 py-10">
          <Text class="font-mono text-6xl font-semibold tabular-nums text-foreground">{formatStopwatch(elapsed())}</Text>
          <Text class="mt-2 text-xs text-muted-foreground">{running() ? "计时中" : elapsed() ? "已暂停" : "准备就绪"}</Text>
        </View>

        <View class="flex-row items-center justify-center gap-3">
          <Button variant="primary" size="md" onPress={toggle} testID="stopwatch-toggle">
            <Icon name={running() ? "pause" : "play"} size="sm" class="tint-primary-foreground" />
            <Text class="text-sm text-primary-foreground">{running() ? "暂停" : elapsed() ? "继续" : "开始"}</Text>
          </Button>
          <Button onPress={addLap} disabled={!elapsed()} accessibilityLabel="计圈">
            <Icon name="plus" size="sm" class="tint-foreground" />
            <Text class="text-sm text-foreground">计圈</Text>
          </Button>
          <Button variant="ghost" onPress={reset} accessibilityLabel="重置秒表">
            <Icon name="reset" size="sm" class="tint-muted-foreground" />
            <Text class="text-sm text-muted-foreground">重置</Text>
          </Button>
        </View>

        <View class="min-h-40 flex-1 gap-2">
          <Text class="text-sm font-medium text-foreground">计圈记录</Text>
          <If when={laps().length === 0}>
            <Text class="py-6 text-center text-xs text-muted-foreground">暂无计圈记录</Text>
          </If>
          <List each={laps()} keyExtractor={(lap) => String(lap.id)} estimatedItemSize={44} class="max-h-64 flex-1">
            {(lap) => (
              <View class="flex-row items-center border-b border-border py-3">
                <Text class="w-16 text-xs text-muted-foreground">第 {lap().id} 圈</Text>
                <Text class="flex-1 font-mono text-sm tabular-nums text-foreground">{formatStopwatch(lap().lap)}</Text>
                <Text class="font-mono text-xs tabular-nums text-muted-foreground">累计 {formatStopwatch(lap().total)}</Text>
              </View>
            )}
          </List>
        </View>
      </View>
    </Scroll>
  );
}
