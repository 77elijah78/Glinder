import Constants from "expo-constants";

interface Config {
  serverAddress: string;
  webSocketAddress: string;
  environment: "development" | "production" | "test";
  deviceTargetId: string;
  eventTargetId: string;
  ipinfoToken: string;
  weatherApiKey: string;
}

const getConfig = (): Config => {
  const extra = Constants.expoConfig?.extra || {};

  const serverAddress = extra.SERVER_ADDRESS;
  const webSocketAddress = extra.WEBSOCKET_ADDRESS;

  if (!serverAddress) {
    throw new Error("SERVER_ADDRESS is not defined in environment variables");
  }

  return {
    serverAddress,
    webSocketAddress,
    environment: (extra.NODE_ENV as any) || "development",
    deviceTargetId: extra.DEVICE_TARGET_ID || "690b52510ab69aa11388bc7d",
    eventTargetId: extra.EVENT_TARGET_ID || "68c036b716e9da443f865844",
    ipinfoToken: extra.IPINFO_TOKEN || "2d7a671f026228",
    weatherApiKey: extra.WEATHER_API_KEY || "e84b482d774301f9d1bf9b3706fa5f02",
  };
};

export const config = getConfig();
