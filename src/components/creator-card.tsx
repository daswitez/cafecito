"use client";

import { Heart, Users, CheckCircle2 } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

interface CreatorCardProps {
  id: string;
  name: string;
  username: string;
  avatar: string;
  banner: string;
  followers: number;
  category: string;
  verified?: boolean;
  subscribed?: boolean;
}

export function CreatorCard({
  id,
  name,
  username,
  avatar,
  banner,
  followers,
  category,
  verified = false,
  subscribed = false,
}: CreatorCardProps) {
  const router = useRouter();

  return (
    <div
      className="group relative rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer"
      onClick={() => router.push(`/creator/${id}`)}
    >
      {/* Banner */}
      <div className="relative h-32 overflow-hidden">
        <img
          src={banner}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card/90" />
      </div>

      {/* Content */}
      <div className="p-4 pt-0 -mt-12 relative z-10">
        {/* Avatar */}
        <div className="relative inline-block">
          <img
            src={avatar}
            alt={name}
            className="w-20 h-20 rounded-2xl border-4 border-card object-cover"
          />
          {verified && (
            <CheckCircle2 className="absolute -bottom-1 -right-1 w-6 h-6 text-primary bg-card rounded-full" />
          )}
        </div>

        <div className="mt-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="truncate">{name}</h3>
              <p className="text-sm text-muted-foreground">@{username}</p>
            </div>
            {subscribed && (
              <Badge variant="default" className="bg-primary/20 text-primary border-primary/30">
                Premium
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{followers.toLocaleString()}</span>
            </div>
            <Badge variant="secondary" className="text-xs">
              {category}
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
