import { Lock } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface LockedContentCardProps {
  thumbnail: string;
  title: string;
  price: number;
  type: "image" | "video" | "post";
  onUnlock: () => void;
}

export function LockedContentCard({
  thumbnail,
  title,
  price,
  type,
  onUnlock,
}: LockedContentCardProps) {
  return (
    <div className="group relative rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all">
      {/* Thumbnail with blur */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover blur-lg scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60" />
        
        {/* Lock overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
          <div className="p-4 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/50 glow-purple">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <p className="text-center font-medium text-white drop-shadow-lg">
            Contenido Exclusivo
          </p>
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onUnlock();
            }}
            className="bg-primary hover:bg-primary/90 glow-purple"
          >
            Desbloquear · {price} tokens
          </Button>
        </div>

        {/* Type badge */}
        <div className="absolute top-3 right-3">
          <Badge className="bg-black/50 backdrop-blur-sm border border-white/20 capitalize">
            {type}
          </Badge>
        </div>
      </div>

      {/* Title */}
      <div className="p-3">
        <p className="text-sm truncate">{title}</p>
      </div>
    </div>
  );
}
