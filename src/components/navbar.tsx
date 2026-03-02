"use client";

import { Search, Coins, Bell, User, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { TokenPurchaseModal } from "./token-purchase-modal";

interface NavbarProps {
  userTokens?: number;
  notifications?: number;
  onMenuClick?: () => void;
}

export function Navbar({ userTokens = 250, notifications = 3, onMenuClick }: NavbarProps) {
  const router = useRouter();
  const [showTokenModal, setShowTokenModal] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo */}
            <div className="flex items-center gap-4">
              {onMenuClick && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  onClick={onMenuClick}
                >
                  <Menu className="w-5 h-5" />
                </Button>
              )}
              <button
                onClick={() => router.push("/")}
                className="flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-purple-pink flex items-center justify-center glow-purple">
                  <span className="text-white font-bold">C</span>
                </div>
                <span className="font-bold text-lg hidden sm:block">CreadorBolivia</span>
              </button>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-md hidden md:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar creadores..."
                  className="pl-10 bg-secondary border-border"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Tokens */}
              <Button
                variant="outline"
                size="sm"
                className="gap-2 border-primary/50 bg-primary/10 hover:bg-primary/20"
                onClick={() => setShowTokenModal(true)}
              >
                <Coins className="w-4 h-4 text-primary" />
                <span className="hidden sm:inline">{userTokens}</span>
              </Button>

              {/* Notifications */}
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                {notifications > 0 && (
                  <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-accent text-[10px]">
                    {notifications}
                  </Badge>
                )}
              </Button>

              {/* Profile */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => router.push("/profile")}
              >
                <User className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <TokenPurchaseModal
        open={showTokenModal}
        onClose={() => setShowTokenModal(false)}
      />
    </>
  );
}
