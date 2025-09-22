import { View } from "react-native";

export default function ProgressBar() {
  return (
    <View className="h-4 w-full bg-tinted-white rounded-full overflow-hidden">
      <View className="h-full w-1/5 bg-grey-blue" />
    </View>
  );
}
