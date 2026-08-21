import { ThemeContext } from "@/src/context/ThemeProvider";
import { useContext } from "react";
import { Text, TouchableOpacity, View } from "react-native";

const ToggleButtonGroup = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <View className='mt-4 flex-1 items-center justify-center bg-white'>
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

export default ToggleButtonGroup;
