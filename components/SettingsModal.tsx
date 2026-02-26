
import React, { useRef, useState } from 'react';
import { AppData, InventoryItem, Recipe } from '../types';
import { X, Download, Upload, Trash2, FileJson, AlertTriangle, Check, RefreshCw } from 'lucide-react';

interface Props {
  inventory: InventoryItem[];
  // Fix: Added shoppingList to props to fulfill AppData requirements
  shoppingList: InventoryItem[];
  weeklyPlan: Recipe[];
  onImport: (data: AppData) => void;
  onReset: () => void;
  onCancel: () => void;
}

const SettingsModal: React.FC<Props> = ({ inventory, shoppingList, weeklyPlan, onImport, onReset, onCancel }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleExport = () => {
    // Fix: Include shoppingList to fix the type error where AppData was missing a required property
    const data: AppData = {
      inventory,
      shoppingList,
      weeklyPlan,
      exportedAt: Date.now(),
      version: 1
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kuechenmeister-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const data = JSON.parse(content) as AppData;

        // Basic validation
        if (!Array.isArray(data.inventory) || !Array.isArray(data.weeklyPlan)) {
          throw new Error("Ungültiges Dateiformat");
        }

        onImport(data);
        setImportStatus('success');
        setTimeout(() => setImportStatus('idle'), 3000);
      } catch (err) {
        console.error(err);
        setImportStatus('error');
        setErrorMessage('Die Datei konnte nicht gelesen werden.');
      }
    };
    reader.readAsText(file);
    
    // Reset input so same file can be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleTriggerImport = () => {
    fileInputRef.current?.click();
  };

  const handleConfirmReset = () => {
    if (window.confirm("Bist du sicher? Alle deine gespeicherten Zutaten und Pläne werden unwiderruflich gelöscht.")) {
      onReset();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-slate-700 flex justify-between items-center bg-slate-900/50">
          <h2 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
            Einstellungen & Daten
          </h2>
          <button onClick={onCancel} className="text-slate-400 hover:text-slate-200 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Export Section */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Download className="w-4 h-4" /> Sicherung
            </h3>
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700">
              <p className="text-slate-400 text-sm mb-4">
                Speichere deinen aktuellen Bestand und Wochenplan als Datei auf diesem Gerät.
              </p>
              <button 
                onClick={handleExport}
                className="w-full py-2.5 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-600/50 rounded-lg font-medium transition-all flex items-center justify-center gap-2"
              >
                <FileJson className="w-4 h-4" />
                Backup herunterladen
              </button>
            </div>
          </div>

          {/* Import Section */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Upload className="w-4 h-4" /> Wiederherstellen
            </h3>
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700">
              <p className="text-slate-400 text-sm mb-4">
                Lade eine zuvor gesicherte Datei hoch, um deine Daten wiederherzustellen.
              </p>
              
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept=".json" 
                className="hidden" 
              />
              
              <button 
                onClick={handleTriggerImport}
                className="w-full py-2.5 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 border border-indigo-500/50 rounded-lg font-medium transition-all flex items-center justify-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Backup hochladen
              </button>

              {importStatus === 'success' && (
                <div className="mt-3 text-green-400 text-sm flex items-center gap-2 animate-in fade-in">
                  <Check className="w-4 h-4" /> Daten erfolgreich geladen!
                </div>
              )}
              {importStatus === 'error' && (
                <div className="mt-3 text-red-400 text-sm flex items-center gap-2 animate-in fade-in">
                  <AlertTriangle className="w-4 h-4" /> {errorMessage}
                </div>
              )}
            </div>
          </div>

          {/* Reset Section */}
          <div className="pt-4 border-t border-slate-700">
             <button 
               onClick={handleConfirmReset}
               className="text-red-400 hover:text-red-300 text-sm flex items-center gap-2 transition-colors mx-auto"
             >
               <Trash2 className="w-4 h-4" />
               Alle Daten zurücksetzen
             </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
