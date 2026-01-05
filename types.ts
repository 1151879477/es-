
export type Operator = 'must' | 'should' | 'must_not' | 'filter';

export type ConditionOperator = 
  | 'match' 
  | 'term' 
  | 'wildcard' 
  | 'gt' 
  | 'gte' 
  | 'lt' 
  | 'lte' 
  | 'exists';

export interface SearchCondition {
  id: string;
  field: string;
  condition: ConditionOperator;
  value: string;
}

export interface ConditionGroup {
  id: string;
  operator: Operator;
  conditions: (SearchCondition | ConditionGroup)[];
}

export type Language = 'en' | 'cn';
export type ThemeColor = 'indigo' | 'emerald' | 'rose' | 'amber' | 'violet';

export interface ESQueryState {
  isAdvanced: boolean;
  basicSearchTerm: string;
  advancedQuery: ConditionGroup;
  language: Language;
  theme: ThemeColor;
}

export interface FieldConfig {
  name: string;
  label: string;
  type: 'text' | 'keyword' | 'number' | 'date' | 'boolean';
}
