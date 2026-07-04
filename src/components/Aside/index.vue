<template>
  <div class="aside">
    <el-menu
      router
      :default-active="defaultActive"
      :background-color="'transparent'"
      @open="handleOpen"
      @close="handleClose"
    >
      <el-menu-item
        v-for="item in menuConfig"
        :key="item.url"
        :index="item.url"
      >
        {{ item.title }}
      </el-menu-item>
    </el-menu>
  </div>
</template>
<script setup>
import { ref, watch } from "vue";
import { useRoute } from "vue-router";
const route = useRoute();
import menuConfig from "./menu.config.js";

const defaultActive = ref(menuConfig[0].url);
watch(
  () => route.path,
  (newPath) => {
    defaultActive.value = newPath;
  },
  { immediate: true },
);
</script>
<style scoped lang="less">
.aside {
  height: 100vh;
  background-color: #304156;
  display: flex;
  flex-direction: column;

  :deep(.el-menu) {
    border-right: none;
    padding: 16px 0;

    .el-menu-item {
      height: 48px;
      line-height: 48px;
      margin: 4px 12px;
      border-radius: 8px;
      color: #bfcbd9;
      font-size: 14px;
      transition: all 0.25s ease;

      &:hover {
        color: #fff;
        background-color: rgba(255, 255, 255, 0.08);
      }

      &.is-active {
        color: #fff;
        background-color: #409eff;
        font-weight: 500;
      }
    }
  }
}
</style>
