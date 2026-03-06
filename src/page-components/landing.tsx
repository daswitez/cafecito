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
  Lock,
  MessageCircle,
  Video,
  Camera,
  Smartphone,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

const featuredCreators = [
  {
    id: "1",
    name: "Valentina Rojas",
    username: "valentinarojas",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    banner: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600",
    followers: 45200,
    category: "Modelaje",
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
    name: "Sofia Laurent",
    username: "sofialaurent",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150",
    banner: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=600",
    followers: 88600,
    category: "Cosplay",
    verified: false,
    subscribed: false,
  },
];

const liveCreators = [
  { id: 1, name: "Valentina", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150", online: true },
  { id: 2, name: "Carlos", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150", online: true },
  { id: 3, name: "Sofia", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150", online: true },
  { id: 4, name: "Ana", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150", online: true },
  { id: 5, name: "Lucas", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150", online: true },
  { id: 6, name: "Mia", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150", online: true },
  { id: 7, name: "Diego", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150", online: true },
];

const recentContentPreviews = [
  { id: 1, creator: "Valentina Rojas", type: "video", price: 50, likes: 342, bg: "from-purple-900/80 to-pink-900/80" },
  { id: 2, creator: "Sofia Laurent", type: "image", price: 25, likes: 890, bg: "from-blue-900/80 to-purple-900/80" },
  { id: 3, creator: "Carlos Mendoza", type: "audio", price: 15, likes: 124, bg: "from-emerald-900/80 to-teal-900/80" },
  { id: 4, creator: "Ana Gutiérrez", type: "video", price: 100, likes: 5000, bg: "from-rose-900/80 to-orange-900/80" },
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
            <Button variant="outline" size="lg" className="border-primary/50 text-base">
              Explorar todos los perfiles
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Online Creators (Stories style) */}
      <section className="py-12 bg-secondary/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <h3 className="text-xl font-bold">En Línea Ahora</h3>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
            {liveCreators.map((creator) => (
              <div key={creator.id} className="flex flex-col items-center gap-2 shrink-0 snap-start cursor-pointer hover:opacity-80 transition-opacity">
                <div className="relative p-1 rounded-full bg-gradient-to-tr from-primary to-accent">
                  <img 
                    src={creator.avatar} 
                    alt={creator.name} 
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-background object-cover"
                  />
                  <div className="absolute bottom-1 right-1 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-green-500 border-2 border-background" />
                </div>
                <span className="text-xs sm:text-sm font-medium">{creator.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locked Content Previews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Contenido Exclusivo</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Desbloquea fotos, videos y chats privados que no verás en ninguna otra red social.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recentContentPreviews.map((preview) => (
            <div key={preview.id} className={`relative h-72 rounded-2xl overflow-hidden group cursor-pointer bg-gradient-to-br ${preview.bg}`}>
              {/* Blurred background simulation */}
              <div className="absolute inset-0 backdrop-blur-xl bg-black/40 border border-white/10 group-hover:bg-black/20 transition-all duration-300" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center mb-4 border border-white/20">
                  <Lock className="w-8 h-8 text-white/80" />
                </div>
                <h4 className="font-bold text-lg mb-1">{preview.creator}</h4>
                <p className="text-sm text-white/70 mb-4 flex items-center gap-1">
                  {preview.type === 'video' ? <Video className="w-4 h-4" /> : preview.type === 'image' ? <Camera className="w-4 h-4" /> : <MessageCircle className="w-4 h-4" />}
                  Contenido Oculto
                </p>
                <div className="flex items-center gap-1 bg-primary/20 text-primary border border-primary/30 px-3 py-1.5 rounded-full font-bold">
                  <Zap className="w-4 h-4" />
                  {preview.price}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <Link href="/register">
            <Button size="lg" className="bg-white text-black hover:bg-gray-200 text-base rounded-full px-8 py-6 font-bold shadow-xl shadow-white/10">
              Crear Cuenta Gratis y Ver Más
            </Button>
          </Link>
        </div>
      </section>

      {/* Join as Creator CTA */}
      <section className="border-t border-border bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="flex-1 text-center lg:text-left">
              <Badge className="mb-4 bg-accent/20 text-accent border-accent/30 px-4 py-1.5">
                Gana Dinero Hoy
              </Badge>
              <h2 className="text-4xl sm:text-5xl font-black mb-6 leading-tight">
                Monetiza tu <br className="hidden lg:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  influencia
                </span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
                Quédate con el 80% de tus ingresos. Recibe pagos directos a tu cuenta bancaria boliviana mediante código QR. Crea suscripciones, vende contenido pago por ver, y recibe propinas en tus directos.
              </p>
              <ul className="space-y-4 mb-8 text-left max-w-md mx-auto lg:mx-0">
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-green-500/20 text-green-500"><CheckCircle2 className="w-5 h-5" /></div>
                  <span className="font-medium">Retiros a cuentas BCP, BNB, Banco Unión</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-green-500/20 text-green-500"><CheckCircle2 className="w-5 h-5" /></div>
                  <span className="font-medium">Soporte técnico 24/7 en español</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-green-500/20 text-green-500"><CheckCircle2 className="w-5 h-5" /></div>
                  <span className="font-medium">Privacidad y bloqueo por IP/País</span>
                </li>
              </ul>
              <Link href="/register?role=creator">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-purple-pink hover:opacity-90 text-lg px-8 py-6 glow-purple rounded-xl font-bold">
                  Conviértete en Creador
                </Button>
              </Link>
            </div>
            
            {/* Visual Phone Mockup */}
            <div className="flex-1 w-full max-w-md relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-accent/30 blur-3xl -z-10 rounded-full" />
              <div className="bg-card border-border/50 border rounded-[2.5rem] p-4 shadow-2xl relative overflow-hidden">
                <div className="bg-background rounded-[2rem] h-[600px] overflow-hidden border border-border/30 relative flex flex-col">
                  {/* Mock Navbar */}
                  <div className="h-16 border-b border-border/50 flex items-center justify-between px-6 shrink-0 bg-card/80 backdrop-blur">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Smartphone className="w-4 h-4 text-primary" />
                    </div>
                    <div className="font-bold">Mi Dashboard</div>
                    <div className="w-8" />
                  </div>
                  {/* Mock Content */}
                  <div className="flex-1 p-6 flex flex-col gap-6">
                    <div className="p-6 rounded-2xl bg-gradient-purple-pink text-white">
                      <div className="text-sm font-medium mb-1 opacity-80">Saldo Disponible</div>
                      <div className="text-4xl font-black mb-4">$2,450.00</div>
                      <div className="text-xs bg-white/20 inline-block px-3 py-1 rounded-full">
                        +15% esta semana
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-sm font-bold mb-4">Últimas Interacciones</div>
                      <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-secondary shrink-0 overflow-hidden">
                              <img src={`https://i.pravatar.cc/150?img=${i+10}`} alt="avatar" className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                              <div className="h-4 bg-secondary rounded w-3/4 mb-1"></div>
                              <div className="h-3 bg-secondary rounded w-1/2"></div>
                            </div>
                            <div className="h-6 w-12 bg-primary/20 rounded-full"></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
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
