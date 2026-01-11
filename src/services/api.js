import axios from 'axios';
import { API_BASE_URL } from '../constants';

// Cache simples para requisições
const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutos

// Criar instância Axios com configurações
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Interceptor para requisições
apiClient.interceptors.request.use(
  (config) => {
    console.log(`Requisição: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para respostas com retry automático
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;
    if (!config || !config.retry) {
      config.retry = 0;
    }

    config.retry += 1;

    // Retry automático até 3 vezes
    if (config.retry <= 3 && (error.response?.status === 500 || !error.response)) {
      console.warn(`Tentando novamente... (${config.retry}/3)`);
      await new Promise(resolve => setTimeout(resolve, 1000 * config.retry));
      return apiClient(config);
    }

    return Promise.reject(error);
  }
);

// Função para fazer requisições com cache
const cachedRequest = async (url) => {
  const cacheKey = url;
  const cachedData = cache.get(cacheKey);

  if (cachedData && Date.now() - cachedData.timestamp < CACHE_DURATION) {
    console.log(`Cache hit: ${url}`);
    return cachedData.data;
  }

  try {
    const response = await apiClient.get(url);
    cache.set(cacheKey, {
      data: response.data,
      timestamp: Date.now(),
    });
    return response.data;
  } catch (error) {
    throw new Error('Não foi possível carregar dados');
  }
};

export const getProducts = async () => {
  try {
    // limit=0 garante que trazemos todos os produtos para filtrar no frontend
    const data = await cachedRequest('/products?limit=0');
    return data.products;
  } catch (error) {
    throw new Error('Não foi possível carregar produtos');
  }
};

export const getProductById = async (id) => {
  try {
    const data = await cachedRequest(`/products/${id}`);
    return data;
  } catch (error) {
    throw new Error('Não foi possível carregar o produto');
  }
};

export const getCategories = async () => {
  try {
    const data = await cachedRequest('/products/categories');
    return data.map(cat => cat.slug);
  } catch (error) {
    throw new Error('Não foi possível carregar categorias');
  }
};

export const getProductsByCategory = async (category) => {
  try {
    const data = await cachedRequest(`/products/category/${category}`);
    return data.products;
  } catch (error) {
    throw new Error('Não foi possível carregar produtos da categoria');
  }
};

// Função para limpar cache manualmente
export const clearCache = () => {
  cache.clear();
  console.log('Cache limpo');
};
