"use client";

import { Navbar } from "@/components/navbar";
import { CreatorCard } from "@/components/creator-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Filter, TrendingUp, Sparkles, Clock } from "lucide-react";

const creators = [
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
  {
    id: "5",
    name: "Lucía Fernández",
    username: "luciafernandez",
    avatar: "https://i.pravatar.cc/150?img=9",
    banner: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
    followers: 12000,
    category: "Fitness",
    verified: true,
    subscribed: false,
  },
  {
    id: "6",
    name: "Roberto Paz",
    username: "robertopaz",
    avatar: "https://i.pravatar.cc/150?img=11",
    banner: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600",
    followers: 7800,
    category: "Cocina",
    verified: false,
    subscribed: true,
  },
];

const categories = [
  "Todos",
  "Modelaje",
  "Cosplay",
  "Arte Digital",
  "Música",
  "Tecnología",
  "Fotografía",
  "Fitness",
  "Cocina",
  "Gaming",
  "Educación",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar creadores..."
              className="pl-10 bg-card border-border"
            />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Filtros
          </Button>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide">
          {categories.map((cat) => (
            <Badge
              key={cat}
              variant={cat === "Todos" ? "default" : "secondary"}
              className={`cursor-pointer whitespace-nowrap px-4 py-2 ${
                cat === "Todos"
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-primary/20"
              }`}
            >
              {cat}
            </Badge>
          ))}
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="trending" className="mb-8">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="trending" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Tendencia
            </TabsTrigger>
            <TabsTrigger value="new" className="gap-2">
              <Sparkles className="w-4 h-4" />
              Nuevos
            </TabsTrigger>
            <TabsTrigger value="recent" className="gap-2">
              <Clock className="w-4 h-4" />
              Recientes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="trending" className="mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {creators.map((creator) => (
                <CreatorCard key={creator.id} {...creator} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="new" className="mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {creators.slice(3).map((creator) => (
                <CreatorCard key={creator.id} {...creator} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="recent" className="mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {creators.slice(0, 4).map((creator) => (
                <CreatorCard key={creator.id} {...creator} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
