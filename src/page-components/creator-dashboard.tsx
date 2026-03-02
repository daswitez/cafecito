"use client";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  BarChart3,
  Users,
  DollarSign,
  TrendingUp,
  Upload,
  Eye,
  Heart,
  MessageCircle,
  Settings,
  Plus,
} from "lucide-react";

const stats = [
  { label: "Suscriptores", value: "1,234", change: "+12%", icon: Users },
  { label: "Ingresos (mes)", value: "$2,450", change: "+8%", icon: DollarSign },
  { label: "Vistas totales", value: "45.2K", change: "+25%", icon: Eye },
  { label: "Engagement", value: "18.5%", change: "+3%", icon: TrendingUp },
];

const recentPosts = [
  {
    title: "Tutorial de ilustración digital",
    views: 1234,
    likes: 89,
    comments: 23,
    date: "Hace 2 horas",
    type: "video",
  },
  {
    title: "Proceso creativo - Retrato digital",
    views: 890,
    likes: 56,
    comments: 12,
    date: "Hace 1 día",
    type: "image",
  },
  {
    title: "Tips para artistas principiantes",
    views: 2100,
    likes: 145,
    comments: 34,
    date: "Hace 3 días",
    type: "post",
  },
];

export default function CreatorDashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Dashboard del Creador</h1>
            <p className="text-muted-foreground mt-1">
              Gestiona tu contenido y analiza tu crecimiento
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Settings className="w-4 h-4" />
              Configuración
            </Button>
            <Button className="bg-primary hover:bg-primary/90 gap-2">
              <Plus className="w-4 h-4" />
              Nuevo Contenido
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-primary/20">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <Badge
                  variant="secondary"
                  className="text-green-500 bg-green-500/10"
                >
                  {stat.change}
                </Badge>
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Content Management */}
        <Tabs defaultValue="posts" className="mb-8">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="posts" className="gap-2">
              <Upload className="w-4 h-4" />
              Publicaciones
            </TabsTrigger>
            <TabsTrigger value="analytics" className="gap-2">
              <BarChart3 className="w-4 h-4" />
              Analíticas
            </TabsTrigger>
            <TabsTrigger value="subscribers" className="gap-2">
              <Users className="w-4 h-4" />
              Suscriptores
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="mt-6">
            <div className="space-y-4">
              {recentPosts.map((post, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Upload className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">{post.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {post.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {post.views}
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      {post.likes}
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      {post.comments}
                    </div>
                    <Badge variant="secondary" className="capitalize">
                      {post.type}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <div className="p-8 rounded-2xl bg-card border border-border text-center">
              <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Analíticas Detalladas</h3>
              <p className="text-muted-foreground">
                Las analíticas completas estarán disponibles próximamente
              </p>
            </div>
          </TabsContent>

          <TabsContent value="subscribers" className="mt-6">
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold mb-4">
                Distribución de Suscriptores
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Plan Básico</span>
                    <span className="text-muted-foreground">650 (53%)</span>
                  </div>
                  <Progress value={53} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Plan Premium</span>
                    <span className="text-muted-foreground">420 (34%)</span>
                  </div>
                  <Progress value={34} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Plan VIP</span>
                    <span className="text-muted-foreground">164 (13%)</span>
                  </div>
                  <Progress value={13} className="h-2" />
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
