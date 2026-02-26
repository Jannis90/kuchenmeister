import React, { useState, useEffect, useRef } from 'react';
import { InventoryItem, Category } from '../types';
import { Mic, MicOff, X, Loader2, Check, Sparkles, AlertCircle, RefreshCw, Trash2, Pencil, ShoppingBasket, Archive } from 'lucide-react';
import { getCategoryIcon } from './Icons';

interface Props {
  onAddItems: (items: InventoryItem[], target: 'inventory' | 'shopping') => void;
  onCancel: () => void;
  defaultTarget?: 'inventory' | 'shopping';
}

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

const VoiceEntryModal: React.FC<Props> = ({ onAddItems, onCancel, defaultTarget = 'inventory' }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedItems, setParsedItems] = useState<Omit<InventoryItem, 'id' | 'addedAt'>[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editItem, setEditItem] = useState<Omit<InventoryItem, 'id' | 'addedAt'> | null>(null);
  
  const recognitionRef = useRef<any>(null);
  const isRecordingRef = useRef(false);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false; 
      recognition.interimResults = false; 
      recognition.lang = 'de-DE';

      recognition.onresult = (event: any) => {
        const text = event.results[0][0].transcript;
        if (text) {
          setTranscript(prev => (prev + ' ' + text).trim());
        }
      };

      recognition.onerror = (event: any) => {
        console.error('Recognition error:', event.error);
        if (event.error === 'not-allowed') {
          setError('Mikrofonzugriff wurde verweigert.');
          stopRecognition();
        }
      };

      recognition.onend = () => {
        if (isRecordingRef.current) {
          try {
            recognition.start();
          } catch (e) {
            console.warn("Could not restart recognition immediately, retrying...", e);
            setTimeout(() => {
              if (isRecordingRef.current) recognition.start();
            }, 100);
          }
        }
      };

      recognitionRef.current = recognition;
    } else {
      setError('Spracherkennung wird von diesem Browser nicht unterstützt.');
    }

    return () => {
      stopRecognition();
    };
  }, []);

  const startRecognition = () => {
    if (!recognitionRef.current) return;
    setTranscript('');
    setParsedItems([]);
    setError(null);
    isRecordingRef.current = true;
    setIsListening(true);
    try {
      recognitionRef.current.start();
    } catch (e) {
      console.error("Start error:", e);
    }
  };

  const stopRecognition = () => {
    isRecordingRef.current = false;
    setIsListening(false);
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const toggleListening = () => {
    if (isListening) {
      stopRecognition();
    } else {
      startRecognition();
    }
  };

  useEffect(() => {
    if (!isListening && transcript.trim().length > 0 && parsedItems.length === 0 && !error && !isRecordingRef.current) {
      handleProcess();
    }
  }, [isListening]);

  const handleProcess = async () => {
    if (!transcript.trim()) return;
    setError('Automatisches Parsen ist deaktiviert. Bitte Zutaten manuell eintragen.');
  };

  const handleConfirm = (target: 'inventory' | 'shopping') => {
    const newItems: InventoryItem[] = parsedItems.map(item => ({
      ...item,
      id: crypto.randomUUID(),
      addedAt: Date.now(),
      category: item.category as Category,
      checked: false
    }));
    onAddItems(newItems, target);
  };

  const handleDeleteItem = (index: number) => {
    const newItems = [...parsedItems];
    newItems.splice(index, 1);
    setParsedItems(newItems);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-slate-700 flex justify-between items-center bg-slate-900/50">
          <h2 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
            <Mic className={`w-4 h-4 ${isListening ? 'text-red-500 animate-pulse' : 'text-emerald-400'}`} />
            Smarte Spracheingabe
          </h2>
          <button onClick={onCancel} className="text-slate-400 hover:text-slate-200 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
          <div className="relative mb-6">
             <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              disabled={isListening || isProcessing}
              placeholder={isListening ? "Höre dauerhaft zu... Drücke das Mikrofon erneut, wenn du fertig bist." : "Deine Spracheingabe erscheint hier..."}
              className={`w-full rounded-xl border-2 p-4 min-h-[140px] text-lg leading-relaxed outline-none resize-none transition-all ${
                isListening 
                  ? 'border-red-500/50 bg-red-900/10 text-slate-100 ring-4 ring-red-500/10' 
                  : 'border-slate-600 bg-slate-900 text-slate-100'
              }`}
            />
            {isListening && (
              <div className="absolute top-4 right-4 flex gap-1">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-2 h-2 bg-red-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-2 h-2 bg-red-500 rounded-full animate-bounce"></span>
              </div>
            )}
          </div>

          <div className="flex flex-col items-center gap-4 mb-8">
            <button
              onClick={toggleListening}
              className={`p-6 rounded-full transition-all shadow-xl transform active:scale-90 ${
                isListening 
                  ? 'bg-red-500 text-white hover:bg-red-600 ring-8 ring-red-500/20' 
                  : 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-emerald-900/40'
              }`}
            >
              {isListening ? <MicOff className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
            </button>
            <p className="text-sm font-medium text-slate-400">
              {isListening ? 'Aufnahme läuft... Drücken zum Stoppen' : 'Mikrofon drücken zum Starten'}
            </p>
          </div>

          {error && (
            <div className="mb-6 flex items-center gap-2 text-red-300 text-sm bg-red-900/20 p-4 rounded-xl border border-red-800/50">
              <AlertCircle className="w-5 h-5 shrink-0" />
              {error}
            </div>
          )}

          {isProcessing && (
            <div className="flex flex-col items-center justify-center py-8 animate-pulse text-emerald-400">
              <Loader2 className="w-10 h-10 animate-spin mb-2" />
              <p className="text-sm font-bold">KI analysiert deine Eingabe...</p>
            </div>
          )}

          {parsedItems.length > 0 && !isProcessing && (
            <div className="animate-in slide-in-from-bottom-4 duration-300">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  Erkannte Produkte
                </h3>
                <button onClick={handleProcess} className="text-xs text-emerald-400 hover:underline flex items-center gap-1">
                  <RefreshCw className="w-3 h-3" /> Neu analysieren
                </button>
              </div>

              <div className="space-y-2 mb-6">
                {parsedItems.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-slate-900/50 border border-slate-700 rounded-xl group">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-800 rounded-lg text-slate-400">
                        {React.createElement(getCategoryIcon(item.category as Category), { className: "w-4 h-4" })}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-200">{item.name}</p>
                        <p className="text-[10px] text-slate-500">{item.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono bg-emerald-900/20 text-emerald-400 px-2 py-1 rounded border border-emerald-800/30">
                        {item.quantity}
                      </span>
                      <button onClick={() => handleDeleteItem(idx)} className="p-1.5 text-slate-500 hover:text-red-400 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleConfirm('inventory')}
                  className="py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Archive className="w-4 h-4" />
                  In Vorräte
                </button>
                <button
                  onClick={() => handleConfirm('shopping')}
                  className="py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBasket className="w-4 h-4" />
                  In Einkaufsliste
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VoiceEntryModal;