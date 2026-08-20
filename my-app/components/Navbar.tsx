import React from "react";
import { Text, View } from "react-native";
import { ThemeContext } from "@/src/context/ThemeProvider";

const Navbar = () => {
  return (
    // <View className="navbar">
    //   <Text>Home</Text>
    //   <Text>About</Text>
    //   <Text>Contact</Text>
    // </View>

    <ThemeContext.Consumer>
        {(context) => (
            <View className="navbar">
                <Text>Home</Text>
                <Text>About</Text>
                <Text>Contact</Text>
                {/* <Text>Current Theme: {context?.theme}</Text> */}
            </View>
        )}
    </ThemeContext.Consumer>
  );
};

export default Navbar;
