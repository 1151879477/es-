
import { FieldConfig, ConditionOperator, Language } from './types';

export const AVAILABLE_FIELDS: FieldConfig[] = [
  { name: '_all', label: 'All Fields', type: 'text' },
  { name: 'title', label: 'Title', type: 'text' },
  { name: 'content', label: 'Content', type: 'text' },
  { name: 'author', label: 'Author', type: 'keyword' },
  { name: 'category', label: 'Category', type: 'keyword' },
  { name: 'price', label: 'Price', type: 'number' },
  { name: 'created_at', label: 'Created Date', type: 'date' },
  { name: 'is_published', label: 'Is Published', type: 'boolean' },
];

export const OPERATORS: { value: ConditionOperator; label: string }[] = [
  { value: 'match', label: 'Matches (Fuzzy)' },
  { value: 'term', label: 'Exact Match' },
  { value: 'wildcard', label: 'Wildcard (*)' },
  { value: 'gt', label: 'Greater Than (>)' },
  { value: 'gte', label: 'Greater or Equal (>=)' },
  { value: 'lt', label: 'Less Than (<)' },
  { value: 'lte', label: 'Less or Equal (<=)' },
  { value: 'exists', label: 'Exists' },
];

export const TRANSLATIONS = {
  en: {
    title: 'Elasticsearch Architect',
    subtitle: 'DSL Query Generator',
    advanced: 'Advanced',
    basic: 'Basic',
    quickSearch: 'Quick Global Search',
    searchPlaceholder: 'Search across all fields...',
    queryPreview: 'Query Preview',
    copyDsl: 'Copy DSL',
    copied: 'Copied',
    execute: 'Execute Search',
    addCondition: 'Condition',
    addGroup: 'Group',
    emptyState: 'Add a condition or a nested group to start building your query.',
    valuePlaceholder: 'Value...',
    allFields: 'All Fields'
  },
  cn: {
    title: 'ES 查询构建器',
    subtitle: 'DSL 语句生成器',
    advanced: '高级搜索',
    basic: '普通搜索',
    quickSearch: '全局快速搜索',
    searchPlaceholder: '输入关键词搜索所有字段...',
    queryPreview: '查询预览',
    copyDsl: '复制 DSL',
    copied: '已复制',
    execute: '执行搜索',
    addCondition: '添加条件',
    addGroup: '添加组',
    emptyState: '添加一个条件或嵌套组来开始构建您的查询。',
    valuePlaceholder: '输入值...',
    allFields: '所有字段'
  }
};

export const THEME_MAP = {
  indigo: 'bg-indigo-600 border-indigo-500 text-indigo-600 ring-indigo-500/20 shadow-indigo-200',
  emerald: 'bg-emerald-600 border-emerald-500 text-emerald-600 ring-emerald-500/20 shadow-emerald-200',
  rose: 'bg-rose-600 border-rose-500 text-rose-600 ring-rose-500/20 shadow-rose-200',
  amber: 'bg-amber-600 border-amber-500 text-amber-600 ring-amber-500/20 shadow-amber-200',
  violet: 'bg-violet-600 border-violet-500 text-violet-600 ring-violet-500/20 shadow-violet-200',
};
