import React, { useState, useEffect } from 'react';
import { InventoryItem, ViewState, Recipe, AppData } from './types';
import { loadInventory, saveInventory, loadWeeklyPlan, saveWeeklyPlan, loadShoppingList, saveShoppingList } from './services/storageService';
import InventoryList from './components/InventoryList';
import ShoppingList from './components/ShoppingList';
import AddItemForm from './components/AddItemForm';
import VoiceEntryModal from './components/VoiceEntryModal';
import RecipeGenerator from './components/RecipeGenerator';
import WeeklyPlanner from './components/WeeklyPlanner';
import SettingsModal from './components/SettingsModal';
import { LayoutGrid, ChefHat, Plus, Mic, Maximize, Minimize, CalendarDays, Settings, ShoppingBasket } from 'lucide-react';

const App: React.FC = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [shoppingList, setShoppingList] = useState<InventoryItem[]>([]);
  const [weeklyPlan, setWeeklyPlan] = useState<Recipe[]>([]);
  const [view, setView] = useState<ViewState>('shopping-list');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setInventory(loadInventory());
    setShoppingList(loadShoppingList());
    setWeeklyPlan(loadWeeklyPlan());

    const handleFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleAddItem = (item: InventoryItem) => {
    if (view === 'shopping-list') {
      const updated = [...shoppingList, item];
      setShoppingList(updated);
      saveShoppingList(updated);
    } else {
      const updated = [...inventory, item];
      setInventory(updated);
      saveInventory(updated);
    }
    setShowAddModal(false);
  };

  const handleVoiceImport = (items: InventoryItem[], target: 'inventory' | 'shopping') => {
    if (target === 'inventory') {
      const updated = [...inventory, ...items];
      setInventory(updated);
      saveInventory(updated);
    } else {
      const updated = [...shoppingList, ...items];
      setShoppingList(updated);
      saveShoppingList(updated);
    }
    setShowVoiceModal(false);
  };

  const handleDeleteItem = (id: string, list: 'inventory' | 'shopping') => {
    if (list === 'inventory') {
      const updated = inventory.filter(i => i.id !== id);
      setInventory(updated);
      saveInventory(updated);
    } else {
      const updated = shoppingList.filter(i => i.id !== id);
      setShoppingList(updated);
      saveShoppingList(updated);
    }
  };

  const handleToggleShoppingItem = (id: string) => {
    const updated = shoppingList.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    setShoppingList(updated);
    saveShoppingList(updated);
  };

  const handleMoveToInventory = () => {
    const toMove = shoppingList.filter(item => item.checked);
    const remaining = shoppingList.filter(item => !item.checked);
    
    const newInventory = [...inventory, ...toMove.map(i => ({ ...i, checked: false, addedAt: Date.now() }))];
    
    setInventory(newInventory);
    setShoppingList(remaining);
    saveInventory(newInventory);
    saveShoppingList(remaining);
  };

  const handleToggleSaveRecipe = (recipe: Recipe) => {
    let updatedPlan;
    if (weeklyPlan.some(r => r.id === recipe.id)) {
      updatedPlan = weeklyPlan.filter(r => r.id !== recipe.id);
    } else {
      updatedPlan = [...weeklyPlan, recipe];
    }
    setWeeklyPlan(updatedPlan);
    saveWeeklyPlan(updatedPlan);
  };

  const handleImportData = (data: AppData) => {
    if (data.inventory) { setInventory(data.inventory); saveInventory(data.inventory); }
    if (data.shoppingList) { setShoppingList(data.shoppingList); saveShoppingList(data.shoppingList); }
    if (data.weeklyPlan) { setWeeklyPlan(data.weeklyPlan); saveWeeklyPlan(data.weeklyPlan); }
  };

  const handleResetData = () => {
    setInventory([]); setShoppingList([]); setWeeklyPlan([]);
    saveInventory([]); saveShoppingList([]); saveWeeklyPlan([]);
    setShowSettingsModal(false);
  };

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-emerald-900 selection:text-emerald-100">
      <header className="fixed top-0 inset-x-0 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 z-40 h-16">
        <div className="max-w-3xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-2 rounded-lg text-white shadow-lg shadow-emerald-900/20">
              <ChefHat size={20} />
            </div>
            <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-400">
              Küchenmeister
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowSettingsModal(true)} className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-slate-800 rounded-full transition-all">
              <Settings className="w-5 h-5" />
            </button>
            <button onClick={toggleFullscreen} className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-slate-800 rounded-full transition-all">
              {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 pt-24 pb-32 min-h-screen">
        {view === 'shopping-list' && (
          <ShoppingList 
            items={shoppingList} 
            onToggleCheck={handleToggleShoppingItem}
            onDelete={(id) => handleDeleteItem(id, 'shopping')}
            onMoveToInventory={handleMoveToInventory}
          />
        )}

        {view === 'pantry' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-slate-100">Meine Vorräte</h2>
              <span className="text-sm font-medium text-slate-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">{inventory.length} Artikel</span>
            </div>
            <InventoryList items={inventory} onDelete={(id) => handleDeleteItem(id, 'inventory')} />
          </div>
        )}

        {view === 'recipes' && (
          <div className="animate-in fade-in duration-300">
            <h2 className="text-2xl font-bold text-slate-100 mb-6">KI-Koch</h2>
            <RecipeGenerator inventory={inventory} savedRecipeIds={weeklyPlan.map(r => r.id)} onToggleSave={handleToggleSaveRecipe} />
          </div>
        )}

        {view === 'weekly-plan' && (
          <div className="animate-in fade-in duration-300">
            <h2 className="text-2xl font-bold text-slate-100 mb-6">Wochenplaner</h2>
            <WeeklyPlanner recipes={weeklyPlan} onToggleSave={handleToggleSaveRecipe} />
          </div>
        )}
      </main>

      {(view === 'pantry' || view === 'shopping-list') && (
        <div className="fixed bottom-24 right-6 z-30 flex flex-col gap-3">
          <button onClick={() => setShowVoiceModal(true)} className="bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-500 transition-all">
            <Mic className="w-6 h-6" />
          </button>
          <button onClick={() => setShowAddModal(true)} className="bg-emerald-600 text-white p-4 rounded-full shadow-lg hover:bg-emerald-500 transition-all">
            <Plus className="w-6 h-6" />
          </button>
        </div>
      )}

      <nav className="fixed bottom-0 inset-x-0 bg-slate-900 border-t border-slate-800 z-40 pb-safe h-16">
        <div className="max-w-3xl mx-auto grid grid-cols-4 h-full">
          {[
            { id: 'shopping-list', icon: ShoppingBasket, label: 'Einkauf' },
            { id: 'pantry', icon: LayoutGrid, label: 'Vorräte' },
            { id: 'recipes', icon: ChefHat, label: 'Rezepte' },
            { id: 'weekly-plan', icon: CalendarDays, label: 'Planer' }
          ].map((tab) => (
            <button key={tab.id} onClick={() => setView(tab.id as ViewState)} className={`flex flex-col items-center justify-center gap-1 transition-colors ${view === tab.id ? 'text-emerald-400' : 'text-slate-500'}`}>
              <tab.icon className="w-5 h-5" strokeWidth={view === tab.id ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {showAddModal && <AddItemForm onAdd={handleAddItem} onCancel={() => setShowAddModal(false)} />}
      {showVoiceModal && <VoiceEntryModal onAddItems={handleVoiceImport} onCancel={() => setShowVoiceModal(false)} defaultTarget={view === 'shopping-list' ? 'shopping' : 'inventory'} />}
      {showSettingsModal && (
        <SettingsModal 
          inventory={inventory} 
          shoppingList={shoppingList}
          weeklyPlan={weeklyPlan} 
          onImport={handleImportData} 
          onReset={handleResetData} 
          onCancel={() => setShowSettingsModal(false)} 
        />
      )}
    </div>
  );
};

export default App;