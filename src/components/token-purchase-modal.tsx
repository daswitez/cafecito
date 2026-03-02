"use client";

import { Coins, Zap, CreditCard } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useState } from "react";
import { toast } from "sonner";

interface TokenPackage {
  id: string;
  tokens: number;
  price: number;
  bonus?: number;
  popular?: boolean;
}

const packages: TokenPackage[] = [
  { id: "starter", tokens: 100, price: 10 },
  { id: "basic", tokens: 500, price: 45, bonus: 10 },
  { id: "pro", tokens: 1000, price: 85, bonus: 20, popular: true },
  { id: "premium", tokens: 5000, price: 400, bonus: 30 },
];

interface TokenPurchaseModalProps {
  open: boolean;
  onClose: () => void;
}

export function TokenPurchaseModal({ open, onClose }: TokenPurchaseModalProps) {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);

  const handlePurchase = () => {
    const pkg = packages.find((p) => p.id === selectedPackage);
    if (!pkg) return;

    toast.success(`¡Compraste ${pkg.tokens} tokens con éxito!`);
    onClose();
    setSelectedPackage(null);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Coins className="w-6 h-6 text-primary" />
            Comprar Tokens
          </DialogTitle>
          <DialogDescription>
            Los tokens te permiten desbloquear contenido exclusivo y enviar regalos
          </DialogDescription>
        </DialogHeader>

        <div className="grid sm:grid-cols-2 gap-4 my-4">
          {packages.map((pkg) => (
            <button
              key={pkg.id}
              onClick={() => setSelectedPackage(pkg.id)}
              className={`relative p-6 rounded-2xl border-2 transition-all text-left ${
                selectedPackage === pkg.id
                  ? "border-primary bg-primary/10 glow-purple"
                  : pkg.popular
                  ? "border-primary/50 bg-primary/5"
                  : "border-border bg-secondary hover:border-primary/50"
              }`}
            >
              {pkg.popular && (
                <Badge className="absolute -top-2 -right-2 bg-gradient-purple-pink border-0">
                  Popular
                </Badge>
              )}
              
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 rounded-xl bg-primary/20">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold">{pkg.tokens}</span>
                    <span className="text-sm text-muted-foreground">tokens</span>
                  </div>
                  {pkg.bonus && (
                    <span className="text-xs text-primary">
                      +{pkg.bonus}% bonus
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-baseline gap-1 mt-4">
                <span className="text-3xl font-bold">${pkg.price}</span>
                <span className="text-sm text-muted-foreground">BOB</span>
              </div>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 p-4 rounded-lg bg-secondary/50 border border-border">
          <CreditCard className="w-5 h-5 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Pago seguro con tarjeta de crédito/débito
          </span>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancelar
          </Button>
          <Button
            onClick={handlePurchase}
            disabled={!selectedPackage}
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            Comprar Ahora
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
