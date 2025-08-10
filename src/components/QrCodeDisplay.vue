
<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';

interface QrCodeItem {
  id: number;
  label: string;
  description?: string;
  content: string;
}

const props = defineProps<{
  qrCodes?: QrCodeItem[];
}>();

// 默认数据，用于UI展示
const defaultQrCodes = [
  {
    id: 1,
    label: 'user',
    description: 'TOPT 二维码',
    content: 'otpauth://totp/Example:user?secret=JBSWY3DPEHPK3PXP&issuer=Example',
  },
  // {
  //   id: 2,
  //   label: '示例账户 2',
  //   description: '示例账户2的二维码',
  //   content: 'otpauth://totp/Example:user2?secret=JBSWY3DPEHPK3PXP&issuer=Example',
  // },
  // {
  //   id: 3,
  //   label: '示例账户 3',
  //   description: '示例账户3的二维码',
  //   content: 'otpauth://totp/Example:user3?secret=JBSWY3DPEHPK3PXP&issuer=Example',
  // }
];

const codes = computed(() => props.qrCodes || defaultQrCodes);
const currentIndex = ref(0);
const currentQrCode = computed(() => codes.value[currentIndex.value]);

// SVG 二维码数据
const qrCodeSvg = ref('');
const isLoading = ref(false);
const errorMessage = ref('');

// 导航到下一个二维码
const nextQrCode = () => {
  if (currentIndex.value < codes.value.length - 1) {
    currentIndex.value++;
  }
};

// 导航到上一个二维码
const prevQrCode = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--;
  }
};

// 从服务器获取二维码 SVG
const fetchQrCodeSvg = async () => {
  isLoading.value = true;
  errorMessage.value = '';
  
  try {
    // 发送POST请求到/totp/showQRCode端点
    const response = await fetch('/totp/showQRCode', {
      method: 'POST',
      
    });
    
    if (!response.ok) {
      throw new Error(`请求失败: ${response.status} ${response.statusText}`);
    }
    
    // 获取SVG响应
    const svgText = await response.text();
    qrCodeSvg.value = svgText;
  } catch (error) {
    console.error('获取二维码失败:', error);
    errorMessage.value = '获取二维码失败，请稍后再试';
    qrCodeSvg.value = '';
  } finally {
    isLoading.value = false;
  }
};

// 监听当前二维码变化
watch(() => currentQrCode.value, (newQrCode) => {
  if (newQrCode ) {
    fetchQrCodeSvg();
  }
}, { immediate: true });

// 组件挂载时获取第一个二维码
onMounted(() => {
  if (currentQrCode.value) {
    fetchQrCodeSvg();
  }
});
</script>

<template>
  <v-card class="mx-auto my-4" max-width="400">
    <v-card-title class="text-center">
      {{ currentQrCode.label }}
    </v-card-title>
    
    <v-card-text class="text-center">
      <div class="qrcode-container">
        <!-- 加载中状态 -->
        <v-progress-circular
          v-if="isLoading"
          indeterminate
          color="primary"
          size="64"
        ></v-progress-circular>
        
        <!-- 错误状态 -->
        <v-alert
          v-else-if="errorMessage"
          type="error"
          variant="tonal"
          class="mb-4"
        >
          {{ errorMessage }}
        </v-alert>
        
        <!-- 显示二维码 SVG -->
        <div v-else-if="qrCodeSvg" v-html="qrCodeSvg" class="qr-code-svg"></div>
        
        <!-- 无数据状态 -->
        <div v-else class="text-subtitle-1 text-grey">
          无可用二维码
        </div>
      </div>
    </v-card-text>
    
    <v-card-actions>
      <v-btn
        :disabled="currentIndex === 0"
        icon="mdi-chevron-left"
        @click="prevQrCode"
      ></v-btn>
      
      <v-spacer></v-spacer>
      
      <div class="text-caption">
        {{ currentIndex + 1 }} / {{ codes.length }}
      </div>
      
      <v-spacer></v-spacer>
      
      <v-btn
        :disabled="currentIndex === codes.length - 1"
        icon="mdi-chevron-right"
        @click="nextQrCode"
      ></v-btn>
    </v-card-actions>
  </v-card>
</template>

<style scoped>
.qrcode-container {
  display: flex;
  justify-content: center;
  margin: 20px 0;
}

.qr-code-svg {
  width: 200px;
  height: 200px;
  margin: 0 auto;
}

.qr-code-svg svg {
  width: 100%;
  height: 100%;
}
</style>