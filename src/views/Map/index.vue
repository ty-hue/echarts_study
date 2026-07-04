<template>
  <div class="map-wrapper">
    <BaseMapChart
      title="中国地图"
      subtext="各省市数据分布"
      :data="data"
      height="100vh"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import BaseMapChart from "@/components/BaseMapChart/index.vue";

const data = ref([]);

onMounted(() => {
  data.value = [
    { name: "新疆维吾尔自治区", value: 120000 },
    { name: "北京市", value: 200000 },
    { name: "河北省", value: 200 },
    { name: "山西省", value: 6000 },
    { name: "湖北省", value: 6000 },
    { name: "湖南省", value: 1000 },
    { name: "陕西省", value: 20000 },
    { name: "江西省", value: 200 },
    { name: "河南省", value: 6000 },
    { name: "辽宁省", value: 80000 },
    { name: "吉林省", value: 200 },
    { name: "黑龙江省", value: 90000 },
    { name: "浙江省", value: 10000 },
    { name: "安徽省", value: 20000 },
    { name: "江苏省", value: 40000 },
    { name: "四川省", value: 10000 },
    { name: "贵州省", value: 20000 },
    { name: "云南省", value: 89000 },
    { name: "内蒙古自治区", value: 9000 },
    { name: "青海省", value: 20000 },
    { name: "西藏自治区", value: 10000 },
    { name: "宁夏回族自治区", value: 20000 },
    { name: "海南省", value: 20000 },
    { name: "台湾省", value: 80000 },
    { name: "广东省", value: 10000 },
    { name: "福建省", value: 30000 },
    { name: "江西省", value: 7000 },
    { name: "南沙诸岛", value: 89000 },
  ];
});
</script>

<style scoped lang="less">
.map-wrapper {
  width: 100%;
  height: 100vh;
}
</style>
