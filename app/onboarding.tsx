import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { BrandMark } from "@/components/BrandMark";
import { brand } from "@/brand";

const POINTS = [
  { icon: "radio-outline" as const, text: "Watch every arrival the moment it clocks in" },
  { icon: "trophy-outline" as const, text: "Results, averages and standings, calculated for you" },
  { icon: "egg-outline" as const, text: "Register birds and manage your loft in one place" },
  { icon: "card-outline" as const, text: "Pay entry fees securely in the app" },
];

const Onboarding = () => {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white px-6">
      <View className="flex-1 justify-center">
        <BrandMark size={84} />
        <Text className="text-4xl font-extrabold text-gray-900 mt-8">
          Race day,{"\n"}
          <Text className="text-primary">in real time.</Text>
        </Text>
        <Text className="text-base text-gray-500 mt-3">
          {brand.name} brings live pigeon racing, results and loft management to your phone.
        </Text>

        <View className="mt-10 gap-5">
          {POINTS.map((p) => (
            <View key={p.text} className="flex-row items-center gap-4">
              <View className="w-11 h-11 rounded-xl bg-primary-50 items-center justify-center">
                <Ionicons name={p.icon} size={22} color="#2457F5" />
              </View>
              <Text className="flex-1 text-base text-gray-700">{p.text}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className="mb-14">
        <TouchableOpacity className="bg-primary rounded-xl py-4 items-center" onPress={() => router.push("/login")}>
          <Text className="text-white text-lg font-semibold">Get started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Onboarding;

export { ErrorBoundary } from "@/components/ErrorScreen";
