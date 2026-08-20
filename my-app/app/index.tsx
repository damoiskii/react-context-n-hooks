import BookList from "@/components/BookList";
import Navbar from "@/components/Navbar";
import ThemeToggleButton from "@/components/ThemeToggleButton";
import ThemeProvider from "@/src/context/ThemeProvider";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1 }} className='bg-background'>
      <ThemeProvider>
        <Navbar />
        <Text className='text-2xl font-bold text-center my-4 text-brand'>
          Welcome to the Book App
        </Text>
        <View className='flex-1 w-full p-4'>
          <BookList />
        </View>

        <ThemeToggleButton />
      </ThemeProvider>
    </SafeAreaView>
  );
}
