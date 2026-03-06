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
      className={`relative rounded-3xl p-8 border-2 transition-all duration-300 hover:-translate-y-1 ${
        popular
          ? "border-primary bg-gradient-to-b from-primary/10 to-transparent glow-purple shadow-xl shadow-primary/20"
          : "border-border bg-card/50 backdrop-blur-sm hover:border-primary/50 shadow-lg"
      }`}
    >
      {/* Popular badge */}
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <Badge className="bg-gradient-purple-pink border-0 glow-pink px-6 py-1.5 text-sm uppercase tracking-wider font-bold">
            <Sparkles className="w-4 h-4 mr-2" />
            Más Popular
          </Badge>
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-8 mt-2">
        <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70 mb-4">
          {name}
        </h3>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-5xl font-black text-primary">${price}</span>
          <span className="text-muted-foreground font-medium">
            /{period === "month" ? "mes" : "año"}
          </span>
        </div>
      </div>

      {/* Benefits */}
      <div className="space-y-4 mb-8">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className={`p-1 rounded-full shrink-0 ${popular ? 'bg-primary/20 text-primary' : 'bg-secondary text-muted-foreground'}`}>
              <Check className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium leading-relaxed">{benefit}</span>
          </div>
        ))}
      </div>

      {/* Action button */}
      <Button
        onClick={onSubscribe}
        disabled={subscribed}
        size="lg"
        className={`w-full text-lg py-6 font-bold rounded-xl transition-all ${
          popular
            ? "bg-gradient-purple-pink hover:opacity-90 glow-purple text-white border-0"
            : "bg-secondary text-foreground hover:bg-primary/20 hover:text-primary border border-border"
        }`}
      >
        {subscribed ? "Ya estás suscrito" : "Suscribirse Ahora"}
      </Button>
    </div>
  );
}
