import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.ahmedelgarhy.ecosystem",
  appName: "Ahmed Elgarhy",
  webDir: "out",
  server: {
    androidScheme: "https",
    iosScheme: "https",
    hostname: "ahmedelgarhy.com",
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1400,
      backgroundColor: "#071F49",
      showSpinner: false,
    },
    StatusBar: {
      style: "DARK",
      backgroundColor: "#071F49",
    },
    PushNotifications: {
      presentationOptions: ["badge", "sound", "alert"],
    },
  },
};

export default config;
