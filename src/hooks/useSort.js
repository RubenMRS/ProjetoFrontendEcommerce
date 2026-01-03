import { useState, useCallback } from 'react';
import { SORT_OPTIONS } from '../constants';

export const useSort = (items) => {
  const [sortBy, setSortBy] = useState('default');

  const sortItems = useCallback((itemsToSort) => {
    const sorted = [...itemsToSort];

    switch (sortBy) {
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      case 'name-desc':
        return sorted.sort((a, b) => b.title.localeCompare(a.title));
      case 'rating-desc':
        return sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      default:
        return itemsToSort;
    }
  }, [sortBy]);

  const sortedItems = sortItems(items);

  return {
    sortBy,
    setSortBy,
    sortedItems,
    sortOptions: SORT_OPTIONS,
  };
};
