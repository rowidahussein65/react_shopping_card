import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const localData = localStorage.getItem('Cart');

        if (localData) {
            try {
                return JSON.parse(localData);
            } catch {
                return [];
            }
        }
        return [];
    });

    useEffect(() => {
        localStorage.setItem('Cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product) => {
        setCart((prevCart) => {
            const existingProduct =
                prevCart.find(item => item.id === product.id);

            if (existingProduct) {
                return prevCart.map(item => item.id === product.id ?
                    { ...item, quantity: item.quantity + 1 } : item);
            } else {
                return [...prevCart, { ...product, quantity: 1 }];
            }
        });
    };

    const removeFromCart = (id) => {
        setCart(prevCart => prevCart.filter(item => item.id !== id));
    };

   
    const decrementQuantityFromCart = (id) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === id);

            if (existingItem?.quantity === 1) {
                return prevCart.filter(item => item.id !== id);
            }
            
            return prevCart.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            );
        });
    };

    const totalPrice = cart.reduce((acc, curr) => {
        return acc + (curr.price * curr.quantity);
    }, 0);

    return (
        <>
            <CartContext.Provider value={{
                cart,
                addToCart,
                removeFromCart,
                decrementQuantityFromCart,
                totalPrice
            }}>
                {children}
            </CartContext.Provider>
        </>
    );
};