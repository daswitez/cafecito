import { Check, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface SubscriptionPlanCardProps {
  name: string;
  price: number;
  period: "month" | "year";
  benefits: string[];
  popular?: boolean;
  subscribed?: boolean;
  onSubscribe: () => void;
}

export function SubscriptionPlanCard({
  name,
  price,
  period,
  benefits,
  popular = false,
  subscribed = false,
  onSubscribe,
}: SubscriptionPlanCardProps) {
  return (
    <div
      className={`relative rounded-2xl p-6 border-2 transition-all ${
        popular
          ? "border-primary bg-primary/5 glow-purple"
          : "border-border bg-card hover:border-primary/50"
      }`}
    >
      {/* Popular badge */}
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge className="bg-gradient-purple-pink border-0 glow-pink px-4 py-1">
            <Sparkles className="w-3 h-3 mr-1" />
            Más Popular
          </Badge>
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-6">
        <h3 className="mb-2">{name}</h3>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-4xl font-bold text-primary">${price}</span>
          <span className="text-muted-foreground">
            /{period === "month" ? "mes" : "año"}
          </span>
        </div>
      </div>

      {/* Benefits */}
      <ul className="space-y-3 mb-6">
        {benefits.map((benefit, index) => (
          <li key={index} className="flex items-start gap-2">
            <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <span className="text-sm">{benefit}</span>
          </li>
        ))}
      </ul>

      {/* Action button */}
      <Button
        onClick={onSubscribe}
        disabled={subscribed}
        className={`w-full ${
          popular
            ? "bg-gradient-purple-pink hover:opacity-90 glow-purple"
            : "bg-primary hover:bg-primary/90"
        }`}
      >
        {subscribed ? "Ya estás suscrito" : "Suscribirse Ahora"}
      </Button>
    </div>
  );
}
