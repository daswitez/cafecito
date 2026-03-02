"use client";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
  Coins,
  TrendingUp,
  Clock,
} from "lucide-react";
import { toast } from "sonner";

const transactions = [
  {
    id: "1",
    type: "income",
    description: "Suscripción Premium - Carlos M.",
    amount: 35,
    date: "Hace 2 horas",
  },
  {
    id: "2",
    type: "income",
    description: "Regalo: Corona - Ana G.",
    amount: 100,
    date: "Hace 5 horas",
  },
  {
    id: "3",
    type: "expense",
    description: "Retiro a cuenta bancaria",
    amount: -500,
    date: "Ayer",
  },
  {
    id: "4",
    type: "income",
    description: "Desbloqueo de contenido",
    amount: 50,
    date: "Hace 2 días",
  },
  {
    id: "5",
    type: "income",
    description: "Suscripción VIP - Roberto P.",
    amount: 80,
    date: "Hace 3 días",
  },
];

export default function WalletPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Mi Billetera</h1>

        {/* Balance Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30">
            <div className="flex items-center gap-2 mb-4">
              <Wallet className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                Balance Total
              </span>
            </div>
            <p className="text-3xl font-bold">$1,250.00</p>
            <p className="text-sm text-green-500 mt-1">+12% este mes</p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-center gap-2 mb-4">
              <Coins className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">Tokens</span>
            </div>
            <p className="text-3xl font-bold">250</p>
            <p className="text-sm text-muted-foreground mt-1">
              Disponibles para usar
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                Ingresos del Mes
              </span>
            </div>
            <p className="text-3xl font-bold">$450.00</p>
            <p className="text-sm text-green-500 mt-1">+8% vs mes anterior</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mb-8">
          <Button
            className="bg-primary hover:bg-primary/90 gap-2"
            onClick={() => toast.info("Función de retiro próximamente")}
          >
            <ArrowUpRight className="w-4 h-4" />
            Retirar Fondos
          </Button>
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => toast.info("Función de recarga próximamente")}
          >
            <CreditCard className="w-4 h-4" />
            Comprar Tokens
          </Button>
        </div>

        {/* Transactions */}
        <Tabs defaultValue="all">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="all" className="gap-2">
              <Clock className="w-4 h-4" />
              Todas
            </TabsTrigger>
            <TabsTrigger value="income" className="gap-2">
              <ArrowDownLeft className="w-4 h-4" />
              Ingresos
            </TabsTrigger>
            <TabsTrigger value="expenses" className="gap-2">
              <ArrowUpRight className="w-4 h-4" />
              Retiros
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <div className="space-y-3">
              {transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="p-4 rounded-xl bg-card border border-border flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        tx.type === "income"
                          ? "bg-green-500/10"
                          : "bg-red-500/10"
                      }`}
                    >
                      {tx.type === "income" ? (
                        <ArrowDownLeft className="w-4 h-4 text-green-500" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{tx.description}</p>
                      <p className="text-xs text-muted-foreground">{tx.date}</p>
                    </div>
                  </div>
                  <span
                    className={`font-bold ${
                      tx.amount > 0 ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {tx.amount > 0 ? "+" : ""}${Math.abs(tx.amount)}
                  </span>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="income" className="mt-6">
            <div className="space-y-3">
              {transactions
                .filter((tx) => tx.type === "income")
                .map((tx) => (
                  <div
                    key={tx.id}
                    className="p-4 rounded-xl bg-card border border-border flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-green-500/10">
                        <ArrowDownLeft className="w-4 h-4 text-green-500" />
                      </div>
                      <div>
                        <p className="font-medium">{tx.description}</p>
                        <p className="text-xs text-muted-foreground">
                          {tx.date}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-green-500">
                      +${tx.amount}
                    </span>
                  </div>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="expenses" className="mt-6">
            <div className="space-y-3">
              {transactions
                .filter((tx) => tx.type === "expense")
                .map((tx) => (
                  <div
                    key={tx.id}
                    className="p-4 rounded-xl bg-card border border-border flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-red-500/10">
                        <ArrowUpRight className="w-4 h-4 text-red-500" />
                      </div>
                      <div>
                        <p className="font-medium">{tx.description}</p>
                        <p className="text-xs text-muted-foreground">
                          {tx.date}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-red-500">
                      -${Math.abs(tx.amount)}
                    </span>
                  </div>
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
