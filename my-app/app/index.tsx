import BookList from "@/components/BookList";
import Navbar from "@/components/Navbar";
import ThemeToggleButton from "@/components/ThemeToggleButton";
import ThemeProvider from "@/src/context/ThemeProvider";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <ThemeProvider>
      <SafeAreaView style={{ flex: 1 }} className='bg-white dark:bg-slate-900'>
        <Navbar />

        <Text className='my-4 text-center text-2xl font-bold text-slate-900 dark:text-white'>
          Welcome to the Book App
        </Text>

        <View className='w-full flex-1 p-4'>
          <BookList />
        </View>

        <ThemeToggleButton />
      </SafeAreaView>
    </ThemeProvider>
  );
}
