// Constantes da aplicação

export const API_BASE_URL = 'https://dummyjson.com';

export const ITEMS_PER_PAGE = 12;

export const SORT_OPTIONS = [
  { value: 'default', label: 'Relevância' },
  { value: 'price-asc', label: 'Preço: Menor para Maior' },
  { value: 'price-desc', label: 'Preço: Maior para Menor' },
  { value: 'name-asc', label: 'Nome: A-Z' },
  { value: 'name-desc', label: 'Nome: Z-A' },
  { value: 'rating-desc', label: 'Avaliação: Maior para Menor' },
];

export const PRICE_RANGES = [
  { min: 0, max: 50, label: '$0 - $50' },
  { min: 50, max: 100, label: '$50 - $100' },
  { min: 100, max: 200, label: '$100 - $200' },
  { min: 200, max: 500, label: '$200 - $500' },
  { min: 500, max: 10000, label: '$500+' },
];

export const TOAST_MESSAGES = {
  ADD_SUCCESS: 'Produto adicionado ao carrinho! 🎉',
  REMOVE_SUCCESS: 'Produto removido do carrinho',
  ADD_FAVORITE: 'Adicionado aos favoritos! ❤️',
  REMOVE_FAVORITE: 'Removido dos favoritos',
  ERROR: 'Algo correu mal. Tente novamente!',
};
