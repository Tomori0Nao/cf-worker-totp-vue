
<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

// TOTP相关状态
const token = ref('------');
const timeRemaining = ref(0);
const progress = computed(() => (timeRemaining.value / 30) * 100);
const isLoading = ref(false);
const error = ref('');

// 计算TOTP码的剩余有效时间（基于30秒周期）
const calculateTimeRemaining = () => {
  const now = Math.floor(Date.now() / 1000); // 当前时间戳（秒）
  const currentCycleStart = Math.floor(now / 30) * 30; // 当前30秒周期的开始时间
  const nextCycleStart = currentCycleStart + 30; // 下一个30秒周期的开始时间
  return nextCycleStart - now; // 剩余秒数
};

// 获取TOTP码
const fetchTotp = async () => {
  isLoading.value = true;
  error.value = '';
  
  try {
    const response = await fetch('/totp/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({})
    });
    
    if (!response.ok) {
      throw new Error(`请求失败: ${response.status}`);
    }
    
    const data = await response.json();
    token.value = data.otp;
    timeRemaining.value = calculateTimeRemaining(); // 使用计算的剩余时间
  } catch (err) {
    console.error('获取TOTP失败:', err);
    error.value = err instanceof Error ? err.message : '获取验证码失败';
    token.value = '------';
  } finally {
    isLoading.value = false;
  }
};

// 复制验证码到剪贴板
const copyToken = async () => {
  try {
    await navigator.clipboard.writeText(token.value);
    alert('验证码已复制到剪贴板');
  } catch (err) {
    console.error('复制失败:', err);
    alert('复制失败，请手动复制验证码');
  }
};

// 定时器相关
let countdownTimer: number | null = null;
let refreshTimer: number | null = null;

// 更新倒计时
const updateCountdown = () => {
  if (timeRemaining.value > 0) {
    timeRemaining.value -= 1;
  } else {
    // 当倒计时结束时，重新获取TOTP
    fetchTotp();
  }
};

// 组件挂载时初始化
onMounted(() => {
  // 立即获取一次TOTP
  fetchTotp();
  
  // 设置倒计时定时器，每秒更新一次
  countdownTimer = window.setInterval(updateCountdown, 1000);
  
  // 设置刷新定时器，每30秒刷新一次TOTP
  refreshTimer = window.setInterval(fetchTotp, 30000);
});

// 组件卸载前清理定时器
onBeforeUnmount(() => {
  if (countdownTimer !== null) {
    clearInterval(countdownTimer);
  }
  if (refreshTimer !== null) {
    clearInterval(refreshTimer);
  }
});
</script>

<template>
  <v-card class="mx-auto my-4" max-width="400">
    <v-card-title class="text-center">
      {{ '验证码' }}
    </v-card-title>
    
    <v-card-text class="text-center">
      <v-fade-transition mode="out-in">
        <div v-if="isLoading && token === '------'" key="loading">
          <v-progress-circular
            indeterminate
            color="primary"
            size="64"
          ></v-progress-circular>
          <div class="mt-2">获取验证码中...</div>
        </div>
        
        <div v-else key="token">
          <div class="text-h3 font-weight-bold token-display">
            {{ token }}
          </div>
          
          <v-progress-linear
            v-model="progress"
            color="primary"
            height="10"
            rounded
            class="my-4"
          ></v-progress-linear>
          
          <div class="text-subtitle-1">
            剩余时间: {{ timeRemaining }} 秒
          </div>
          
          <v-alert
            v-if="error"
            type="error"
            variant="tonal"
            class="mt-2"
            density="compact"
          >
            {{ error }}
          </v-alert>
        </div>
      </v-fade-transition>
    </v-card-text>
    
    <v-card-actions>
      <v-spacer></v-spacer>
      <v-btn
        color="primary"
        prepend-icon="mdi-content-copy"
        @click="copyToken"
        :disabled="isLoading || !!error || token === '------'"
      >
        复制验证码
      </v-btn>
      <v-btn
        color="secondary"
        prepend-icon="mdi-refresh"
        @click="fetchTotp"
        :loading="isLoading"
        :disabled="isLoading"
        class="ml-2"
      >
        刷新
      </v-btn>
      <v-spacer></v-spacer>
    </v-card-actions>
  </v-card>
</template>

<style scoped>
.token-display {
  letter-spacing: 4px;
  font-family: monospace;
}
</style>