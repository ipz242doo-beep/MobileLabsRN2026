import React, { createContext, useContext, useState } from 'react';
import { products as initialProducts } from '../data/products';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState(initialProducts);

    const addProduct = ({ name, price, image, description }) => {
        const product = {
            id: Date.now().toString(),
            name,
            price: Number(price),
            image: image || '🛒',
            description,
        };

        setProducts((currentProducts) => [product, ...currentProducts]);
    };

    const deleteProduct = (id) => {
        setProducts((currentProducts) => currentProducts.filter((product) => product.id !== id));
    };

    const getProduct = (id) => products.find((product) => product.id === id);

    return (
        <ProductContext.Provider value={{ products, addProduct, deleteProduct, getProduct }}>
            {children}
        </ProductContext.Provider>
    );
};

export const useProducts = () => useContext(ProductContext);
