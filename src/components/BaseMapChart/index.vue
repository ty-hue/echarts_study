<template>
  <div ref="chartRef" :style="style"></div>
</template>

<script setup>
import chinaMap from "@/assets/json/chinaMap.json";
import * as echarts from "echarts";
import {
  computed,
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
  watch,
} from "vue";

const props = defineProps({
  width: {
    type: String,
    default: "100%",
  },
  height: {
    type: String,
    default: "400px",
  },
  title: {
    type: String,
    default: "中国地图",
  },
  subtext: {
    type: String,
    default: "Data from Wikipedia",
  },
  sublink: {
    type: String,
    default: "",
  },
  data: {
    type: Array,
    default: () => [],
  },
});

const style = computed(() => ({
  width: props.width,
  height: props.height,
}));

const chartRef = ref(null);
let chart = null;
let resizeObserver = null;

const option = reactive({
  title: {
    text: props.title,
    subtext: props.subtext,
    sublink: props.sublink,
  },
  toolbox: {
    show: true,
    orient: "vertical",
    left: "right",
    top: "center",
    feature: {
      dataView: { readOnly: false },
      restore: {},
      saveAsImage: {},
    },
  },
  tooltip: {
    trigger: "item",
    formatter: "{b}<br/>{c}",
  },
  visualMap: {
    min: 0,
    max: 0,
    text: ["High", "Low"],
    realtime: false,
    calculable: true,
    inRange: {
      color: ["lightskyblue", "yellow", "orangered"],
    },
  },
  series: [
    {
      type: "map",
      map: "china",
      data: props.data,
      label: {
        show: true,
        color: "#fff",
        fontSize: 12,
      },
      zoom: 1.2,
      itemStyle: {
        areaColor: "#219edb",
        borderColor: "#fff",
        borderWidth: 1,
      },
      emphasis: {
        label: {
          show: true,
          color: "#fff",
          fontSize: 12,
        },
        itemStyle: {
          areaColor: "#5470c6",
          borderColor: "#219edb",
          borderWidth: 1,
        },
      },
    },
  ],
});

watch(
  () => props.data,
  (newVal) => {
    if (!chart) return;
    option.series[0].data = newVal;
    // 动态更新visualMap的min和max
    option.visualMap.min = Math.min(...props.data.map((item) => item.value));
    option.visualMap.max = Math.max(...props.data.map((item) => item.value));
    chart.setOption(option);
  },
);

const initChart = () => {
  if (!chartRef.value) return;
  echarts.registerMap("china", chinaMap);
  chart = echarts.init(chartRef.value);
  chart.setOption(option);
};

onMounted(() => {
  initChart();
  resizeObserver = new ResizeObserver(() => {
    chart?.resize();
  });
  resizeObserver.observe(chartRef.value);
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  resizeObserver = null;
  chart?.dispose();
  chart = null;
});
</script>

<style scoped lang="less"></style>
