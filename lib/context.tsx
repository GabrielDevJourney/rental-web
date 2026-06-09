"use client";

import { createContext, useContext, useReducer, type ReactNode } from "react";
import { toast } from "sonner";
import type { User, Rental, Transaction } from "@/types";
import { MOCK_USER, INITIAL_TXNS, INITIAL_RENTALS } from "@/lib/data";

interface AppState {
  isLoggedIn: boolean;
  user: User;
  balance: number;
  transactions: Transaction[];
  rentals: Rental[];
}

type AppAction =
  | { type: "LOGIN" }
  | { type: "LOGOUT" }
  | { type: "ADD_CREDITS"; amount: number }
  | { type: "CANCEL_RENTAL"; rentalId: string; refund: number }
  | { type: "UPDATE_USER"; patch: Partial<User> };

const initialState: AppState = {
  isLoggedIn: false,
  user: MOCK_USER,
  balance: 2450,
  transactions: INITIAL_TXNS,
  rentals: INITIAL_RENTALS,
};

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "LOGIN":
      return { ...state, isLoggedIn: true };
    case "LOGOUT":
      return { ...state, isLoggedIn: false };
    case "ADD_CREDITS": {
      const newTx: Transaction = {
        id: `t${Date.now()}`,
        type: "DEPOSIT",
        title: "Wallet deposit",
        amount: action.amount,
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        time: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      };
      return {
        ...state,
        balance: state.balance + action.amount,
        transactions: [newTx, ...state.transactions],
      };
    }
    case "CANCEL_RENTAL": {
      const refundTx: Transaction = {
        id: `t${Date.now()}`,
        type: "REFUND",
        title: "Refund — cancelled rental",
        amount: action.refund,
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        time: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      };
      return {
        ...state,
        balance: state.balance + action.refund,
        rentals: state.rentals.map((r) =>
          r.id === action.rentalId ? { ...r, status: "CANCELLED" as const } : r,
        ),
        transactions: [refundTx, ...state.transactions],
      };
    }
    case "UPDATE_USER":
      return { ...state, user: { ...state.user, ...action.patch } };
    default:
      return state;
  }
}

interface AppContextValue extends AppState {
  login: () => void;
  logout: () => void;
  addCredits: (amount: number) => void;
  cancelRental: (rentalId: string, refund: number) => void;
  updateUser: (patch: Partial<User>) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const login = () => dispatch({ type: "LOGIN" });
  const logout = () => dispatch({ type: "LOGOUT" });

  const addCredits = (amount: number) => {
    dispatch({ type: "ADD_CREDITS", amount });
    toast.success(`${amount.toLocaleString()} credits added`);
  };

  const cancelRental = (rentalId: string, refund: number) => {
    dispatch({ type: "CANCEL_RENTAL", rentalId, refund });
    toast.success(`Rental cancelled — ${refund.toLocaleString()} credits refunded`);
  };

  const updateUser = (patch: Partial<User>) => {
    dispatch({ type: "UPDATE_USER", patch });
    toast.success("Profile updated");
  };

  return (
    <AppContext.Provider value={{ ...state, login, logout, addCredits, cancelRental, updateUser }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
