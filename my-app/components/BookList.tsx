import { BookContext } from "@/src/context/BookContext";
import { ThemeContext } from "@/src/context/ThemeProvider";
import { FontAwesome5 } from "@expo/vector-icons";
import React, { useContext } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import NewBookForm from "./NewBookForm";

const BookList = () => {
  const { theme } = useContext(ThemeContext);
  const { books, dispatch } = useContext(BookContext);

  const removeBook = (book: string) => {
    dispatch({ type: "REMOVE_BOOK", payload: book });
  };


  return (
    <View className='flex'>
      {books.map((book, index) => {
        return (
          <View
            key={index}
            className={`p-2 border-b border-gray-300 w-full ${theme === "dark" ? "bg-gray-800" : "bg-white"}`}
          >
            <View className='flex-row items-center justify-between'>
              <Text className='text-sm'>
                {index + 1}. {book}
              </Text>

              <TouchableOpacity
                onPress={() => removeBook(book)}
                className='mt-1 rounded bg-red-600 p-1'
              >
                {/* <Text className='text-center font-bold text-white'>Remove</Text> */}
                <FontAwesome5 name='trash' size={10} color='white' />
              </TouchableOpacity>
            </View>
          </View>
        );
      })}

      <NewBookForm />
    </View>
  );
};

export default BookList;
