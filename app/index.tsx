import { config } from "@/config";
import { initDB } from "@/database/db";
import { getLoginDetails } from "@/database/getQueries";
import { initializeSchema } from "@/database/schema";
import WebSocketService from "@/services/SocketManager";
import { Redirect, router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);


  useEffect(() => {
  
    const socket = WebSocketService.getInstance();
    const init = async () => {
      try {
        await initDB();
        await initializeSchema();

        const loginDetails = await getLoginDetails();
        const phoneNumber = loginDetails?.phoneNumber ?? null;
        const pass = loginDetails?.passWord ?? null;
        const clientId = loginDetails?.clientId ?? null;

        console.log("🧠 Loaded login detail:", phoneNumber, pass, clientId);

        if (phoneNumber) {
          setLoggedIn(true);
          const sendPostRequest = async () => {
            try {
              const response = await fetch(
                `${config.serverAddress}/api/login`,
                {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    phoneNumber: `${phoneNumber}`,
                    password: `${pass}`,
                  }),
                },
              );

              const token = response.headers.get("x-auth-token");
              if (token != null) {
                const socket = WebSocketService.getInstance();

                socket.connect(config.webSocketAddress, token);

                router.replace("/(root)/home");
              }
            } catch (error) {
              console.error("Error:", error);
            }
          };
          sendPostRequest();
        } else {
          setLoggedIn(false);
        }
      } catch (err) {
        console.error("❌ DB error:", err);
        setLoggedIn(false);
      } finally {
        setIsLoading(false);
      }
    };

    init();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (loggedIn) {
    return <Redirect href="/home" />;
  }

  return <Redirect href="/(auth)/sign-in" />;
};

export default Home;
