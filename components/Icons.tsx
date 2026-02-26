import React from 'react';
import { 
  Carrot, 
  Egg, 
  Beef, 
  Wheat, 
  Container, 
  Snowflake, 
  Coffee, 
  Cookie, 
  HelpCircle,
  LucideIcon,
  Archive,
  Utensils
} from 'lucide-react';
import { Category } from '../types';

export const getCategoryIcon = (category: Category): LucideIcon => {
  switch (category) {
    case Category.PRODUCE: return Carrot;
    case Category.DAIRY: return Egg;
    case Category.MEAT: return Beef;
    case Category.GRAINS: return Wheat;
    case Category.CANNED: return Container;
    case Category.FROZEN: return Snowflake;
    case Category.BEVERAGES: return Coffee;
    case Category.SNACKS: return Cookie;
    case Category.SPICES: return Utensils;
    default: return HelpCircle;
  }
};

export const getCategoryColor = (category: Category): string => {
  switch (category) {
    case Category.PRODUCE: return 'bg-green-900/30 text-green-300 border-green-800';
    case Category.DAIRY: return 'bg-yellow-900/30 text-yellow-300 border-yellow-800';
    case Category.MEAT: return 'bg-red-900/30 text-red-300 border-red-800';
    case Category.GRAINS: return 'bg-amber-900/30 text-amber-300 border-amber-800';
    case Category.FROZEN: return 'bg-blue-900/30 text-blue-300 border-blue-800';
    case Category.BEVERAGES: return 'bg-purple-900/30 text-purple-300 border-purple-800';
    case Category.SNACKS: return 'bg-orange-900/30 text-orange-300 border-orange-800';
    default: return 'bg-slate-700/50 text-slate-300 border-slate-600';
  }
};