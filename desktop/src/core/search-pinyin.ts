/**
 * 常用中文搜索文本的离线拼音派生数据。
 * 每项为 [全拼候选（含常见多音字异读）, 首字母]；新增文案需重新生成。
 * 英文与数字按原样保留并转为小写，不包含声调。
 */
export const searchPinyin: Readonly<Record<string, readonly [readonly string[], string]>> = {
  "AA 记账": [
    [
      "aajizhang"
    ],
    "aajz"
  ],
  "Base64 编解码": [
    [
      "base64bianjiema"
    ],
    "base64bjm"
  ],
  "JSON 格式化": [
    [
      "jsongeshihua",
      "jsongeshihuo",
      "jsongetehua",
      "jsongetehuo",
      "jsonluoshihua",
      "jsonluoshihuo",
      "jsonluotehua",
      "jsonluotehuo",
      "jsonheshihua",
      "jsonheshihuo",
      "jsonhetehua",
      "jsonhetehuo"
    ],
    "jsongsh"
  ],
  "URL 编解码": [
    [
      "urlbianjiema"
    ],
    "urlbjm"
  ],
  "UUID 生成": [
    [
      "uuidshengcheng"
    ],
    "uuidsc"
  ],
  "base64 编码": [
    [
      "base64bianma"
    ],
    "base64bm"
  ],
  "base64 解码": [
    [
      "base64jiema"
    ],
    "base64jm"
  ],
  "csv 列": [
    [
      "csvlie",
      "csvli"
    ],
    "csvl"
  ],
  "csv 筛选": [
    [
      "csvshaixuan"
    ],
    "csvsx"
  ],
  "json 校验": [
    [
      "jsonjiaoyan"
    ],
    "jsonjy"
  ],
  "json 格式化": [
    [
      "jsongeshihua",
      "jsongeshihuo",
      "jsongetehua",
      "jsongetehuo",
      "jsonluoshihua",
      "jsonluoshihuo",
      "jsonluotehua",
      "jsonluotehuo",
      "jsonheshihua",
      "jsonheshihuo",
      "jsonhetehua",
      "jsonhetehuo"
    ],
    "jsongsh"
  ],
  "rgb 转 hex": [
    [
      "rgbzhuanhex",
      "rgbzhuaihex"
    ],
    "rgbzhex"
  ],
  "unix 时间": [
    [
      "unixshijian"
    ],
    "unixsj"
  ],
  "url 编码": [
    [
      "urlbianma"
    ],
    "urlbm"
  ],
  "url 解码": [
    [
      "urljiema"
    ],
    "urljm"
  ],
  "一致性": [
    [
      "yizhixing"
    ],
    "yzx"
  ],
  "中位数": [
    [
      "zhongweishu",
      "zhongweishuo",
      "zhonglishu",
      "zhonglishuo"
    ],
    "zws"
  ],
  "主题": [
    [
      "zhuti"
    ],
    "zt"
  ],
  "二进制": [
    [
      "erjinzhi"
    ],
    "ejz"
  ],
  "仓库维护": [
    [
      "cangkuweihu"
    ],
    "ckwh"
  ],
  "侧栏": [
    [
      "celan",
      "zelan",
      "zhailan"
    ],
    "cl"
  ],
  "侧边栏": [
    [
      "cebianlan"
    ],
    "cbl"
  ],
  "保留行": [
    [
      "baoliuhang",
      "baoliuxing"
    ],
    "blx"
  ],
  "分账": [
    [
      "fenzhang"
    ],
    "fz"
  ],
  "切换为浅色模式": [
    [
      "qiehuanweiqiansemoshi",
      "qihuanweiqiansemoshi"
    ],
    "qhwqsms"
  ],
  "切换为深色模式": [
    [
      "qiehuanweishensemoshi",
      "qiehuanweishenshaimoshi",
      "qihuanweishensemoshi",
      "qihuanweishenshaimoshi"
    ],
    "qhwssms"
  ],
  "十六进制": [
    [
      "shiliujinzhi",
      "shilujinzhi"
    ],
    "sljz"
  ],
  "十六进制颜色": [
    [
      "shiliujinzhiyanse",
      "shiliujinzhiyanshai",
      "shilujinzhiyanse",
      "shilujinzhiyanshai"
    ],
    "sljzys"
  ],
  "单位换算": [
    [
      "danweihuansuan"
    ],
    "dwhs"
  ],
  "占比": [
    [
      "zhanbi",
      "zhanpi",
      "tiebi",
      "tiepi"
    ],
    "zb"
  ],
  "压缩 json": [
    [
      "yasuojson"
    ],
    "ysjson"
  ],
  "去空格": [
    [
      "qukongge"
    ],
    "qkg"
  ],
  "去重": [
    [
      "quchong",
      "quzhong"
    ],
    "qz"
  ],
  "取消收藏": [
    [
      "quxiaoshoucang"
    ],
    "qxsc"
  ],
  "取消收藏当前工具": [
    [
      "quxiaoshoucangdangqiangongju"
    ],
    "qxscdqgj"
  ],
  "变化率": [
    [
      "bianhualv",
      "bianhuashuai",
      "bianhualve"
    ],
    "bhl"
  ],
  "变更统计": [
    [
      "biangengtongji"
    ],
    "bgtj"
  ],
  "哈希摘要": [
    [
      "haxizhaiyao",
      "hexizhaiyao",
      "taxizhaiyao",
      "shaxizhaiyao"
    ],
    "hxzy"
  ],
  "因数": [
    [
      "yinshu"
    ],
    "ys"
  ],
  "外观": [
    [
      "waiguan"
    ],
    "wg"
  ],
  "大写": [
    [
      "daxie"
    ],
    "dx"
  ],
  "大小写转换": [
    [
      "daxiaoxiezhuanhuan"
    ],
    "dxxzh"
  ],
  "失效链接": [
    [
      "shixiaolianjie",
      "shixiaolianxie",
      "shixiaoliansha",
      "shixiaoliancha",
      "yixiaolianjie",
      "yixiaolianxie",
      "yixiaoliansha",
      "yixiaoliancha"
    ],
    "sxlj"
  ],
  "字数": [
    [
      "zishu"
    ],
    "zs"
  ],
  "字数统计": [
    [
      "zishutongji"
    ],
    "zstj"
  ],
  "字符数": [
    [
      "zifushu",
      "zifushuo"
    ],
    "zfs"
  ],
  "字面量替换": [
    [
      "zimianliangtihuan"
    ],
    "zmlth"
  ],
  "小写": [
    [
      "xiaoxie"
    ],
    "xx"
  ],
  "小费分摊": [
    [
      "xiaofeifentan"
    ],
    "xfft"
  ],
  "展开侧边栏": [
    [
      "zhankaicebianlan"
    ],
    "zkcbl"
  ],
  "工具一致性检查": [
    [
      "gongjuyizhixingjiancha",
      "gongjuyizhixingjianzha",
      "gongjuyizhixingjianchai"
    ],
    "gjyzxjc"
  ],
  "工具总览": [
    [
      "gongjuzonglan"
    ],
    "gjzl"
  ],
  "工具检查": [
    [
      "gongjujiancha",
      "gongjujianzha",
      "gongjujianchai"
    ],
    "gjjc"
  ],
  "平均值": [
    [
      "pingjunzhi",
      "pingyunzhi",
      "pianjunzhi",
      "pianyunzhi",
      "bingjunzhi",
      "bingyunzhi",
      "bengjunzhi",
      "bengyunzhi"
    ],
    "pjz"
  ],
  "年龄": [
    [
      "nianling",
      "ningling"
    ],
    "nl"
  ],
  "年龄计算": [
    [
      "nianlingjisuan",
      "ninglingjisuan"
    ],
    "nljs"
  ],
  "开发记录": [
    [
      "kaifajilu"
    ],
    "kfjl"
  ],
  "开发记录汇总": [
    [
      "kaifajiluhuizong"
    ],
    "kfjlhz"
  ],
  "抽签": [
    [
      "chouqian"
    ],
    "cq"
  ],
  "换行": [
    [
      "huanhang",
      "huanxing"
    ],
    "hh"
  ],
  "排序": [
    [
      "paixu",
      "baixu"
    ],
    "px"
  ],
  "排除行": [
    [
      "paichuhang",
      "paichuxing"
    ],
    "pcx"
  ],
  "提交摘要": [
    [
      "tijiaozhaiyao"
    ],
    "tjzy"
  ],
  "提取列": [
    [
      "tiqulie",
      "tiquli"
    ],
    "tql"
  ],
  "摘要": [
    [
      "zhaiyao"
    ],
    "zy"
  ],
  "收藏": [
    [
      "shoucang"
    ],
    "sc"
  ],
  "收藏当前工具": [
    [
      "shoucangdangqiangongju"
    ],
    "scdqgj"
  ],
  "收起侧边栏": [
    [
      "shouqicebianlan"
    ],
    "sqcbl"
  ],
  "数值汇总": [
    [
      "shuzhihuizong"
    ],
    "szhz"
  ],
  "数值计算": [
    [
      "shuzhijisuan"
    ],
    "szjs"
  ],
  "数字排序": [
    [
      "shuzipaixu",
      "shuzibaixu"
    ],
    "szpx"
  ],
  "整数分析": [
    [
      "zhengshufenxi"
    ],
    "zsfx"
  ],
  "文件": [
    [
      "wenjian",
      "wenmou"
    ],
    "wj"
  ],
  "文本与表格": [
    [
      "wenbenyubiaoge",
      "wenbenyubiaoluo",
      "wenbenyubiaohe"
    ],
    "wbybg"
  ],
  "文本替换": [
    [
      "wenbentihuan"
    ],
    "wbth"
  ],
  "文本统计": [
    [
      "wenbentongji"
    ],
    "wbtj"
  ],
  "文本行去重": [
    [
      "wenbenhangquchong",
      "wenbenhangquzhong",
      "wenbenxingquchong",
      "wenbenxingquzhong"
    ],
    "wbhqz"
  ],
  "文本行换行": [
    [
      "wenbenhanghuanhang",
      "wenbenhanghuanxing",
      "wenbenxinghuanhang",
      "wenbenxinghuanxing"
    ],
    "wbhhh"
  ],
  "文本行排序": [
    [
      "wenbenhangpaixu",
      "wenbenhangbaixu",
      "wenbenxingpaixu",
      "wenbenxingbaixu"
    ],
    "wbhpx"
  ],
  "文本行编号": [
    [
      "wenbenhangbianhao",
      "wenbenxingbianhao"
    ],
    "wbhbh"
  ],
  "文本行过滤": [
    [
      "wenbenhangguolv",
      "wenbenxingguolv"
    ],
    "wbhgl"
  ],
  "日期与随机": [
    [
      "riqiyusuiji",
      "riqiyusuiwei"
    ],
    "rqysj"
  ],
  "日期加减": [
    [
      "riqijiajian"
    ],
    "rqjj"
  ],
  "日期差": [
    [
      "riqicha",
      "riqichai",
      "riqici",
      "riqicuo",
      "riqijie"
    ],
    "rqc"
  ],
  "日期计算": [
    [
      "riqijisuan"
    ],
    "rqjs"
  ],
  "日期转时间戳": [
    [
      "riqizhuanshijianchuo",
      "riqizhuaishijianchuo"
    ],
    "rqzsjc"
  ],
  "日期间隔": [
    [
      "riqijiange"
    ],
    "rqjg"
  ],
  "时间戳": [
    [
      "shijianchuo"
    ],
    "sjc"
  ],
  "时间戳转换": [
    [
      "shijianchuozhuanhuan"
    ],
    "sjczh"
  ],
  "星标": [
    [
      "xingbiao"
    ],
    "xb"
  ],
  "替换": [
    [
      "tihuan"
    ],
    "th"
  ],
  "最大公约数": [
    [
      "zuidagongyueshu"
    ],
    "zdgys"
  ],
  "最小公倍数": [
    [
      "zuixiaogongbeishu"
    ],
    "zxgbs"
  ],
  "未引用文件": [
    [
      "weiyinyongwenjian",
      "weiyinyongwenmou"
    ],
    "wyywj"
  ],
  "本地正计时与暂停": [
    [
      "bendizhengjishiyuzanting"
    ],
    "bdzjsyzt"
  ],
  "查找替换": [
    [
      "chazhaotihuan"
    ],
    "czth"
  ],
  "标识": [
    [
      "biaoshi"
    ],
    "bs"
  ],
  "标题大小写": [
    [
      "biaotidaxiaoxie"
    ],
    "btdxx"
  ],
  "校验": [
    [
      "jiaoyan"
    ],
    "jy"
  ],
  "求和": [
    [
      "qiuhe"
    ],
    "qh"
  ],
  "浅色": [
    [
      "qianse"
    ],
    "qs"
  ],
  "浏览全部分类和常用工具": [
    [
      "liulanquanbufenleihechangyonggongju",
      "liulanquanbufenleihuchangyonggongju",
      "liulanquanbufenleihuochangyonggongju"
    ],
    "llqbflhcygj"
  ],
  "深色": [
    [
      "shense",
      "shenshai"
    ],
    "ss"
  ],
  "添加行号": [
    [
      "tianjiahanghao",
      "tianjiaxinghao"
    ],
    "tjhh"
  ],
  "清理报告": [
    [
      "qinglibaogao",
      "qinglibaoju",
      "qinglibaogu"
    ],
    "qlbg"
  ],
  "清理检查": [
    [
      "qinglijiancha",
      "qinglijianzha",
      "qinglijianchai"
    ],
    "qljc"
  ],
  "温度": [
    [
      "wendu"
    ],
    "wd"
  ],
  "温度换算": [
    [
      "wenduhuansuan"
    ],
    "wdhs"
  ],
  "百分号": [
    [
      "baifenhao",
      "baifenxiao"
    ],
    "bfh"
  ],
  "百分号编码": [
    [
      "baifenhaobianma",
      "baifenxiaobianma"
    ],
    "bfhbm"
  ],
  "百分比": [
    [
      "baifenbi"
    ],
    "bfb"
  ],
  "百分比计算": [
    [
      "baifenbijisuan"
    ],
    "bfbjs"
  ],
  "离线秒表": [
    [
      "lixianmiaobiao",
      "chixianmiaobiao"
    ],
    "lxmb"
  ],
  "空白清理": [
    [
      "kongbaiqingli"
    ],
    "kbql"
  ],
  "空白规范化": [
    [
      "kongbaiguifanhua"
    ],
    "kbgfh"
  ],
  "筛选": [
    [
      "shaixuan"
    ],
    "sx"
  ],
  "维护": [
    [
      "weihu"
    ],
    "wh"
  ],
  "编号": [
    [
      "bianhao"
    ],
    "bh"
  ],
  "编码": [
    [
      "bianma"
    ],
    "bm"
  ],
  "编码与转换": [
    [
      "bianmayuzhuanhuan"
    ],
    "bmyzh"
  ],
  "自动换行": [
    [
      "zidonghuanhang",
      "zidonghuanxing"
    ],
    "zdhh"
  ],
  "行号": [
    [
      "hanghao",
      "xinghao"
    ],
    "hh"
  ],
  "行数": [
    [
      "hangshu",
      "hangshuo",
      "xingshu",
      "xingshuo"
    ],
    "xs"
  ],
  "表格": [
    [
      "biaoge",
      "biaoluo",
      "biaohe"
    ],
    "bg"
  ],
  "表格列提取": [
    [
      "biaogelietiqu",
      "biaogelitiqu",
      "biaoluolietiqu",
      "biaoluolitiqu",
      "biaohelietiqu",
      "biaohelitiqu"
    ],
    "bgltq"
  ],
  "表格条件": [
    [
      "biaogetiaojian",
      "biaoluotiaojian",
      "biaohetiaojian"
    ],
    "bgtj"
  ],
  "表格行筛选": [
    [
      "biaogehangshaixuan",
      "biaogexingshaixuan",
      "biaoluohangshaixuan",
      "biaoluoxingshaixuan",
      "biaohehangshaixuan",
      "biaohexingshaixuan"
    ],
    "bgxsx"
  ],
  "解码": [
    [
      "jiema"
    ],
    "jm"
  ],
  "计时": [
    [
      "jishi"
    ],
    "js"
  ],
  "计时器": [
    [
      "jishiqi"
    ],
    "jsq"
  ],
  "词频": [
    [
      "cipin"
    ],
    "cp"
  ],
  "词频统计": [
    [
      "cipintongji"
    ],
    "cptj"
  ],
  "账单分摊": [
    [
      "zhangdanfentan"
    ],
    "zdft"
  ],
  "质数": [
    [
      "zhishu"
    ],
    "zs"
  ],
  "过滤": [
    [
      "guolv"
    ],
    "gl"
  ],
  "进制": [
    [
      "jinzhi"
    ],
    "jz"
  ],
  "进制转换": [
    [
      "jinzhizhuanhuan"
    ],
    "jzzh"
  ],
  "重复行": [
    [
      "chongfuhang",
      "chongfuxing",
      "zhongfuhang",
      "zhongfuxing"
    ],
    "cfx"
  ],
  "重量": [
    [
      "chongliang",
      "zhongliang"
    ],
    "zl"
  ],
  "重量换算": [
    [
      "chonglianghuansuan",
      "zhonglianghuansuan"
    ],
    "zlhs"
  ],
  "长度": [
    [
      "changdu",
      "zhangdu"
    ],
    "cd"
  ],
  "长度换算": [
    [
      "changduhuansuan",
      "zhangduhuansuan"
    ],
    "cdhs"
  ],
  "随机": [
    [
      "suiji",
      "suiwei"
    ],
    "sj"
  ],
  "随机 id": [
    [
      "suijiid",
      "suiweiid"
    ],
    "sjid"
  ],
  "随机分组": [
    [
      "suijifenzu",
      "suiweifenzu"
    ],
    "sjfz"
  ],
  "随机点名": [
    [
      "suijidianming",
      "suiweidianming"
    ],
    "sjdm"
  ],
  "随机选择": [
    [
      "suijixuanze",
      "suiweixuanze"
    ],
    "sjxz"
  ],
  "颜色": [
    [
      "yanse",
      "yanshai"
    ],
    "ys"
  ],
  "颜色转换": [
    [
      "yansezhuanhuan",
      "yanshaizhuanhuan"
    ],
    "yszh"
  ],
  "首页": [
    [
      "shouye"
    ],
    "sy"
  ],
  "高频词": [
    [
      "gaopinci"
    ],
    "gpc"
  ]
};
