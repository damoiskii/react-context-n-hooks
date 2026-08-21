
type Action =
  | { type: "ADD_BOOK"; payload: string }
  | { type: "REMOVE_BOOK"; payload: string };

type State = string[];

export const bookReducer = (state: State, action: Action) => {
  switch (action.type) {
    case "ADD_BOOK":
      if (action.payload) {
        return [...state, action.payload];
      }
      return state;

    case "REMOVE_BOOK":
      if (action.payload) {
        return state.filter((book) => book !== action.payload);
      }
      return state;
      
    default:
      return state;
  }
};