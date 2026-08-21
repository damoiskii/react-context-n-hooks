import books from "@/constants/books";
import { createContext, useState } from "react";

const allBooks = books;

type BookContextType = {
  books: string[];
  setBooks: (books: string[]) => void;
};

export const BookContext = createContext<BookContextType>(null as any);

export const BookContextProvider = (props: any) => {
  const [books, setBooks] = useState<string[]>(allBooks);

    return (
    <BookContext.Provider value={{ books, setBooks }}>
      {props.children}
    </BookContext.Provider> 
    );
}