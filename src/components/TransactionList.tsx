import React, { useContext, useState, useMemo } from "react";
import { TransactionContext } from "../context/TransactionContext.jsx";
import {
  List,
  ListItem,
  ListItemText,
  IconButton,
  Typography,
  Paper,
  Chip,
  Box,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import type { Transaction } from "../types.ts";

const TransactionList: React.FC = () => {
  const context = useContext(TransactionContext);

  if (!context) {
    throw new Error("TransactionContext is undefined");
  }

  const { transactions, deleteTransaction, categories } = context;

  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredTransactions: Transaction[] = useMemo(() => {
    const search = searchTerm.toLowerCase();

    return transactions.filter((t: Transaction) => {
      const matchesSearch =
        t.title.toLowerCase().includes(search) ||
        t.amount.toString().includes(search);

      const matchesCategory =
        selectedCategory === "all" || t.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [transactions, searchTerm, selectedCategory]);

  return (
    <Paper elevation={3} className="p-6 rounded-2xl h-full" dir="rtl">
      <Typography
        variant="h6"
        className="mb-4 font-bold text-right text-slate-700"
      >
        تاریخچه تراکنش‌ها
      </Typography>

      <div className="flex flex-wrap md:flex-row gap-2 mt-5 mb-4 items-center">
        <input
          type="text"
          placeholder="جستجو بر اساس عنوان یا مبلغ..."
          value={searchTerm}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setSearchTerm(e.target.value)
          }
          className="flex-1 min-w-[200px] p-2 border-2 rounded-lg text-sm"
        />

        <select
          value={selectedCategory}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            setSelectedCategory(e.target.value)
          }
          className="flex-1 min-w-[125px] p-2 border-2 rounded-lg text-sm"
        >
          <option value="all">همه دسته‌ها</option>
          {categories &&
            categories.map((cat: string) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
        </select>
      </div>

      {filteredTransactions.length === 0 ? (
        <Typography className="text-gray-500 text-center py-10 font-medium">
          هنوز تراکنشی ثبت نشده یا با فیلتر مطابقت ندارد.
        </Typography>
      ) : (
        <List>
          {filteredTransactions.map((t: Transaction) => (
            <ListItem
              key={t.id}
              className="mb-2 border-b last:border-0 hover:bg-slate-50 transition-all rounded-lg"
              secondaryAction={
                <IconButton
                  edge="end"
                  aria-label="delete"
                  onClick={() => deleteTransaction(t.id)}
                >
                  <DeleteIcon className="text-red-400" />
                </IconButton>
              }
              sx={{ paddingLeft: "50px" }}
            >
              <ListItemText
                primary={
                  <Box className="flex justify-between items-center mb-1">
                    <span className="font-bold text-slate-800">
                      {t.title}
                    </span>

                    <span
                      className={`font-bold flex items-center gap-1 ${
                        t.type === "income"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                      style={{ direction: "ltr" }}
                    >
                      <span>{t.type === "income" ? "+" : "-"}</span>
                      <span>{t.amount.toLocaleString()}</span>
                      <span
                        className="text-[10px] mr-1"
                        style={{ direction: "rtl" }}
                      >
                        تومان
                      </span>
                    </span>
                  </Box>
                }
                secondary={
                  <div className="flex gap-2 items-center mt-2">
                    <Chip
                      label={t.category}
                      size="small"
                      variant="filled"
                      className="bg-slate-100 text-slate-600 font-medium"
                    />
                    <span className="text-[11px] text-gray-400 font-medium">
                      {t.date}
                    </span>
                  </div>
                }
              />
            </ListItem>
          ))}
        </List>
      )}
    </Paper>
  );
};

export default TransactionList;