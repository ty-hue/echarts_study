<template>
  <div class="common-layout">
    <el-container>
      <el-aside width="200px">
        <Aside />
      </el-aside>
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import Aside from "@/components/Aside/index.vue";
</script>
<style scoped lang="less">
.common-layout {
  height: 100vh;
  .main-content {
    padding: 0px;
  }
}
</style>
