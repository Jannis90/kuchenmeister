import React from 'react';
import { Recipe } from '../types';
import { Clock, ChefHat, Flame, ChevronDown, ChevronUp, Heart } from 'lucide-react';

interface Props {
  recipe: Recipe;
  isSaved?: boolean;
  onToggleSave?: (recipe: Recipe) => void;
}

const RecipeCard: React.FC<Props> = ({ recipe, isSaved = false, onToggleSave }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleSave) {
      onToggleSave(recipe);
    }
  };

  return (
    <div className="bg-slate-800 rounded-2xl shadow-lg shadow-black/10 border border-slate-700 overflow-hidden transition-all duration-300 hover:border-slate-600 hover:shadow-xl relative group">
      {/* Save Button */}
      {onToggleSave && (
        <button
          onClick={handleSaveClick}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/50 backdrop-blur-sm border border-slate-700 hover:bg-slate-700 transition-all"
          title={isSaved ? "Aus Wochenplan entfernen" : "Zum Wochenplan hinzufügen"}
        >
          <Heart 
            className={`w-5 h-5 transition-colors ${isSaved ? 'fill-red-500 text-red-500' : 'text-slate-400 hover:text-red-400'}`} 
          />
        </button>
      )}

      <div 
        className="p-5 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex justify-between items-start mb-3 pr-10">
          <h3 className="text-lg font-bold text-slate-100 leading-tight">{recipe.title}</h3>
        </div>
        
        <div className="mb-4 flex flex-wrap gap-2">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
              recipe.difficulty === 'Einfach' ? 'bg-green-900/30 text-green-300 border-green-800' :
              recipe.difficulty === 'Mittel' ? 'bg-yellow-900/30 text-yellow-300 border-yellow-800' :
              'bg-red-900/30 text-red-300 border-red-800'
            }`}>
              {recipe.difficulty}
            </span>
        </div>

        <p className="text-slate-400 text-sm mb-4 line-clamp-2">{recipe.description}</p>
        
        <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-emerald-500" />
            {recipe.timeInMinutes} Min.
          </div>
          {recipe.calories && (
            <div className="flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-orange-500" />
              {recipe.calories} kcal
            </div>
          )}
          <div className="flex items-center gap-1.5 ml-auto text-emerald-400">
            {isExpanded ? (
              <>Weniger anzeigen <ChevronUp className="w-4 h-4" /></>
            ) : (
              <>Rezept ansehen <ChevronDown className="w-4 h-4" /></>
            )}
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-5 pb-6 pt-0 border-t border-slate-700 bg-slate-900/30 animate-in slide-in-from-top-2 duration-200">
          <div className="mt-4">
            <h4 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-emerald-900/30 flex items-center justify-center">
                <ChefHat className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              Zutaten
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6 pl-1">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className="text-sm text-slate-300 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                  {ing}
                </li>
              ))}
            </ul>

            <h4 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-orange-900/30 flex items-center justify-center">
                <Flame className="w-3.5 h-3.5 text-orange-500" />
              </div>
              Zubereitung
            </h4>
            <ol className="space-y-3 relative border-l-2 border-slate-700 ml-3 pl-4">
              {recipe.instructions.map((step, idx) => (
                <li key={idx} className="text-sm text-slate-300 relative">
                  <span className="absolute -left-[21px] top-0 w-3 h-3 rounded-full bg-emerald-600 border-2 border-slate-800" />
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeCard;