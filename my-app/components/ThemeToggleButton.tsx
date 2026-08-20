import { useTheme } from "@/src/context/ThemeProvider";
import { Text, TouchableOpacity, View } from "react-native";

const ThemeToggleButton = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <View className='mt-4 flex-1 items-center justify-center bg-white dark:bg-slate-900'>
      <TouchableOpacity
        className='rounded-lg bg-blue-600 p-4 dark:bg-blue-500'
        onPress={toggleTheme}
      >
        <Text className='text-center font-bold text-white'>
          {theme === "light" ? "Switch to Dark" : "Switch to Light"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ThemeToggleButton;
