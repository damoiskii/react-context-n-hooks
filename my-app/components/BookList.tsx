import React, {useContext} from "react";
import { Text, View } from "react-native";
import { ThemeContext } from "@/src/context/ThemeProvider";
import { BookContext } from "@/src/context/BookContext";

const BookList = () => {
  const { theme } = useContext(ThemeContext);
  const { books } = useContext(BookContext);

  const renderBooks = () => {
    return books.map((book, index) => {
      return (
        <View key={index} className={`p-2 border-b border-gray-300 w-full ${theme === "dark" ? "bg-gray-800" : "bg-white"}`}>
          <Text className='text-sm'>
            {index + 1}. {book}
          </Text>
        </View>
      );
    });
  };

  return (
    <View className='flex'>
      {renderBooks()}
    </View>
  );
};

export default BookList;
