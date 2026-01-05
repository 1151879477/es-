
import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Settings2, 
  X, 
  Terminal, 
  Copy, 
  Check, 
  Database,
  ArrowRight,
  Languages,
  Palette,
  Layers
} from 'lucide-react';
import { ESQueryState, ConditionGroup, Language, ThemeColor } from './types';
import AdvancedSearchBuilder from './components/AdvancedSearchBuilder';
import { generateESQuery } from './services/queryGenerator';
import { TRANSLATIONS, THEME_MAP } from './constants';

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [searchState, setSearchState] = useState<ESQueryState>({
    isAdvanced: false,
    basicSearchTerm: '',
    language: 'cn',
    theme: 'indigo',
    advancedQuery: {
      id: 'root',
      operator: 'must',
      conditions: []
    }
  });

  const queryRef = useRef<HTMLPreElement>(null);
  const t = TRANSLATIONS[searchState.language];

  const toggleOpen = () => setIsOpen(!isOpen);
  
  const handleCopy = () => {
    if (queryRef.current) {
      navigator.clipboard.writeText(queryRef.current.innerText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleAdvancedChange = (updated: ConditionGroup) => {
    setSearchState(prev => ({
      ...prev,
      advancedQuery: updated
    }));
  };

  const setLanguage = (lang: Language) => setSearchState(p => ({ ...p, language: lang }));
  const setTheme = (theme: ThemeColor) => setSearchState(p => ({ ...p, theme }));

  const generatedQuery = generateESQuery(searchState);
  const activeThemeClass = THEME_MAP[searchState.theme];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-slate-50 to-slate-100">
      
      {/* Search Trigger Button */}
      {!isOpen && (
        <button
          onClick={toggleOpen}
          className={`group relative p-5 bg-white rounded-full shadow-2xl hover:scale-110 transition-all duration-300 border border-slate-100`}
        >
          <div className={`absolute inset-0 ${activeThemeClass.split(' ')[0]} rounded-full scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-10 transition-all duration-300`}></div>
          <Search className={`${activeThemeClass.split(' ')[2]} w-8 h-8`} strokeWidth={2.5} />
        </button>
      )}

      {/* Main Search Panel */}
      {isOpen && (
        <div className="w-full max-w-5xl animate-in fade-in zoom-in duration-300">
          <div className="bg-white rounded-[2rem] shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12)] border border-slate-100 overflow-hidden">
            
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-slate-50 bg-slate-50/30">
              <div className="flex items-center gap-4">
                <div className={`p-2.5 bg-white rounded-2xl shadow-sm border border-slate-100 ${activeThemeClass.split(' ')[2]}`}>
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800 tracking-tight leading-none">{t.title}</h2>
                  <p className="text-[10px] text-slate-400 mt-1.5 uppercase tracking-widest font-bold">{t.subtitle}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                {/* Theme & Language Controls */}
                <div className="flex items-center bg-white p-1 rounded-xl border border-slate-100 shadow-sm mr-2">
                  <div className="flex items-center px-2 gap-1.5 border-r border-slate-100 mr-1.5">
                    <Palette size={14} className="text-slate-400" />
                    <div className="flex gap-1">
                      {(['indigo', 'emerald', 'rose', 'amber', 'violet'] as ThemeColor[]).map(color => (
                        <button
                          key={color}
                          onClick={() => setTheme(color)}
                          className={`w-4 h-4 rounded-full transition-transform hover:scale-125 ${THEME_MAP[color].split(' ')[0]} ${searchState.theme === color ? 'ring-2 ring-offset-2 ring-slate-300' : ''}`}
                        />
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => setLanguage(searchState.language === 'en' ? 'cn' : 'en')}
                    className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold text-slate-500 hover:text-slate-800 transition-colors uppercase"
                  >
                    <Languages size={14} />
                    {searchState.language}
                  </button>
                </div>

                <button
                  onClick={() => setSearchState(p => ({ ...p, isAdvanced: !p.isAdvanced }))}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold transition-all ${
                    searchState.isAdvanced 
                    ? `${activeThemeClass.split(' ')[0]} text-white shadow-lg ${activeThemeClass.split(' ')[4]}` 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Settings2 size={16} />
                  {searchState.isAdvanced ? t.advanced : t.basic}
                </button>
                <button
                  onClick={toggleOpen}
                  className="p-2.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-2xl transition-all"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-slate-100 min-h-[550px]">
              
              {/* Builder Area */}
              <div className="flex-1 p-8 overflow-y-auto max-h-[75vh]">
                {!searchState.isAdvanced ? (
                  <div className="h-full flex flex-col justify-center max-w-xl mx-auto py-10">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Search size={14} />
                      {t.quickSearch}
                    </label>
                    <div className="relative group">
                      <Search className={`absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:${activeThemeClass.split(' ')[2]} transition-colors`} size={28} />
                      <input
                        type="text"
                        placeholder={t.searchPlaceholder}
                        autoFocus
                        value={searchState.basicSearchTerm}
                        onChange={(e) => setSearchState(p => ({ ...p, basicSearchTerm: e.target.value }))}
                        className={`w-full pl-16 pr-8 py-6 bg-slate-50 border-2 border-transparent rounded-[1.5rem] text-2xl font-semibold focus:bg-white focus:border-${searchState.theme}-100 focus:ring-8 focus:ring-${searchState.theme}-500/5 focus:outline-none transition-all placeholder:text-slate-300`}
                      />
                    </div>
                    <div className="mt-10 grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                        <div className={`w-8 h-8 ${activeThemeClass.split(' ')[0]} bg-opacity-10 rounded-lg flex items-center justify-center ${activeThemeClass.split(' ')[2]} mb-3`}>
                          <Check size={16} />
                        </div>
                        <h4 className="text-sm font-bold text-slate-700">Multi-Match</h4>
                        <p className="text-xs text-slate-400 mt-1">Search across all indexed fields efficiently.</p>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                        <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 mb-3">
                          <Check size={16} />
                        </div>
                        <h4 className="text-sm font-bold text-slate-700">Auto Fuzziness</h4>
                        <p className="text-xs text-slate-400 mt-1">Handles typos and similar words automatically.</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                        <Layers size={16} className={activeThemeClass.split(' ')[2]} />
                        {searchState.language === 'cn' ? '查询条件组' : 'Query Groups'}
                      </h3>
                      <div className="flex items-center gap-2">
                         <span className={`text-[10px] px-3 py-1 bg-slate-100 text-slate-500 rounded-full font-bold uppercase`}>
                          ES 8.x Compatible
                        </span>
                      </div>
                    </div>
                    <AdvancedSearchBuilder
                      isRoot
                      group={searchState.advancedQuery}
                      lang={searchState.language}
                      theme={searchState.theme}
                      onChange={handleAdvancedChange}
                    />
                  </div>
                )}
              </div>

              {/* Output Area */}
              <div className="w-full lg:w-[400px] bg-slate-900 flex flex-col">
                <div className="flex items-center justify-between p-6 border-b border-white/5">
                  <div className="flex items-center gap-2 text-indigo-400">
                    <Terminal size={16} className={activeThemeClass.split(' ')[2]} />
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{t.queryPreview}</span>
                  </div>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold rounded-xl transition-all border border-white/5 active:scale-95"
                  >
                    {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    {copied ? t.copied : t.copyDsl}
                  </button>
                </div>
                
                <div className="flex-1 p-6 font-mono text-[13px] overflow-auto text-indigo-100/80 scrollbar-thin scrollbar-thumb-slate-800 leading-relaxed">
                  <pre ref={queryRef} className="whitespace-pre-wrap break-all">
                    {JSON.stringify(generatedQuery, null, 2)}
                  </pre>
                </div>

                <div className="p-8 border-t border-white/5 bg-slate-950/40">
                  <button className={`w-full py-4 ${activeThemeClass.split(' ')[0]} hover:opacity-90 text-white font-bold rounded-2xl shadow-xl ${activeThemeClass.split(' ')[4]} transition-all flex items-center justify-center gap-3 active:scale-[0.98]`}>
                    {t.execute}
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>

            </div>
          </div>
          
          <div className="mt-8 flex items-center justify-center gap-6 text-slate-400 text-sm font-medium">
             <div className="flex items-center gap-2">
               <div className={`w-2 h-2 rounded-full ${activeThemeClass.split(' ')[0]}`}></div>
               <span>Ready for Production</span>
             </div>
             <span className="opacity-30">|</span>
             <span>JSON DSL v1.4.0</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
