import cookingJson from "./cooking.json";
import dittoMovesJson from "./ditto-moves.json";
import dreamIslandsJson from "./dream-islands.json";
import shopsJson from "./shops.json";

export interface CookingEntry {
  itemId: number;
  itemHash: string;
  itemName: string;
  utensilId: number;
  utensilHash: string;
  utensilName: string;
  taste: string;
  boostMove: string;
  boostLevel: string;
  restorePP: number;
  boostCount: number;
  surfMinutes: number;
  recipeCount: number;
}

export interface DreamIslandEntry {
  id: number;
  name: string;
  korean: string;
  specialPokemon: string[];
  habitatIds: number[];
  keyItems: { id: number; hash: string; name: string }[];
}

export interface DittoMoveEntry {
  anchor: string;
  name: string;
  korean?: string;
  japanese: string;
  english: string;
  tutor: string;
  region: number;
  category: string;
  habitatId: number | null;
  unlockCondition: string;
  unlockConditionKo?: string;
  usage: string;
  usageKo?: string;
  boostEffect: string;
  boostEffectKo?: string;
}

export interface ShopStockItem {
  itemId: number;
  itemHash: string;
  itemName: string;
  quantity: number;
  price: number;
  limit: number;
}

export interface ShopEntry {
  isRandom: boolean;
  shop: string;
  region: string;
  condition: string;
  items: ShopStockItem[];
}

export const CookingData: CookingEntry[] = cookingJson as CookingEntry[];
export const DreamIslandData: DreamIslandEntry[] = dreamIslandsJson as DreamIslandEntry[];
export const DittoMoveData: DittoMoveEntry[] = dittoMovesJson as DittoMoveEntry[];
export const ShopData: ShopEntry[] = shopsJson as ShopEntry[];
