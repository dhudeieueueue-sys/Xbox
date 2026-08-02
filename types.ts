export interface Game {
  id: string;
  title: string;
  coverUrl: string;
  backdropUrl: string;
  genre: string;
  sizeGB: number;
  rating: string;
  developer: string;
  releaseYear: number;
  description: string;
  installed: boolean;
  type?: "game" | "app";
  gameplayMockup: {
    tagline: string;
    features: string[];
    mainColor: string;
  };
}

export type AppCardSize = "compact" | "normal" | "large" | "wide";
export type AppSizesMap = Record<string, AppCardSize>;

export type ActiveScreen =
  | "boot"
  | "dashboard"
  | "game_launch"
  | "game_play"
  | "library"
  | "store"
  | "settings"
  | "controller_test"
  | "game_pass"
  | "profile_editor"
  | "search_keyboard"
  | "browser";

export interface Profile {
  gamertag: string;
  gamerscore: number;
  tier: "ULTIMATE" | "GOLD" | "FREE";
  avatarUrl: string;
  level: number;
}

export interface SystemSettings {
  soundEnabled: boolean;
  theme: "dark" | "light";
  backgroundUrl: string;
  accentColor: string; // Tailwind hex or class prefix
  resolution: string;
  storageLimitGB: number;
}
