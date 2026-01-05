
import React from 'react';
import { 
  Plus, 
  Trash2, 
  Layers, 
  ChevronRight, 
  CircleDot 
} from 'lucide-react';
import { ConditionGroup, SearchCondition, Operator, ConditionOperator, Language, ThemeColor } from '../types';
import { AVAILABLE_FIELDS, OPERATORS, TRANSLATIONS } from '../constants';

interface BuilderProps {
  group: ConditionGroup;
  onChange: (updatedGroup: ConditionGroup) => void;
  onDelete?: () => void;
  isRoot?: boolean;
  lang: Language;
  theme: ThemeColor;
}

const AdvancedSearchBuilder: React.FC<BuilderProps> = ({ 
  group, 
  onChange, 
  onDelete, 
  isRoot = false,
  lang,
  theme
}) => {
  const t = TRANSLATIONS[lang];

  const addCondition = () => {
    const newCondition: SearchCondition = {
      id: Math.random().toString(36).substr(2, 9),
      field: AVAILABLE_FIELDS[0].name,
      condition: 'match',
      value: ''
    };
    onChange({ ...group, conditions: [...group.conditions, newCondition] });
  };

  const addGroup = () => {
    const newGroup: ConditionGroup = {
      id: Math.random().toString(36).substr(2, 9),
      operator: 'must',
      conditions: []
    };
    onChange({ ...group, conditions: [...group.conditions, newGroup] });
  };

  const updateCondition = (id: string, updates: Partial<SearchCondition>) => {
    const newConditions = group.conditions.map(c => {
      if ('id' in c && c.id === id) {
        return { ...c, ...updates };
      }
      return c;
    });
    onChange({ ...group, conditions: newConditions as any });
  };

  const removeItem = (id: string) => {
    onChange({
      ...group,
      conditions: group.conditions.filter(c => (c as any).id !== id)
    });
  };

  const updateSubGroup = (id: string, updatedSubGroup: ConditionGroup) => {
    const newConditions = group.conditions.map(c => {
      if ('id' in c && c.id === id) {
        return updatedSubGroup;
      }
      return c;
    });
    onChange({ ...group, conditions: newConditions as any });
  };

  const themeClasses = {
    indigo: 'border-indigo-500 text-indigo-600',
    emerald: 'border-emerald-500 text-emerald-600',
    rose: 'border-rose-500 text-rose-600',
    amber: 'border-amber-500 text-amber-600',
    violet: 'border-violet-500 text-violet-600',
  }[theme];

  return (
    <div className={`
      relative pl-6 py-2 border-l-2 transition-all duration-300
      ${isRoot ? themeClasses : 'border-slate-200'}
      ${!isRoot && 'mt-4'}
    `}>
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <div className="flex bg-slate-100 p-1 rounded-lg">
          {(['must', 'should', 'must_not', 'filter'] as Operator[]).map((op) => (
            <button
              key={op}
              onClick={() => onChange({ ...group, operator: op })}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                group.operator === op 
                ? `bg-white ${themeClasses.split(' ')[1]} shadow-sm` 
                : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {op.toUpperCase()}
            </button>
          ))}
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={addCondition}
            className="flex items-center gap-1 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-sm"
          >
            <Plus size={14} className={themeClasses.split(' ')[1]} />
            {t.addCondition}
          </button>
          <button 
            onClick={addGroup}
            className="flex items-center gap-1 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-sm"
          >
            <Layers size={14} className="text-slate-400" />
            {t.addGroup}
          </button>
          {!isRoot && onDelete && (
            <button 
              onClick={onDelete}
              className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {group.conditions.map((item) => {
          if ('conditions' in item) {
            return (
              <AdvancedSearchBuilder
                key={item.id}
                group={item}
                lang={lang}
                theme={theme}
                onChange={(updated) => updateSubGroup(item.id, updated)}
                onDelete={() => removeItem(item.id)}
              />
            );
          } else {
            return (
              <div key={item.id} className="group flex items-center gap-3 p-2 bg-white border border-slate-100 rounded-xl shadow-sm hover:border-slate-200 transition-all">
                <CircleDot size={14} className="text-slate-300 ml-1 shrink-0" />
                
                <div className="flex-1 flex items-center gap-2 overflow-hidden">
                  <select
                    value={item.field}
                    onChange={(e) => updateCondition(item.id, { field: e.target.value })}
                    className="bg-transparent text-sm font-medium text-slate-700 focus:outline-none cursor-pointer min-w-[100px] shrink-0"
                  >
                    {AVAILABLE_FIELDS.map(f => (
                      <option key={f.name} value={f.name}>{f.label}</option>
                    ))}
                  </select>

                  <ChevronRight size={14} className="text-slate-300 shrink-0" />

                  <select
                    value={item.condition}
                    onChange={(e) => updateCondition(item.id, { condition: e.target.value as ConditionOperator })}
                    className={`bg-transparent text-sm font-medium ${themeClasses.split(' ')[1]} focus:outline-none cursor-pointer min-w-[120px] shrink-0`}
                  >
                    {OPERATORS.map(op => (
                      <option key={op.value} value={op.value}>{op.label}</option>
                    ))}
                  </select>

                  <div className="flex-1 min-w-[150px]">
                    <input
                      type="text"
                      placeholder={t.valuePlaceholder}
                      value={item.value}
                      onChange={(e) => updateCondition(item.id, { value: e.target.value })}
                      className={`w-full bg-slate-50/50 px-3 py-1.5 rounded-lg text-sm border border-transparent focus:border-${theme}-200 focus:ring-4 focus:ring-${theme}-500/10 focus:outline-none transition-all`}
                    />
                  </div>
                </div>

                <button 
                  onClick={() => removeItem(item.id)}
                  className="p-1.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all shrink-0"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            );
          }
        })}

        {group.conditions.length === 0 && (
          <div className="py-4 px-6 border border-dashed border-slate-200 rounded-xl text-center text-slate-400 text-xs italic">
            {t.emptyState}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdvancedSearchBuilder;
