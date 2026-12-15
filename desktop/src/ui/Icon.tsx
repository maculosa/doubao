import { Image } from "nsh";
import arrowRight from "../../icons/arrow-right.svg";
import calculator from "../../icons/calculator.svg";
import calendar from "../../icons/calendar.svg";
import check from "../../icons/check.svg";
import chevronDown from "../../icons/chevron-down.svg";
import convert from "../../icons/convert.svg";
import copy from "../../icons/copy.svg";
import file from "../../icons/file.svg";
import folder from "../../icons/folder.svg";
import home from "../../icons/home.svg";
import moon from "../../icons/moon.svg";
import panelLeft from "../../icons/panel-left.svg";
import panelLeftClose from "../../icons/panel-left-close.svg";
import pause from "../../icons/pause.svg";
import play from "../../icons/play.svg";
import plus from "../../icons/plus.svg";
import reset from "../../icons/reset.svg";
import search from "../../icons/search.svg";
import sparkles from "../../icons/sparkles.svg";
import star from "../../icons/star.svg";
import stopwatch from "../../icons/stopwatch.svg";
import sun from "../../icons/sun.svg";
import text from "../../icons/text.svg";

/** 应用统一图标名；只允许使用同一 Lucide 风格 SVG 集合。 */
export type IconName =
  | "arrow-right" | "calculator" | "calendar" | "check" | "chevron-down"
  | "convert" | "copy" | "file" | "folder" | "home" | "moon"
  | "panel-left" | "panel-left-close" | "pause"
  | "play" | "plus" | "reset" | "search" | "sparkles" | "star"
  | "stopwatch" | "sun" | "text";

/** 图标资源表，键与 IconName 一一对应。 */
const sources = {
  "arrow-right": arrowRight, calculator, calendar, check, "chevron-down": chevronDown,
  convert, copy, file, folder, home, moon, "panel-left": panelLeft,
  "panel-left-close": panelLeftClose, pause, play, plus, reset, search,
  sparkles, star, stopwatch, sun, text,
};

/** 分类与工具默认图标映射。 */
export const categoryIcons: Record<string, IconName> = {
  text: "text", number: "calculator", convert: "convert", time: "calendar", repo: "folder",
};

/**
 * 显示统一线性图标。
 * @param name 图标名称。
 * @param size 16 或 20 点两档。
 * @param class 仅允许布局与 tint 类。
 */
export function Icon(props: { name: IconName; size?: "sm" | "md"; class?: string }) {
  const sizeClass = props.size === "md" ? "size-5" : "size-4";
  return <Image src={sources[props.name]} class={`${sizeClass} ${props.class ?? ""}`} />;
}
