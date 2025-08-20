import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import { initialState, reducer, type Action, type State } from "./reducer";

type ContextType = [State, Dispatch<Action>];

const Context = createContext<ContextType | undefined>(undefined);

export const ContextProvider = ({ children }: { children: ReactNode }) => {
  const data = useReducer(reducer, initialState);
  return <Context.Provider value={data}>{children}</Context.Provider>;
};

export const useStateValue = (): ContextType => {
  const ctx = useContext(Context);
  if (!ctx) {
    throw new Error("useStateValue must be used within a ContextProvider");
  }
  return ctx;
};
