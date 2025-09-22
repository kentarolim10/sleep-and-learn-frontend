import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

export default function DreamScreen() {
  const [topic, setTopic] = useState("");
  const [music, setMusic] = useState<string | null>(null);
  const [voice, setVoice] = useState<"male" | "female" | null>(null);

  return (
    <View className="flex-1 bg-dark-purple">
      {/* Fixed background image */}
      <Image
        source={require("../../assets/images/Background.png")} // replace with your image path
        className="absolute w-full h-full"
        resizeMode="cover"
      />

      {/* Scrollable content */}
      <ScrollView
        className="flex-grow px-6 pt-40 pb-12"
        showsVerticalScrollIndicator={false}
      >
        {/* Title */}
        <Text className="text-white text-xl font-bold text-center mb-6 font-nunito-bold">
          What would you like to dream about?
        </Text>

        {/* Input Box */}
        <TextInput
          value={topic}
          onChangeText={setTopic}
          placeholder="Give me a crash course on the industrial revolution and the world impacts it had."
          placeholderTextColor="#9CA3AF"
          multiline
          className="bg-[#1E2742] text-white p-4 rounded-lg min-h-[120px] mb-8"
        />

        {/* Background Music Section */}
        <Text className="text-white text-base font-semibold mb-3">
          Background Music
        </Text>
        <View className="flex-row flex-wrap gap-3 mb-8">
          {["None", "Calm Seas", "Rain", "Forest"].map((item) => (
            <Pressable
              key={item}
              onPress={() => setMusic(item)}
              className={`flex-1 py-3 rounded-lg ${
                music === item ? "bg-blue-600" : "bg-gray-600/70"
              }`}
            >
              <Text className="text-white text-center">{item}</Text>
            </Pressable>
          ))}
        </View>

        {/* Voice Selection */}
        <Text className="text-white text-base font-semibold mb-3">Voice</Text>
        <View className="flex-row space-x-6 justify-center mb-10">
          <Pressable
            onPress={() => setVoice("female")}
            className={`w-16 h-16 rounded-full items-center justify-center ${
              voice === "female" ? "bg-pink-600" : "bg-gray-700/80"
            }`}
          >
            <Text className="text-white text-lg">Female</Text>
          </Pressable>

          <Pressable
            onPress={() => setVoice("male")}
            className={`w-16 h-16 rounded-full items-center justify-center ${
              voice === "male" ? "bg-indigo-600" : "bg-gray-700/80"
            }`}
          >
            <Text className="text-white text-lg">Male</Text>
          </Pressable>
        </View>

        {/* Play Button */}
        <Pressable className="bg-blue-600 py-4 rounded-lg">
          <Text className="text-white text-lg font-bold text-center">PLAY</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
