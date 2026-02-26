export enum Category {
  PRODUCE = 'Obst & Gemüse',
  DAIRY = 'Milchprodukte & Eier',
  MEAT = 'Fleisch & Fisch',
  GRAINS = 'Getreide & Brot',
  CANNED = 'Konserven',
  SPICES = 'Gewürze & Soßen',
  FROZEN = 'Tiefkühl',
  BEVERAGES = 'Getränke',
  SNACKS = 'Snacks',
  OTHER = 'Sonstiges',
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: string;
  category: Category;
  expiryDate?: string;
  addedAt: number;
  checked?: boolean; // Used for shopping list
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  timeInMinutes: number;
  difficulty: 'Einfach' | 'Mittel' | 'Schwer';
  calories?: number;
}

export interface AppData {
  inventory: InventoryItem[];
  shoppingList: InventoryItem[];
  weeklyPlan: Recipe[];
  exportedAt: number;
  version: number;
}

export type ViewState = 'pantry' | 'shopping-list' | 'recipes' | 'weekly-plan';