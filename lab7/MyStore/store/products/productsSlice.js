import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [
        { id: '1', name: 'Смартфон X', description: 'Сучасний смартфон з чудовою камерою.', price: 25000, image: 'https://via.placeholder.com/150' },
        { id: '2', name: 'Ноутбук Pro', description: 'Потужний ноутбук для роботи та ігор.', price: 45000, image: 'https://via.placeholder.com/150' },
        { id: '3', name: 'Бездротові навушники', description: 'Навушники з активним шумозаглушенням.', price: 4000, image: 'https://via.placeholder.com/150' },
        { id: '4', name: 'Смарт-годинник', description: 'Фітнес-трекер та розумний помічник на руці.', price: 7500, image: 'https://via.placeholder.com/150' },
    ]
};

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {} // Дані статичні для цієї роботи
});

export default productsSlice.reducer;