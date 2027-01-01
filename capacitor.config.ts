import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.nova.studio',
  appName: 'Nova',
  webDir: 'dist',
  bundledWebRuntime: false,
  server: {
    androidScheme: 'https',
    cleartext: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: '#141413',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#141413',
    },
    UpdatePlugin: {
      ANDROID_SUPPORT_PATH: 'android/app/src/main/java/com/nova/studio',
      ANDROID_SKIP_FIRST_LAUNCH_SCREEN: true,
    },
    File: {},
  },
};

export default config;
