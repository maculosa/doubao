import { Scroll, Text, View } from "nsh";
import { selectTool } from "../core/store";
import { categories, tools } from "../tools";
import { Icon, categoryIcons } from "../ui/Icon";
import { Button } from "../ui/Button";

/** 首页：从任务分类或常用工具直接进入工作区。 */
export function HomePage() {
  const commonIds = ["text-stats", "json-formatter", "line-dedupe", "percentage", "base64", "timestamp-converter", "uuid", "color"];
  return (
    <Scroll class="min-h-0 flex-1" contentClass="gap-8 p-8">
      <View class="max-w-2xl gap-3 pt-4">
        <Text class="text-3xl font-semibold tracking-tight text-foreground">日常工具，在一个本地窗口里完成</Text>
        <Text class="text-sm leading-6 text-muted-foreground">
          整理文本、核对数字、转换格式、处理日期。选择左侧工具，或从下面的常用任务开始。
        </Text>
      </View>

      <View class="gap-3">
        <Text role="header" class="text-sm font-semibold text-foreground">常用工具</Text>
        <View class="flex-row flex-wrap gap-3">
          <Each of={commonIds.map((id) => tools.find((tool) => tool.id === id)!).filter(Boolean)} key={(tool) => tool.id}>
            {(tool) => (
              <Button
                variant="outline"
                accessibilityLabel={tool().name}
                onPress={() => selectTool(tool().id)}
                class="min-h-32 w-52 grow basis-52 max-w-72 flex-col items-stretch justify-start gap-2 p-4 text-left hover:bg-accent/50 active:bg-accent"
              >
                <View class="flex-row items-center justify-between">
                  <Icon name={categoryIcons[tool().category] as "text"} size="sm" class="tint-primary" />
                  <Icon name="arrow-right" size="sm" class="tint-muted-foreground" />
                </View>
                <Text class="text-sm font-medium text-foreground">{tool().name}</Text>
                <Text class="text-xs leading-5 text-muted-foreground">{tool().description}</Text>
              </Button>
            )}
          </Each>
        </View>
      </View>

      <View class="gap-4">
        <Text role="header" class="text-sm font-semibold text-foreground">按任务浏览</Text>
        <Each of={categories} key={(category) => category.id}>
          {(category) => (
            <View class="gap-3">
              <View class="flex-row items-center gap-2">
                <Icon name={categoryIcons[category().id] as "text"} size="sm" class="tint-muted-foreground" />
                <Text class="text-sm font-medium text-foreground">{category().name}</Text>
                <Text class="text-xs text-muted-foreground">{category().description}</Text>
              </View>
              <View class="flex-row flex-wrap gap-2">
                <Each of={tools.filter((tool) => tool.category === category().id)} key={(tool) => tool.id}>
                  {(tool) => (
                    <Button
                      variant="outline"
                      size="sm"
                      accessibilityLabel={tool().name}
                      onPress={() => selectTool(tool().id)}
                      class="min-h-8 rounded-md bg-card px-3"
                    >
                      <Text class="text-xs text-foreground">{tool().name}</Text>
                    </Button>
                  )}
                </Each>
              </View>
            </View>
          )}
        </Each>
      </View>

      <View class="rounded-(--radius) bg-secondary p-4">
        <Text class="text-xs leading-5 text-secondary-foreground">
          文本和文件只在当前设备的内存中处理。仓库维护工具仅读取指定目录，不会删除文件；MD5、SHA-1 仅用于完整性核对，不用于密码存储。
        </Text>
      </View>
    </Scroll>
  );
}
