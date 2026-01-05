
import { ConditionGroup, SearchCondition, Operator, ESQueryState } from '../types';

const generateLeafQuery = (condition: SearchCondition) => {
  const { field, condition: op, value } = condition;

  switch (op) {
    case 'match':
      return { match: { [field]: value } };
    case 'term':
      return { term: { [field]: value } };
    case 'wildcard':
      return { wildcard: { [field]: `*${value}*` } };
    case 'exists':
      return { exists: { field } };
    case 'gt':
    case 'gte':
    case 'lt':
    case 'lte':
      return { range: { [field]: { [op]: value } } };
    default:
      return {};
  }
};

const processGroup = (group: ConditionGroup): any => {
  const boolQuery: any = {
    bool: {}
  };

  const clauses = group.conditions.map(item => {
    if ('conditions' in item) {
      return processGroup(item);
    } else {
      return generateLeafQuery(item);
    }
  });

  boolQuery.bool[group.operator] = clauses;
  return boolQuery;
};

export const generateESQuery = (state: ESQueryState) => {
  if (!state.isAdvanced) {
    if (!state.basicSearchTerm) return { query: { match_all: {} } };
    return {
      query: {
        multi_match: {
          query: state.basicSearchTerm,
          fields: ["*"],
          fuzziness: "AUTO"
        }
      }
    };
  }

  return {
    query: processGroup(state.advancedQuery)
  };
};
