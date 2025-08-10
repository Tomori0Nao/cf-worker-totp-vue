<script setup lang="ts">
import { ref } from 'vue';
import TotpDisplay from './components/TotpDisplay.vue';
import QrCodeDisplay from './components/QrCodeDisplay.vue';
import NavTabs from './components/NavTabs.vue';

// 控制当前显示的标签页
const activeTab = ref('totp');

// 更新当前标签页
const updateActiveTab = (tab: string) => {
  activeTab.value = tab;
};
</script>

<template>
  <v-app>
    <v-app-bar color="primary" app>
      <v-app-bar-title>TOTP 验证器</v-app-bar-title>
    </v-app-bar>

    <v-main>
      <v-container>
        <!-- 导航组件 -->
        <NavTabs @update:tab="updateActiveTab" />
        
        <v-row class="mt-4">
          <v-col cols="12">
            <!-- 根据activeTab显示不同组件 -->
            <v-fade-transition mode="out-in">
              <div v-if="activeTab === 'totp'" key="totp">
                <h2 class="text-h4 mb-4 text-center">TOTP 验证码</h2>
                <TotpDisplay label="当前验证码" />
              </div>
              
              <div v-else-if="activeTab === 'qrcode'" key="qrcode">
                <h2 class="text-h4 mb-4 text-center">二维码</h2>
                <QrCodeDisplay />
              </div>
            </v-fade-transition>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <v-footer app class="text-center">
      <div class="mx-auto">
        &copy; {{ new Date().getFullYear() }} - TOTP 验证器示例
      </div>
    </v-footer>
  </v-app>
</template>

<style>
/* 全局样式 */
html, body {
  margin: 0;
  padding: 0;
  height: 100%;
}

.v-application {
  min-height: 100vh;
}
</style>