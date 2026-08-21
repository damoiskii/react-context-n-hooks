import { AuthContext } from "@/src/context/AuthContext";
import { ThemeContext } from "@/src/context/ThemeProvider";
import React , {useContext}from "react";
import { Text, TouchableOpacity, View } from "react-native";

const Navbar = () => {
  const { isAuthenticated, toggleAuth } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);

  return (
    <View className='navbar' style={{ backgroundColor: theme === "dark" ? "p-4 dark:bg-slate-800" : "bg-slate-100 p-4", padding: 10 }}>
    <Text>Home</Text>
    <Text>About</Text>
    <Text>Contact</Text>
    <TouchableOpacity onPress={toggleAuth}>
      <Text>{isAuthenticated ? "Logout" : "Login"}</Text>
    </TouchableOpacity>
  </View>
  );
};

export default Navbar;
