import React from 'react';
import { InventoryItem } from '../types';
import { Trash2, ShoppingCart, CheckCircle2, Circle, MoveRight, ShoppingBasket } from 'lucide-react';

interface Props {
  items: InventoryItem[];
  onToggleCheck: (id: string) => void;
  onDelete: (id: string) => void;
  onMoveToInventory: () => void;
}

const ShoppingList: React.FC<Props> = ({ items, onToggleCheck, onDelete, onMoveToInventory }) => {
  const checkedItemsCount = items.filter(i => i.checked).length;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center bg-slate-800 rounded-2xl shadow-sm border border-slate-700 min-h-[300px] mt-4">
        <div className="bg-slate-700 p-4 rounded-full mb-4">
          <ShoppingCart className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-xl font-medium text-slate-200 mb-2">Deine Einkaufsliste ist leer</h3>
        <p className="text-slate-400 max-w-sm">
          Füge Dinge hinzu, die du kaufen möchtest. Du kannst sie später einfach in deine Vorräte verschieben.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-24 animate-in fade-in duration-300">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
           <ShoppingBasket className="w-6 h-6 text-indigo-400" />
           Einkaufsliste
        </h2>
        {checkedItemsCount > 0 && (
          <button
            onClick={onMoveToInventory}
            className="flex items-center gap-2 px-3 py-1.5 bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs font-bold hover:bg-emerald-600/30 transition-all animate-in zoom-in"
          >
            <MoveRight className="w-3.5 h-3.5" />
            {checkedItemsCount} in Vorräte übernehmen
          </button>
        )}
      </div>

      <div className="bg-slate-800 rounded-2xl shadow-lg border border-slate-700 overflow-hidden">
        <div className="divide-y divide-slate-700/50">
          {items.map((item) => (
            <div 
              key={item.id} 
              className={`p-4 flex items-center gap-4 hover:bg-slate-700/30 transition-colors group ${item.checked ? 'bg-slate-900/40' : ''}`}
              onClick={() => onToggleCheck(item.id)}
            >
              <button className="text-slate-500 hover:text-indigo-400 transition-colors shrink-0">
                {item.checked ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 animate-in zoom-in duration-200" />
                ) : (
                  <Circle className="w-6 h-6" />
                )}
              </button>

              <div className="flex-1 min-w-0">
                <h4 className={`font-medium transition-all ${item.checked ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                  {item.name}
                </h4>
                <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                  <span className="bg-slate-700/50 px-1.5 py-0.5 rounded border border-slate-600/50">
                    {item.quantity}
                  </span>
                  <span>•</span>
                  <span>{item.category}</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(item.id);
                }}
                className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-900/20 rounded-full transition-all opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <p className="text-center text-xs text-slate-500 italic">
        Tipp: Hake Artikel ab, um sie gesammelt in deine Vorräte zu verschieben.
      </p>
    </div>
  );
};

export default ShoppingList;