import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.parliamo.italian",
  appName: "Parliamo Italian",
  webDir: "dist",
  backgroundColor: "#0f172a",
  plugins: {
    StatusBar: {
      style: "DARK",
      backgroundColor: "#0f172a",
    },
  },
};

export default config;
