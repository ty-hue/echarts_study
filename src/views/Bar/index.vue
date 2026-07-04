<template>
  <div class="bar-wrapper">
    <BaseChart :option="option" />
  </div>
</template>

<script setup>
import { shallowRef } from "vue";
import BaseChart from "@/components/BaseChart/index.vue";

const option = shallowRef({
  // 标题
  title: {
    text: "ECharts 入门示例",
    subtext: "双Y轴柱状图",
    left: "center",
    top: 0,
    textStyle: {
      fontSize: 18,
      color: "#000",
    },
  },
  // 图例
  legend: {
    data: ["销量", "销售额"],
    textStyle: {
      fontSize: 14,
      color: "#000",
    },
    top: 4,
    right: 20,
  },
  // x轴
  xAxis: {
    type: "category",
    data: ["羊毛衫", "手机", "雪纺衫", "衬衫", "鞋子", "袜子", "帽子"],
    axisLabel: {
      interval: 2, // 每个两个显示一个label
      color: "red",
      fontSize: 14,
      // 文字竖排
      formatter: (value) => {
        return value.split("").join("\n");
      },
    },
    axisLine: {
      show: true,
      lineStyle: {
        color: "yellow",
        width: 1,
      },
    },
  },
  // y轴 - 双Y轴
  yAxis: [
    {
      type: "value",
      name: "销量(件)",
      position: "left",
      axisLabel: {
        color: "#5470c6",
        fontSize: 12,
        formatter: "{value}件",
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: "#5470c6",
        },
      },
    },
    {
      type: "value",
      name: "销售额(元)",
      position: "right",
      axisLabel: {
        color: "#91cc75",
        fontSize: 12,
        formatter: "{value}元",
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: "#91cc75",
        },
      },
    },
  ],
  /**
   * 你可能觉得直接控制外部容器的大小不就ok了吗？
   * 其实不是，它的结构是：外部容器 -> 画布(等于外部容器大小) -> 绘图区域（grid配置）
   */
  grid: {
    top: 60, // 离画布顶部的距离（给标题和图例留空间）
    bottom: 40, // 离画布底部的距离（给 X 轴文字留空间）
    left: 0, // 离画布左边的距离（给 Y 轴文字留空间）
    right: 60, // 离画布右边的距离（有双 Y 轴时尤其需要）
    containLabel: true, // 包含标签，防止标签被裁剪
  },
  // 数据
  series: [
    {
      name: "销量",
      data: [1200, 200, 150, 80, 70, 110, 130],
      type: "bar",
      yAxisIndex: 0, // 对应第1个y轴
      itemStyle: {
        color: "#5470c6",
      },
      label: {
        show: true,
        position: "top",
        formatter: "{b}: {c}件",
      },
    },
    {
      name: "销售额",
      data: [120000, 20000, 150000, 80000, 70000, 120000, 130000],
      type: "bar",
      yAxisIndex: 1,
      itemStyle: {
        color: "#91cc75",
      },
      label: {
        show: true,
        position: "inside",
        formatter: "{b}: {c}元",
      },
    },
  ],
  // 提示框
  tooltip: {
    show: true,
    formatter: `{a}<br>{b}: {c} `, //可以自定义提示框内容

    /**
     * 对于柱状图你确实感受不到区别，因为它默认 trigger: "item" 也能正常工作。
区别在 折线图、散点图 这种数据点是"小圆点"的图表上才能体现：
- item ：鼠标 必须精确悬停 到数据点上才弹 tooltip
- axis ：鼠标只要进入该 X 轴对应的柱子/折线区域，就会同时显示该 X 位置 所有系列 的数据
柱状图的柱子本身就很宽， item 覆盖面积大，所以你觉得没区别。但折线图的数据点只有 4-6px 的小圆点，用 item 会很难触发，用 axis 就是降维打击——整个 X 轴纵向区域都是触发范围。

你现在的柱状图不写也没问题，这个配置主要是为折线图/面积图准备的。
     */
    // trigger: "axis",
  },
});
</script>

<style scoped lang="less">
.bar-wrapper {
  width: 100%;
  height: 400px;
}
</style>
