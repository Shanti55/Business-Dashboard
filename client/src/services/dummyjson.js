import axios from 'axios';
import { DUMMYJSON_PRODUCTS, DUMMYJSON_USERS } from '../utils/constants';

export const fetchProducts = async (limit = 10, skip = 0, search = '') => {
  const params = { limit, skip };
  const url = search
    ? `${DUMMYJSON_PRODUCTS}/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`
    : DUMMYJSON_PRODUCTS;
  const { data } = await axios.get(url, { params: search ? undefined : params });
  return data;
};

export const fetchUsers = async (limit = 10) => {
  const { data } = await axios.get(DUMMYJSON_USERS, { params: { limit } });
  return data;
};
