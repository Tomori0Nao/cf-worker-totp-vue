
<script setup lang="ts">
import { ref } from 'vue';

const activeTab = ref('totp'); // 默认显示TOTP验证码

// 定义事件
const emit = defineEmits<{
  (e: 'update:tab', tab: string): void
}>();

// 切换标签页
const switchTab = (tab: string) => {
  activeTab.value = tab;
  emit('update:tab', tab);
};
</script>

<template>
  <v-card flat>
    <v-tabs
      v-model="activeTab"
      color="primary"
      align-tabs="center"
      grow
    >
      <v-tab value="totp" @click="switchTab('totp')">
        <v-icon start>mdi-numeric</v-icon>
        TOTP 验证码
      </v-tab>
      
      <v-tab value="qrcode" @click="switchTab('qrcode')">
        <v-icon start>mdi-qrcode</v-icon>
        二维码
      </v-tab>
    </v-tabs>
  </v-card>
</template>

<style scoped>
/* 可以添加自定义样式 */
</style>