import BookList from "@/components/BookList";
import Navbar from "@/components/Navbar";
// import ThemeToggleButton from "@/components/ToggleButtonGroup";
import { AuthProvider } from "@/src/context/AuthContext";
import { BookContextProvider } from "@/src/context/BookContext";
import ThemeProvider from "@/src/context/ThemeProvider";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          className='bg-white dark:bg-gray-900'
        >
          <SafeAreaView style={{ flex: 1 }}>
            <Navbar />

            <Text className='my-4 text-center text-2xl font-bold text-slate-900 dark:text-white'>
              Welcome to the Book App
            </Text>

            <View className='w-full flex-1 p-4'>
              <BookContextProvider>
                <BookList />
              </BookContextProvider>
            </View>

            {/* <ThemeToggleButton /> */}
          </SafeAreaView>
        </ScrollView>
      </AuthProvider>
    </ThemeProvider>
  );
}
