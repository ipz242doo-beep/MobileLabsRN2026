import { createSlice } from '@reduxjs/toolkit';

const ordersSlice = createSlice({
    name: 'orders',
    initialState: { history: [] },
    reducers: {
        addOrder: (state, action) => {
            // payload має містити: список товарів, суму та дані користувача
            state.history.push({
                orderId: Date.now().toString(),
                date: new Date().toISOString(),
                ...action.payload
            });
        },
        clearHistory: (state) => {
            state.history = [];
        }
    }
});

export const { addOrder, clearHistory } = ordersSlice.actions;
export default ordersSlice.reducer;