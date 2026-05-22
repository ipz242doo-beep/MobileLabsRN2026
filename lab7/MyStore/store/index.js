import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

import cartReducer from './cart/cartSlice';
import productsReducer from './products/productsSlice';
import ordersReducer from './orders/ordersSlice';
import usersReducer from './users/usersSlice';

const rootReducer = combineReducers({
    cart: cartReducer,
    products: productsReducer,
    orders: ordersReducer,
    users: usersReducer,
});

const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    // Зберігаємо ЛИШЕ кошик та історію замовлень, як вимагається у завданні
    whitelist: ['cart', 'orders']
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

export const persistor = persistStore(store);