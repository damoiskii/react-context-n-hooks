import { AuthContext } from "@/src/context/AuthContext";
import { ThemeContext } from "@/src/context/ThemeProvider";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

const Navbar = () => {
  return (
    <AuthContext.Consumer>
      {(authContext) => (
        <ThemeContext.Consumer>
          {(themeContext) => (
            <View className='navbar'>
              <Text>Home</Text>
              <Text>About</Text>
              <Text>Contact</Text>
              <TouchableOpacity onPress={authContext?.toggleAuth}>
                <Text>{authContext?.isAuthenticated ? "Logout" : "Login"}</Text>
              </TouchableOpacity>
            </View>
          )}
        </ThemeContext.Consumer>
      )}
    </AuthContext.Consumer>
  );
};

export default Navbar;
