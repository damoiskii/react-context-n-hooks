import React from "react";
import { Text, View } from "react-native";

const Navbar = () => {
  return (
    <View className="flex-row justify-around items-center w-full h-16 bg-gray-300 px-4">
      <Text>Home</Text>
      <Text>About</Text>
      <Text>Contact</Text>
    </View>
  );
};

export default Navbar;
