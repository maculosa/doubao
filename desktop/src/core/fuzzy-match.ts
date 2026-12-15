/**
 * 判断两个等长字符串是否仅有相邻字符互换。
 * @param left 已规范化的左侧字符串。
 * @param right 已规范化的右侧字符串。
 * @returns 恰好一次相邻换位时返回 true。
 */
function isAdjacentTransposition(left: string, right: string): boolean {
  if (left.length !== right.length || left.length < 2) return false;

  let index = 0;
  while (index < left.length && left[index] === right[index]) index += 1;
  if (index < 0 || index + 1 >= left.length) return false;
  if (left[index] !== right[index + 1] || left[index + 1] !== right[index]) return false;

  index += 2;
  while (index < left.length) {
    if (left[index] !== right[index]) return false;
    index += 1;
  }
  return true;
}

/**
 * 计算两个短字符串的 Levenshtein 编辑距离。
 * 调用方已限制长度，因此使用两行滚动数组即可。
 * @param left 查询文本。
 * @param right 候选词。
 * @param limit 超过该距离即可提前返回的上限。
 * @returns 不超过 limit 时的距离，否则返回 limit + 1。
 */
function boundedEditDistance(left: string, right: string, limit: number): number {
  if (Math.abs(left.length - right.length) > limit) return limit + 1;
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  let current = new Array<number>(right.length + 1);

  for (let leftIndex = 1; leftIndex <= left.length; leftIndex += 1) {
    current[0] = leftIndex;
    for (let rightIndex = 1; rightIndex <= right.length; rightIndex += 1) {
      const substitution = previous[rightIndex - 1] + (left[leftIndex - 1] === right[rightIndex - 1] ? 0 : 1);
      current[rightIndex] = Math.min(
        previous[rightIndex] + 1,
        current[rightIndex - 1] + 1,
        substitution,
      );
    }
    [previous, current] = [current, previous];
  }
  return previous[right.length];
}

/**
 * 判断查询是否能以较少跳字按顺序命中候选词。
 * 例如 `wbt` 可命中 `wbtj`，但不允许长距离省略造成泛匹配。
 * @param query 已规范化的查询。
 * @param value 候选词。
 * @param maxSkips 允许跳过的最大字符数。
 * @returns 跳过的字符数不超过上限时返回 true。
 */
function isLooseSubsequence(query: string, value: string, maxSkips: number): boolean {
  if (query.length < 2 || query.length >= value.length) return false;
  let queryIndex = 0;
  let skips = 0;

  for (let valueIndex = 0; valueIndex < value.length && queryIndex < query.length; valueIndex += 1) {
    if (value[valueIndex] === query[queryIndex]) {
      queryIndex += 1;
      continue;
    }
    skips += 1;
    if (skips > maxSkips) return false;
  }
  return queryIndex === query.length;
}

/**
 * 对短拉丁字母查询执行受限容错匹配。
 *
 * 仅允许一次编辑、一次相邻换位，或最多跳过两个字符的有序子序列。
 * 中文查询、过短查询和过长查询不走此路径，避免误命中与额外计算。
 *
 * @param query 已规范化的查询。
 * @param value 已规范化的候选词。
 * @returns 符合任一受限容错规则时返回 true。
 */
export function isFuzzyMatch(query: string, value: string): boolean {
  if (!/^[a-z0-9]{3,16}$/.test(query)) return false;
  if (!/^[a-z0-9]+$/.test(value) || value.length > 48) return false;

  if (Math.abs(query.length - value.length) <= 1 && boundedEditDistance(query, value, 1) <= 1) return true;
  if (isAdjacentTransposition(query, value)) return true;
  return isLooseSubsequence(query, value, 2);
}
