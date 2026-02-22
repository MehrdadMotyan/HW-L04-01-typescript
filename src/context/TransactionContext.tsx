import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { Transaction } from "../types.js";

type TransactionInput = Omit<Transaction, "id">;

type TransactionContextType = {
  transactions: Transaction[];
  categories: string[];
  addTransaction: (transaction: TransactionInput) => void;
  deleteTransaction: (id: string) => void;
  setCategories: React.Dispatch<React.SetStateAction<string[]>>;
};

export const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

type ProviderProps = {
  children: ReactNode;
};

export const TransactionProvider = ({ children }: ProviderProps) => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const savedData = localStorage.getItem("transactions");
    return savedData ? (JSON.parse(savedData) as Transaction[]) : [];
  });

  const [categories, setCategories] = useState<string[]>([
    "غذا",
    "حمل و نقل",
    "قبوض",
    "تفریح",
  ]);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction: TransactionInput) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
    };

    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        categories,
        addTransaction,
        deleteTransaction,
        setCategories,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};