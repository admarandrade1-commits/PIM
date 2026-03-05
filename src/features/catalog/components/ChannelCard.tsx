import { cn } from "@/shared/utils/utils";
import { Check, Globe, ShoppingCart, FileSpreadsheet, Server } from "lucide-react";

interface ChannelCardProps {
  id: string;
  title: string;
  description: string;
  icon: "google" | "amazon" | "web" | "csv" | "server";
  isSelected: boolean;
  onClick: () => void;
}

export function ChannelCard({
  id,
  title,
  description,
  icon,
  isSelected,
  onClick,
}: ChannelCardProps) {
  const icons = {
    google: <ShoppingCart className="w-6 h-6" />,
    amazon: <Server className="w-6 h-6" />,
    web: <Globe className="w-6 h-6" />,
    csv: <FileSpreadsheet className="w-6 h-6" />,
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded-lg border-2 p-4 transition-all hover:bg-accent",
        isSelected
          ? "border-primary bg-primary/5 ring-1 ring-primary"
          : "border-muted bg-card hover:border-primary/50"
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg",
              isSelected
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            )}
          >
            {icons[icon]}
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
        {isSelected && (
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary">
            <Check className="h-3 w-3 text-primary-foreground" />
          </div>
        )}
      </div>
    </div>
  );
}
