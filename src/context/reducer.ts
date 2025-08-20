export interface MovieItem {
  id: number;
  original_title: string;
  poster_path?: string;
  vote_average?: number;
}

export interface State {
  count: number;
  saved: MovieItem[];
  wishlist: MovieItem[];
  token: string | null;
}

export type Action =
  | { type: "SAVED"; payload: MovieItem }
  | { type: "REMOVE"; payload: number }; 

const store = JSON.parse(localStorage.getItem("store") || "null");

export const initialState: State =
  store || {
    count: 0,
    saved: [],
    wishlist: [],
    token: null,
  };

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SAVED": {
      const exists = state.saved.find((m) => m.id === action.payload.id);
      const updated = exists
        ? state.saved.filter((m) => m.id !== action.payload.id)
        : [...state.saved, action.payload];

      const newState = { ...state, saved: updated };
      localStorage.setItem("store", JSON.stringify(newState));
      return newState;
    }

    case "REMOVE": {
      const updated = state.saved.filter((m) => m.id !== action.payload);
      const newState = { ...state, saved: updated };
      localStorage.setItem("store", JSON.stringify(newState));
      return newState;
    }

    default:
      return state;
  }
}
