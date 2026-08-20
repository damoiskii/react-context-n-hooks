import BookList from "@/components/BookList";
import Navbar from "@/components/Navbar";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Navbar />
      <Text className='text-2xl font-bold text-center my-4'>
        Welcome to the Book App
      </Text>
      <View className="flex-1 w-full p-4">
        <BookList />
      </View>
    </SafeAreaView>
  );
}
