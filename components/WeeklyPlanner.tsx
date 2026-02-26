import React from 'react';
import { Recipe } from '../types';
import RecipeCard from './RecipeCard';
import { CalendarDays, BookHeart } from 'lucide-react';

interface Props {
  recipes: Recipe[];
  onToggleSave: (recipe: Recipe) => void;
}

const WeeklyPlanner: React.FC<Props> = ({ recipes, onToggleSave }) => {
  if (recipes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center bg-slate-800 rounded-2xl shadow-sm border border-slate-700 mt-4">
        <div className="bg-slate-700 p-4 rounded-full mb-4">
          <BookHeart className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-xl font-medium text-slate-200 mb-2">Dein Wochenplan ist leer</h3>
        <p className="text-slate-400 max-w-sm">
          Speichere Rezepte aus dem KI-Koch als Favoriten, um sie hier für deine Wochenplanung zu sammeln.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24">
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-xl p-6 mb-6">
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-3">
            <CalendarDays className="w-6 h-6 text-emerald-400" />
            Deine geplanten Gerichte
        </h2>
        <p className="text-slate-400 text-sm mt-1">
            {recipes.length} {recipes.length === 1 ? 'Rezept' : 'Rezepte'} gespeichert
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-500">
        {recipes.map((recipe) => (
          <RecipeCard 
            key={recipe.id} 
            recipe={recipe} 
            isSaved={true}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>
    </div>
  );
};

export default WeeklyPlanner;