"use client";

import { Navbar } from "@/components/navbar";
import { SubscriptionPlanCard } from "@/components/subscription-plan-card";
import { LockedContentCard } from "@/components/locked-content-card";
import { GiftModal } from "@/components/gift-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CheckCircle2,
  Users,
  Heart,
  Image as ImageIcon,
  Video,
  FileText,
  Gift,
  MessageCircle,
  Share2,
} from "lucide-react";
import { useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";

const plans = [
  {
    name: "Básico",
    price: 15,
    period: "month" as const,
    benefits: [
      "Acceso a publicaciones exclusivas",
      "Participar en encuestas",
      "Badge de suscriptor",
    ],
    popular: false,
    subscribed: false,
  },
  {
    name: "Premium",
    price: 35,
    period: "month" as const,
    benefits: [
      "Todo del plan Básico",
      "Contenido multimedia exclusivo",
      "Chat privado con el creador",
      "Acceso anticipado",
    ],
    popular: true,
    subscribed: false,
  },
  {
    name: "VIP",
    price: 80,
    period: "month" as const,
    benefits: [
      "Todo del plan Premium",
      "Video llamada mensual",
      "Contenido personalizado",
      "Menciones en streams",
      "Descuentos en merchandise",
    ],
    popular: false,
    subscribed: false,
  },
];

const lockedContent = [
  {
    thumbnail:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400",
    title: "Proceso creativo - Ilustración digital",
    price: 50,
    type: "video" as const,
  },
  {
    thumbnail:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400",
    title: "Colección exclusiva de arte",
    price: 30,
    type: "image" as const,
  },
  {
    thumbnail:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400",
    title: "Tutorial avanzado de técnicas",
    price: 40,
    type: "post" as const,
  },
  {
    thumbnail:
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400",
    title: "Behind the scenes - Sesión fotográfica",
    price: 25,
    type: "video" as const,
  },
];

export default function CreatorProfilePage() {
  const params = useParams();
  const [showGiftModal, setShowGiftModal] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Banner */}
      <div className="relative h-64 sm:h-80">
        <img
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200"
          alt="Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      {/* Profile Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-end">
          <img
            src="https://i.pravatar.cc/150?img=1"
            alt="Avatar"
            className="w-32 h-32 rounded-2xl border-4 border-background object-cover"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-3xl font-bold">María López</h1>
              <CheckCircle2 className="w-6 h-6 text-primary" />
            </div>
            <p className="text-muted-foreground">@marialopez</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => setShowGiftModal(true)}
            >
              <Gift className="w-4 h-4" />
              Regalar
            </Button>
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => toast.success("¡Enlace copiado!")}
            >
              <Share2 className="w-4 h-4" />
            </Button>
            <Button className="bg-primary hover:bg-primary/90 gap-2">
              <Heart className="w-4 h-4" />
              Seguir
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-6 mt-6 text-sm">
          <div>
            <span className="font-bold text-lg">15.2K</span>{" "}
            <span className="text-muted-foreground">Seguidores</span>
          </div>
          <div>
            <span className="font-bold text-lg">342</span>{" "}
            <span className="text-muted-foreground">Publicaciones</span>
          </div>
          <div>
            <span className="font-bold text-lg">1.2K</span>{" "}
            <span className="text-muted-foreground">Suscriptores</span>
          </div>
        </div>

        <p className="mt-4 text-muted-foreground max-w-2xl">
          Artista digital y creadora de contenido. Comparto mi proceso creativo,
          tutoriales y contenido exclusivo para mis suscriptores. 🎨✨
        </p>

        {/* Tags */}
        <div className="flex gap-2 mt-4">
          <Badge variant="secondary">Arte Digital</Badge>
          <Badge variant="secondary">Ilustración</Badge>
          <Badge variant="secondary">Diseño</Badge>
        </div>

        {/* Content */}
        <Tabs defaultValue="content" className="mt-8">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="content" className="gap-2">
              <ImageIcon className="w-4 h-4" />
              Contenido
            </TabsTrigger>
            <TabsTrigger value="plans" className="gap-2">
              <Users className="w-4 h-4" />
              Planes
            </TabsTrigger>
            <TabsTrigger value="about" className="gap-2">
              <FileText className="w-4 h-4" />
              Acerca de
            </TabsTrigger>
          </TabsList>

          <TabsContent value="content" className="mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {lockedContent.map((content, i) => (
                <LockedContentCard
                  key={i}
                  {...content}
                  onUnlock={() => toast.info("Necesitás tokens para desbloquear")}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="plans" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
              {plans.map((plan) => (
                <SubscriptionPlanCard
                  key={plan.name}
                  {...plan}
                  onSubscribe={() =>
                    toast.success(`¡Te suscribiste al plan ${plan.name}!`)
                  }
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="about" className="mt-6">
            <div className="max-w-2xl p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-xl font-bold mb-4">Acerca de María López</h3>
              <p className="text-muted-foreground leading-relaxed">
                Soy María López, artista digital boliviana con más de 5 años de
                experiencia. Me apasiona crear ilustraciones digitales y
                compartir mi proceso creativo con la comunidad. En mi página
                encontrarás tutoriales, behind the scenes y contenido exclusivo.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <GiftModal
        open={showGiftModal}
        onClose={() => setShowGiftModal(false)}
        recipientName="María López"
        userTokens={250}
      />
    </div>
  );
}
