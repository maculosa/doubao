import { signal } from "nsh";
import { Storage } from "nsh";
import type { ToolValues } from "./types";

/** 当前选中的工具；null 表示首页概览。 */
export const selectedToolId = signal<string | null>(null);
/** 侧栏搜索词。 */
export const searchQuery = signal("");
/** 侧栏是否收起；仅保留在当前运行会话，不改变工具数据。 */
export const sidebarCollapsed = signal(false);
/** 收藏工具 id 列表。 */
export const favorites = signal<string[]>([]);
/** 最近使用工具 id，最新的在前。 */
export const recents = signal<string[]>([]);
/** 各工具的表单草稿，只存在本次运行内存中。 */
const drafts = signal<Record<string, ToolValues>>({});
/** 首轮恢复任务；用户操作在它完成后再持久化，避免旧数据覆盖新选择。 */
let hydration: Promise<void> | null = null;

/** 从本地 Storage 恢复收藏和最近使用；失败时保持空列表。 */
export function hydrateStore(): Promise<void> {
  if (hydration) return hydration;
  hydration = (async () => {
    try {
      const [savedFavorites, savedRecents] = await Promise.all([
        Storage.getItem("favorites"),
        Storage.getItem("recents"),
      ]);
      if (savedFavorites) favorites.set(JSON.parse(savedFavorites) as string[]);
      if (savedRecents) recents.set(JSON.parse(savedRecents) as string[]);
    } catch {
      // 存储不可用时仍允许使用全部工具，只是不保留偏好。
    }
  })();
  return hydration;
}

/** 等待首轮恢复后持久化，失败不阻断工具使用。 */
function persist(key: string, readValue: () => string[]) {
  void hydrateStore().then(() => Storage.setItem(key, JSON.stringify(readValue()))).catch(() => undefined);
}

/** 选择工具并更新最近使用；首页使用 null。 */
export function selectTool(id: string | null) {
  selectedToolId.set(id);
  if (!id) return;
  recents.update((list) => [id, ...list.filter((item) => item !== id)].slice(0, 8));
  persist("recents", recents);
}

/** 切换收藏状态。 */
export function toggleFavorite(id: string) {
  favorites.update((list) => list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);
  persist("favorites", favorites);
}

/** 读取某工具草稿；不存在时由调用方用默认值初始化。 */
export function getDraft(id: string): ToolValues | undefined {
  return drafts()[id];
}

/** 整体保存工具表单草稿。 */
export function saveDraft(id: string, values: ToolValues) {
  drafts.update((all) => ({ ...all, [id]: values }));
}
