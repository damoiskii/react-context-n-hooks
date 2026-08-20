import React from "react";
import { Text, View } from "react-native";
import books from "@/constants/books";

const BookList = () => {
  const renderBooks = () => {
    return books.map((book, index) => {
      return (
        <View key={index} className='p-2 border-b border-gray-300 w-full'>
          <Text className='text-sm'>
            {index+1}. {book}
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
