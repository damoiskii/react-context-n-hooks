import { useTheme } from "@/src/context/ThemeProvider";
import { Text, TouchableOpacity, View } from "react-native";

const ThemeToggleButton = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <View className="mt-4 flex items-center justify-center">
      <TouchableOpacity
        className="rounded-lg bg-primary p-4"
        onPress={toggleTheme}
      >
        <Text className="text-center font-bold text-white">
          {theme === "light" ? "Switch to Dark" : "Switch to Light"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ThemeToggleButton;