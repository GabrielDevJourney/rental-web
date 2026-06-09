import { ArrowUpRight, ArrowRight, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { carById } from "@/lib/data";
import type { Transaction } from "@/types";

interface TransactionRowProps {
  tx: Transaction;
}

export function TransactionRow({ tx }: TransactionRowProps) {
  const isCredit = tx.amount > 0;
  const car = tx.carId ? carById(tx.carId) : null;

  const Icon = tx.type === "REFUND" ? RefreshCw : isCredit ? ArrowUpRight : ArrowRight;

  const amountColor =
    tx.type === "DEPOSIT"
      ? "text-success"
      : tx.type === "REFUND"
        ? "text-info"
        : "text-destructive";

  const title =
    tx.type === "RENTAL_DEBIT" && car ? `${car.brand} ${car.model} ${car.variant}` : tx.title;

  const subtitle =
    tx.type === "RENTAL_DEBIT" ? `Rental · ${tx.date}` : `${tx.date} · ${tx.time}`;

  return (
    <div className="flex items-center gap-3 py-3.5 border-b border-border/60 last:border-0">
      <div className="size-9 flex-none flex items-center justify-center rounded-full bg-muted">
        <Icon className="size-4 text-muted-foreground" strokeWidth={1.5} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground truncate">{title}</p>
        <p className="text-xs text-muted-foreground font-mono mt-0.5">{subtitle}</p>
      </div>
      <span className={cn("text-sm font-semibold font-mono tabular-nums", amountColor)}>
        {isCredit ? "+" : "−"}
        {Math.abs(tx.amount).toLocaleString()}
      </span>
    </div>
  );
}
