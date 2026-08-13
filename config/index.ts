import Constants from "expo-constants";

interface Config {
  serverAddress: string;
  webSocketAddress: string;
  environment: "development" | "production" | "test";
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
  };
};

export const config = getConfig();
