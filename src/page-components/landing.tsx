"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreatorCard } from "@/components/creator-card";
import {
  Sparkles,
  TrendingUp,
  Users,
  Star,
  ArrowRight,
  Play,
  Shield,
  Zap,
} from "lucide-react";
import Link from "next/link";

const featuredCreators = [
  {
    id: "1",
    name: "María López",
    username: "marialopez",
    avatar: "https://i.pravatar.cc/150?img=1",
    banner: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600",
    followers: 15200,
    category: "Arte Digital",
    verified: true,
    subscribed: false,
  },
  {
    id: "2",
    name: "Carlos Mendoza",
    username: "carlosmendoza",
    avatar: "https://i.pravatar.cc/150?img=3",
    banner: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600",
    followers: 8900,
    category: "Música",
    verified: true,
    subscribed: true,
  },
  {
    id: "3",
    name: "Ana Gutiérrez",
    username: "anagutierrez",
    avatar: "https://i.pravatar.cc/150?img=5",
    banner: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
    followers: 23400,
    category: "Tecnología",
    verified: true,
    subscribed: false,
  },
  {
    id: "4",
    name: "Diego Vargas",
    username: "diegovargas",
    avatar: "https://i.pravatar.cc/150?img=8",
    banner: "https://images.unsplash.com/photo-1526280760714-f9e8b26f318f?w=600",
    followers: 5600,
    category: "Fotografía",
    verified: false,
    subscribed: false,
  },
];

const stats = [
  { label: "Creadores Activos", value: "2,500+", icon: Users },
  { label: "Suscriptores", value: "150K+", icon: TrendingUp },
  { label: "Contenido Exclusivo", value: "50K+", icon: Star },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-primary/20 text-primary border-primary/30 px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2" />
              La plataforma #1 para creadores en Bolivia
            </Badge>

            <h1 className="text-5xl sm:text-7xl font-bold mb-6 leading-tight">
              Apoya a tus{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                creadores favoritos
              </span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Suscribite, desbloqueá contenido exclusivo y conectá directamente
              con los creadores que más te inspiran.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-lg px-8 py-6 glow-purple"
                >
                  Comenzar Ahora
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/home">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 border-primary/50 hover:bg-primary/10"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Explorar Creadores
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <p className="text-3xl font-bold mb-1">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Creators */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Creadores Destacados</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Descubrí a los creadores más populares de la plataforma
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCreators.map((creator) => (
            <CreatorCard key={creator.id} {...creator} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/home">
            <Button variant="outline" size="lg" className="border-primary/50">
              Ver todos los creadores
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">¿Por qué elegirnos?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all">
              <div className="p-4 rounded-xl bg-primary/20 w-fit mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Pagos Seguros</h3>
              <p className="text-muted-foreground">
                Transacciones protegidas con la más alta seguridad
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all">
              <div className="p-4 rounded-xl bg-accent/20 w-fit mb-4">
                <Zap className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Contenido Exclusivo</h3>
              <p className="text-muted-foreground">
                Accedé a contenido que no encontrarás en ningún otro lugar
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all">
              <div className="p-4 rounded-xl bg-primary/20 w-fit mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Comunidad Activa</h3>
              <p className="text-muted-foreground">
                Conectá con otros fans y con tus creadores favoritos
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                <span className="text-white font-bold">C</span>
              </div>
              <span className="font-bold">CreadorBolivia</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 CreadorBolivia. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
