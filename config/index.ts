import Constants from "expo-constants";

interface Config {
  serverAddress: string;
  webSocketAddress: string;
  environment: "development" | "production" | "test";
  deviceTargetId: string;
  eventTargetId: string;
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
  };
};

export const config = getConfig();
