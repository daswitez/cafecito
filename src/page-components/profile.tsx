"use client";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  User,
  Settings,
  Bell,
  Shield,
  Camera,
  CheckCircle2,
  Save,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function ProfilePage() {
  const [name, setName] = useState("Juan Pérez");
  const [email, setEmail] = useState("juan@email.com");
  const [bio, setBio] = useState("Amante del arte y la tecnología 🎨");
  const [notifications, setNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Mi Perfil</h1>

        {/* Profile Header */}
        <div className="flex items-center gap-6 mb-8 p-6 rounded-2xl bg-card border border-border">
          <div className="relative">
            <img
              src="https://i.pravatar.cc/150?img=12"
              alt="Avatar"
              className="w-24 h-24 rounded-2xl object-cover"
            />
            <button className="absolute -bottom-2 -right-2 p-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold">{name}</h2>
              <Badge
                variant="secondary"
                className="bg-primary/10 text-primary border-primary/30"
              >
                Suscriptor
              </Badge>
            </div>
            <p className="text-muted-foreground">@juanperez</p>
            <p className="text-sm text-muted-foreground mt-1">{bio}</p>
          </div>
        </div>

        {/* Settings Tabs */}
        <Tabs defaultValue="general">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="general" className="gap-2">
              <User className="w-4 h-4" />
              General
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="w-4 h-4" />
              Notificaciones
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2">
              <Shield className="w-4 h-4" />
              Seguridad
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="mt-6">
            <div className="space-y-6 p-6 rounded-2xl bg-card border border-border">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre completo</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Correo electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Biografía</Label>
                <Input
                  id="bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>

              <Button
                className="bg-primary hover:bg-primary/90 gap-2"
                onClick={() => toast.success("¡Perfil actualizado!")}
              >
                <Save className="w-4 h-4" />
                Guardar Cambios
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="mt-6">
            <div className="space-y-6 p-6 rounded-2xl bg-card border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Notificaciones Push</p>
                  <p className="text-sm text-muted-foreground">
                    Recibir notificaciones en el navegador
                  </p>
                </div>
                <Switch
                  checked={notifications}
                  onCheckedChange={setNotifications}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Notificaciones por Email</p>
                  <p className="text-sm text-muted-foreground">
                    Recibir resumen semanal por email
                  </p>
                </div>
                <Switch
                  checked={emailNotifications}
                  onCheckedChange={setEmailNotifications}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Nuevos Contenidos</p>
                  <p className="text-sm text-muted-foreground">
                    Notificar cuando un creador publique
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Mensajes</p>
                  <p className="text-sm text-muted-foreground">
                    Notificar al recibir nuevos mensajes
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="security" className="mt-6">
            <div className="space-y-6 p-6 rounded-2xl bg-card border border-border">
              <div className="space-y-2">
                <Label htmlFor="current-password">Contraseña actual</Label>
                <Input
                  id="current-password"
                  type="password"
                  placeholder="••••••••"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-password">Nueva contraseña</Label>
                <Input
                  id="new-password"
                  type="password"
                  placeholder="••••••••"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirmar contraseña</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="••••••••"
                />
              </div>

              <Button
                className="bg-primary hover:bg-primary/90 gap-2"
                onClick={() => toast.success("¡Contraseña actualizada!")}
              >
                <Shield className="w-4 h-4" />
                Cambiar Contraseña
              </Button>

              <Separator />

              <div>
                <h3 className="font-medium text-red-500 mb-2">Zona de Peligro</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Una vez eliminada tu cuenta, no podrás recuperarla
                </p>
                <Button variant="destructive">Eliminar Cuenta</Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
