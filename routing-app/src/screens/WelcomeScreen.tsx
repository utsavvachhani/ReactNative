import { View, Text, Pressable } from "react-native";

export default function WelcomeScreen({ navigation }: any) {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-3xl font-bold mb-6">Welcome to Shoapzya 🚀</Text>

      <Pressable
        onPress={() => navigation.navigate("Home")}
        className="bg-black px-6 py-3 rounded-xl"
      >
        <Text className="text-white text-lg">Go to Home</Text>
      </Pressable>
    </View>
  );
}
