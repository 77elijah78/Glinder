import { store } from "@/redux/store";
import { colors } from "@/theme/styles";
import { Stack } from "expo-router";
import { View } from "react-native";
import { Provider } from "react-redux";

export default function RootLayout() {


    

    

    return (
        <Provider store={store}>
        <View style={{
            flex: 1,
            backgroundColor: colors.background.primary
        }}>
            <Stack screenOptions={{animation: 'none'}}>
                <Stack.Screen name="index" options={{headerShown: false}}/>
                <Stack.Screen name="(auth)" options={{headerShown: false}}/>
                <Stack.Screen name="(root)" options={{headerShown: false}}/>
            </Stack>
        </View>
        </Provider>

    )
}
