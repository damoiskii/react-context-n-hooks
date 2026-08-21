import books from "@/constants/books";
import { bookReducer } from "@/reducers/BookReducer";
import { createContext, useReducer } from "react";

const allBooks = books;

type BookContextType = {
  books: string[];
  // setBooks: (books: string[]) => void;
  // addBook: (book: string) => void;
  // removeBook: (book: string) => void;
  dispatch: React.Dispatch<any>;
};

export const BookContext = createContext<BookContextType>(null as any);

export const BookContextProvider = (props: any) => {
  // const [books, setBooks] = useState<string[]>(allBooks);

    // const addBook = (book: string) => {
    //   setBooks((prevBooks) => [...prevBooks, book]);
    // };

    // const removeBook = (book: string) => {
    //   setBooks((prevBooks) => prevBooks.filter((b) => b !== book));
    // };

    const [books, dispatch] = useReducer(bookReducer, allBooks);

    return (
    <BookContext.Provider value={{ books, dispatch }}>
      {props.children}
    </BookContext.Provider> 
    );
}