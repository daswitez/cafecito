"use client";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Users,
  DollarSign,
  BarChart3,
  Shield,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Eye,
  TrendingUp,
  FileText,
} from "lucide-react";

const platformStats = [
  { label: "Usuarios Totales", value: "12,450", icon: Users, change: "+5%" },
  { label: "Creadores Activos", value: "2,340", icon: CheckCircle2, change: "+12%" },
  { label: "Ingresos Plataforma", value: "$45,200", icon: DollarSign, change: "+18%" },
  { label: "Reportes Pendientes", value: "23", icon: AlertTriangle, change: "-8%" },
];

const recentReports = [
  {
    id: "1",
    user: "usuario123",
    reason: "Contenido inapropiado",
    status: "pending",
    date: "Hace 2 horas",
  },
  {
    id: "2",
    user: "creador456",
    reason: "Spam en mensajes",
    status: "resolved",
    date: "Hace 5 horas",
  },
  {
    id: "3",
    user: "usuario789",
    reason: "Cuenta falsa",
    status: "pending",
    date: "Ayer",
  },
];

const topCreators = [
  { name: "María López", subscribers: 1234, revenue: 2450, verified: true },
  { name: "Carlos Mendoza", subscribers: 890, revenue: 1800, verified: true },
  { name: "Ana Gutiérrez", subscribers: 2340, revenue: 3200, verified: true },
];

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Panel de Administración</h1>
            <p className="text-muted-foreground mt-1">
              Gestiona la plataforma y modera el contenido
            </p>
          </div>
          <Badge
            variant="secondary"
            className="bg-primary/10 text-primary border-primary/30"
          >
            <Shield className="w-4 h-4 mr-1" />
            Admin
          </Badge>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {platformStats.map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded-2xl bg-card border border-border"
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

        {/* Tabs */}
        <Tabs defaultValue="reports">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="reports" className="gap-2">
              <AlertTriangle className="w-4 h-4" />
              Reportes
            </TabsTrigger>
            <TabsTrigger value="creators" className="gap-2">
              <Users className="w-4 h-4" />
              Creadores
            </TabsTrigger>
            <TabsTrigger value="analytics" className="gap-2">
              <BarChart3 className="w-4 h-4" />
              Analíticas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="reports" className="mt-6">
            <div className="space-y-3">
              {recentReports.map((report) => (
                <div
                  key={report.id}
                  className="p-4 rounded-xl bg-card border border-border flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-2 rounded-lg ${
                        report.status === "pending"
                          ? "bg-yellow-500/10"
                          : "bg-green-500/10"
                      }`}
                    >
                      {report.status === "pending" ? (
                        <AlertTriangle className="w-4 h-4 text-yellow-500" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">@{report.user}</p>
                      <p className="text-sm text-muted-foreground">
                        {report.reason}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">
                      {report.date}
                    </span>
                    {report.status === "pending" && (
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="gap-1">
                          <Eye className="w-3 h-3" />
                          Revisar
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          className="gap-1"
                        >
                          <XCircle className="w-3 h-3" />
                          Bloquear
                        </Button>
                      </div>
                    )}
                    {report.status === "resolved" && (
                      <Badge
                        variant="secondary"
                        className="text-green-500 bg-green-500/10"
                      >
                        Resuelto
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="creators" className="mt-6">
            <div className="space-y-3">
              {topCreators.map((creator, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-card border border-border flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                      {i + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{creator.name}</span>
                        {creator.verified && (
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {creator.subscribers} suscriptores
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">${creator.revenue}</p>
                    <p className="text-xs text-muted-foreground">
                      Ingresos del mes
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-card border border-border">
                <h3 className="font-bold mb-4">Crecimiento de Usuarios</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Nuevos usuarios (mes)</span>
                      <span className="text-muted-foreground">1,240</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Nuevos creadores (mes)</span>
                      <span className="text-muted-foreground">180</span>
                    </div>
                    <Progress value={45} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Tasa de retención</span>
                      <span className="text-muted-foreground">85%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border">
                <h3 className="font-bold mb-4">Métricas de Contenido</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Publicaciones (mes)</span>
                      <span className="text-muted-foreground">3,450</span>
                    </div>
                    <Progress value={60} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Contenido premium</span>
                      <span className="text-muted-foreground">1,230</span>
                    </div>
                    <Progress value={40} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Engagement promedio</span>
                      <span className="text-muted-foreground">22%</span>
                    </div>
                    <Progress value={22} className="h-2" />
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
