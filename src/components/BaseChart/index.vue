<template>
  <div ref="chartRef" :style="style"></div>
</template>

<script setup>
import * as echarts from "echarts";
import { onBeforeUnmount, onMounted, ref, watch, computed } from "vue";

const props = defineProps({
  option: {
    type: Object,
    required: true,
  },
  theme: {
    type: [String, Object],
    default: undefined,
  },
  autoResize: {
    type: Boolean,
    default: true,
  },
  width: {
    type: String,
    default: "100%",
  },
  height: {
    type: String,
    default: "100%",
  },
});
const style = computed(() => ({
  width: props.width,
  height: props.height,
}));
const chartRef = ref(null);
let chart = null;
let resizeObserver = null;

const initChart = () => {
  if (!chartRef.value) return;
  chart = echarts.init(chartRef.value, props.theme);
  chart.setOption(props.option);
};

watch(
  () => props.option,
  (newOption) => {
    chart?.setOption(newOption);
  },
);

onMounted(() => {
  initChart();
  if (
    props.autoResize &&
    chartRef.value &&
    typeof ResizeObserver !== "undefined"
  ) {
    resizeObserver = new ResizeObserver(() => chart?.resize());
    resizeObserver.observe(chartRef.value);
  }
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  resizeObserver = null;
  chart?.dispose();
  chart = null;
});

defineExpose({
  getInstance: () => chart,
  resize: () => chart?.resize(),
});
</script>

<style scoped></style>
