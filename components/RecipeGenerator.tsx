import React from 'react';
import { InventoryItem, Recipe } from '../types';
import { UtensilsCrossed } from 'lucide-react';

interface Props {
  inventory: InventoryItem[];
  savedRecipeIds: string[];
  onToggleSave: (recipe: Recipe) => void;
}

const RecipeGenerator: React.FC<Props> = ({ inventory }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-slate-800 rounded-2xl shadow-sm border border-slate-700">
      <div className="bg-slate-700/50 p-4 rounded-full mb-4">
        <UtensilsCrossed className="w-8 h-8 text-slate-400" />
      </div>
      <h3 className="text-xl font-medium text-slate-200 mb-2">Rezept-Generator</h3>
      <p className="text-slate-400 max-w-sm">
        {inventory.length === 0
          ? 'Fülle zuerst deine Vorratskammer auf.'
          : `${inventory.length} Zutaten in der Vorratskammer.`}
      </p>
    </div>
  );
};

export default RecipeGenerator;