import { BookContext } from "@/src/context/BookContext";
import React, { useContext, useState } from "react";
import {
    KeyboardAvoidingView,
    Text,
    TextInput,
    TouchableOpacity
} from "react-native";

const NewBookForm = () => {
  const [title, setTitle] = useState("");
  const { dispatch } = useContext(BookContext);

  const handleAddBook = () => {
    // Logic to add a new book
    if (title.trim() === "") return; // Prevent adding empty titles
    dispatch({ type: "ADD_BOOK", payload: title });
    setTitle(""); // Clear the input field after adding
  };
  return (
    <KeyboardAvoidingView
      behavior='padding'
      className='mt-4 flex items-center justify-center bg-white'
    >
      <Text>New Book Form</Text>

      <Text className='text-sm text-gray-500'>
        Add a new book to your collection
      </Text>

      <Text className='text-sm text-gray-500'>Fill in the details below</Text>

      <TextInput
        placeholder='Book Title'
        className='border border-gray-300 rounded-md p-2 w-[90%]'
        value={title}
        onChangeText={setTitle}
        onSubmitEditing={handleAddBook}
      />

      <TouchableOpacity
        onPress={handleAddBook}
        className='mt-2 rounded-lg bg-blue-600 p-2'
      >
        <Text className='text-center font-bold text-white'>Add Book</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
};

export default NewBookForm;
