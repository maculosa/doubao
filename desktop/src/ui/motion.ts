/** 界面动效时长；单位为毫秒，与 Tailwind 的 duration 刻度对应。 */
export const motionDuration = {
  /** 悬停颜色等即时反馈。 */
  instant: 120,
  /** 按压、图标切换和侧栏布局变化。 */
  fast: 180,
  /** 选择位置移动。 */
  base: 240,
  /** 浮层与内容进入。 */
  slow: 360,
} as const;
