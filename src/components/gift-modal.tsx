"use client";

import { Gift, Heart, Star, Zap, Crown, Diamond } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { useState } from "react";
import { toast } from "sonner";

interface GiftOption {
  id: string;
  name: string;
  icon: React.ReactNode;
  cost: number;
  color: string;
}

const gifts: GiftOption[] = [
  {
    id: "heart",
    name: "Corazón",
    icon: <Heart className="w-8 h-8" />,
    cost: 10,
    color: "text-pink-500",
  },
  {
    id: "star",
    name: "Estrella",
    icon: <Star className="w-8 h-8" />,
    cost: 25,
    color: "text-yellow-500",
  },
  {
    id: "zap",
    name: "Rayo",
    icon: <Zap className="w-8 h-8" />,
    cost: 50,
    color: "text-blue-500",
  },
  {
    id: "crown",
    name: "Corona",
    icon: <Crown className="w-8 h-8" />,
    cost: 100,
    color: "text-amber-500",
  },
  {
    id: "diamond",
    name: "Diamante",
    icon: <Diamond className="w-8 h-8" />,
    cost: 500,
    color: "text-cyan-400",
  },
];

interface GiftModalProps {
  open: boolean;
  onClose: () => void;
  recipientName: string;
  userTokens: number;
}

export function GiftModal({
  open,
  onClose,
  recipientName,
  userTokens,
}: GiftModalProps) {
  const [selectedGift, setSelectedGift] = useState<string | null>(null);

  const handleSend = () => {
    const gift = gifts.find((g) => g.id === selectedGift);
    if (!gift) return;

    if (userTokens < gift.cost) {
      toast.error("No tenés suficientes tokens");
      return;
    }

    toast.success(`¡Enviaste ${gift.name} a ${recipientName}!`);
    onClose();
    setSelectedGift(null);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle>Enviar Regalo</DialogTitle>
          <DialogDescription>
            Mostrá tu apoyo a {recipientName} con un regalo especial
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-3 my-4">
          {gifts.map((gift) => (
            <button
              key={gift.id}
              onClick={() => setSelectedGift(gift.id)}
              className={`p-6 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                selectedGift === gift.id
                  ? "border-primary bg-primary/10 glow-purple"
                  : "border-border bg-secondary hover:border-primary/50"
              }`}
            >
              <div className={gift.color}>{gift.icon}</div>
              <span className="font-medium">{gift.name}</span>
              <span className="text-sm text-muted-foreground">
                {gift.cost} tokens
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg bg-secondary">
          <span className="text-sm text-muted-foreground">Tus tokens:</span>
          <span className="font-bold">{userTokens} tokens</span>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancelar
          </Button>
          <Button
            onClick={handleSend}
            disabled={!selectedGift}
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            Enviar Regalo
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
