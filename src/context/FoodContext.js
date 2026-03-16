// src/contexts/FoodContext.js
import React, { createContext, useReducer, useEffect } from 'react';
import { foodReducer, initState } from '../reducer/FoodReducer';
import { fetchFoods, updateStoreData } from '../service/FoodService';

export const FoodContext = createContext();

export const FoodContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(foodReducer, initState);

    const getFoods = async () => {
        try {
            const foods = await fetchFoods();
            dispatch({ type: "FETCH_SUCCESS", payload: foods });
        } catch {
            dispatch({ type: "FETCH_ERROR" });
        }
    };

    useEffect(() => {
        getFoods();
    }, []);

    // Hàm xử lý mua hàng tập trung
    const buyFood = async (productId) => {
        const product = state.foods.find(f => f.id === productId);
        if (product && product.stock > 0) {
            const updatedProducts = state.foods.map(f =>
                f.id === productId ? { ...f, stock: f.stock - 1 } : f
            );

            try {
                await updateStoreData(updatedProducts);
                dispatch({
                    type: "UPDATE_FOOD",
                    payload: { ...product, stock: product.stock - 1 }
                });
            } catch (error) {
                alert("Giao dịch thất bại!");
            }
        }
    };

    return (
        <FoodContext.Provider value={{ state, dispatch, buyFood }}>
            {children}
        </FoodContext.Provider>
    );
};