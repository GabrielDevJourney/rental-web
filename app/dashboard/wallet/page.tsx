"use client";

import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashShell } from "@/components/layout/dash-shell";
import { TransactionRow } from "@/components/layout/transaction-row";
import { BalanceCard } from "@/components/wallet/balance-card";
import { DepositModal } from "@/components/wallet/deposit-modal";
import { EmptyState } from "@/components/ui/empty-state";
import { useApp } from "@/lib/context";
import { cn } from "@/lib/utils";
import type { TransactionType } from "@/types";

const FILTERS: { value: TransactionType | "ALL"; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "DEPOSIT", label: "Deposits" },
  { value: "RENTAL_DEBIT", label: "Rentals" },
  { value: "REFUND", label: "Refunds" },
];

const PER = 6;

export default function WalletPage() {
  const { balance, transactions, user, addCredits } = useApp();
  const [filter, setFilter] = useState<TransactionType | "ALL">("ALL");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => setPage(1), [filter]);

  const txns = transactions.filter((t) => filter === "ALL" || t.type === filter);
  const pages = Math.max(1, Math.ceil(txns.length / PER));
  const shown = txns.slice((page - 1) * PER, page * PER);

  return (
    <DashShell
      title="Wallet"
      maxWidth={920}
      action={
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="size-4 mr-2" />
          Add credits
        </Button>
      }
    >
      <BalanceCard balance={balance} onAddCredits={() => setModalOpen(true)} className="mb-9" />

      {/* History header */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
        <h2 className="text-base font-semibold">Transaction history</h2>
        <div className="flex items-center gap-2">
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={cn(
                "h-7 px-3 rounded-full text-xs font-semibold transition-all duration-150 border",
                filter === value
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:border-foreground/30 hover:text-foreground",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {shown.length === 0 ? (
        <EmptyState
          icon="Wallet"
          title="No transactions yet"
          description="Your deposits, rentals and refunds will appear here."
        />
      ) : (
        <>
          <div>
            {shown.map((tx) => (
              <TransactionRow key={tx.id} tx={tx} />
            ))}
          </div>

          {pages > 1 && (
            <div className="flex justify-center gap-1.5 mt-6">
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={cn(
                    "size-9 rounded-lg font-semibold font-mono text-sm transition-colors",
                    page === i + 1
                      ? "bg-primary text-primary-foreground"
                      : "border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30",
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      <DepositModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        email={user.email}
        onDone={(amount) => addCredits(amount)}
      />
    </DashShell>
  );
}
