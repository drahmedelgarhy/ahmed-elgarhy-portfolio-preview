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
      launchShowDuration: 1500,
      backgroundColor: "#F7F8FA",
      showSpinner: false,
    },
    PushNotifications: {
      presentationOptions: ["badge", "sound", "alert"],
    },
  },
};

export default config;
