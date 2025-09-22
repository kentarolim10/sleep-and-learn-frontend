import ProgressBar from "@/components/ProgressBar";
import { Image, Pressable, View } from "react-native";

export default function Play() {
  return (
    <View className="flex-1 bg-dark-purple">
      <Image
        source={require("../../assets/images/Background.png")} // replace with your image path
        className="absolute w-full h-full"
        resizeMode="cover"
      />
      <View className="absolute bottom-52 flex items-center justify-center left-0 right-0 px-8">
        <ProgressBar />
        <View className="mt-12 flex flex-row">
          <Pressable className=" bg-tinted-white px-10 py-10 rounded-full"></Pressable>
        </View>
      </View>
    </View>
  );
}
