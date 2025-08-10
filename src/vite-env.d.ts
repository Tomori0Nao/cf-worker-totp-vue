/// <reference types="vite/client" />

// webfontloader模块声明
declare module 'webfontloader' {
  interface WebFontConfig {
    google?: {
      families: string[];
    };
    // 可以根据需要添加更多配置选项
  }

  const WebFont: {
    load: (config: WebFontConfig) => void;
  };

  export default WebFont;
}