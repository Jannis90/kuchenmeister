import React, { useState } from 'react';
import { InventoryItem, Category } from '../types';
import { getCategoryIcon } from './Icons';
import { Trash2, CalendarClock, ChevronDown, ChevronRight } from 'lucide-react';

interface Props {
  items: InventoryItem[];
  onDelete: (id: string) => void;
}

const InventoryList: React.FC<Props> = ({ items, onDelete }) => {
  // State to track collapsed categories. Default false means expanded.
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const toggleCategory = (category: string) => {
    setCollapsed(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center bg-slate-800 rounded-2xl shadow-sm border border-slate-700 min-h-[300px]">
        <div className="bg-slate-700 p-4 rounded-full mb-4">
          <CalendarClock className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-xl font-medium text-slate-200 mb-2">Deine Vorratskammer ist leer</h3>
        <p className="text-slate-400 max-w-sm">
          Füge Zutaten hinzu, um den Überblick zu behalten und leckere Rezeptvorschläge zu erhalten.
        </p>
      </div>
    );
  }

  // Group items by category
  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<Category, InventoryItem[]>);

  return (
    <div className="space-y-4 pb-24">
      {Object.entries(groupedItems).map(([category, items]) => {
        const categoryItems = items as InventoryItem[];
        const Icon = getCategoryIcon(category as Category);
        const isCollapsed = collapsed[category];

        return (
          <div key={category} className="bg-slate-800 rounded-2xl shadow-lg shadow-black/10 border border-slate-700 overflow-hidden transition-all">
            <button 
              onClick={() => toggleCategory(category)}
              className="w-full px-6 py-4 border-b border-slate-700/50 bg-slate-900/30 flex items-center gap-3 hover:bg-slate-700/30 transition-colors text-left"
            >
              <Icon className="w-5 h-5 text-slate-400" />
              <h3 className="font-semibold text-slate-200 flex-1">{category}</h3>
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full">
                  {categoryItems.length}
                </span>
                {isCollapsed ? (
                  <ChevronRight className="w-5 h-5 text-slate-500" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-500" />
                )}
              </div>
            </button>
            
            {!isCollapsed && (
              <div className="divide-y divide-slate-700/50 animate-in slide-in-from-top-2 duration-200">
                {categoryItems.map((item) => {
                  const isExpiringSoon = item.expiryDate 
                    ? new Date(item.expiryDate).getTime() - new Date().getTime() < 3 * 24 * 60 * 60 * 1000 
                    : false;
                  
                  return (
                    <div key={item.id} className="p-4 flex items-center justify-between hover:bg-slate-700/30 transition-colors group">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-slate-200 truncate">{item.name}</h4>
                          {isExpiringSoon && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-900/30 text-red-300 border border-red-800/50">
                              Läuft bald ab
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-400">
                          <span className="bg-slate-700/50 text-slate-300 px-2 py-0.5 rounded-md text-xs font-medium border border-slate-600">
                            {item.quantity}
                          </span>
                          {item.expiryDate && (
                            <span className="flex items-center gap-1 text-xs">
                              <CalendarClock className="w-3 h-3" />
                              {new Date(item.expiryDate).toLocaleDateString('de-DE')}
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(item.id);
                        }}
                        className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-900/20 rounded-full transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                        aria-label="Löschen"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default InventoryList;