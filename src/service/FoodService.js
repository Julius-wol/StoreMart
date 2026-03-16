// src/services/FoodService.js
import axios from 'axios';

const API_URL = '/store';

export const fetchFoods = async () => {
    const response = await axios.get(API_URL);
    // Trả về mảng products nằm trong store
    return response.data.products;
};

export const updateStoreData = async (updatedProducts) => {
    // Lấy dữ liệu store hiện tại (tên, địa chỉ) để không bị mất khi PUT
    const currentStore = await axios.get(API_URL);
    const updatedData = {
        ...currentStore.data,
        products: updatedProducts
    };
    // Ghi đè lại toàn bộ object store
    const response = await axios.put(API_URL, updatedData);
    return response.data;
};