import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';

export interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string | null;
    category_id: number;
}

export interface CartItem {
    menuItem: MenuItem;
    quantity: number;
    notes?: string;
}

interface CartState {
    items: CartItem[];
    total: number;
    itemCount: number;
}

type CartAction =
    | { type: 'ADD_ITEM'; payload: { menuItem: MenuItem; quantity?: number; notes?: string } }
    | { type: 'REMOVE_ITEM'; payload: { menuItemId: number } }
    | { type: 'UPDATE_QUANTITY'; payload: { menuItemId: number; quantity: number } }
    | { type: 'UPDATE_NOTES'; payload: { menuItemId: number; notes: string } }
    | { type: 'CLEAR_CART' }
    | { type: 'LOAD_CART'; payload: CartItem[] };

interface CartContextType {
    state: CartState;
    addItem: (menuItem: MenuItem, quantity?: number, notes?: string) => void;
    removeItem: (menuItemId: number) => void;
    updateQuantity: (menuItemId: number, quantity: number) => void;
    updateNotes: (menuItemId: number, notes: string) => void;
    clearCart: () => void;
    getItemQuantity: (menuItemId: number) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case 'ADD_ITEM': {
            const { menuItem, quantity = 1, notes = '' } = action.payload;
            const existingItemIndex = state.items.findIndex(
                item => item.menuItem.id === menuItem.id
            );

            let newItems: CartItem[];
            
            if (existingItemIndex >= 0) {
                // Update existing item
                newItems = state.items.map((item, index) =>
                    index === existingItemIndex
                        ? { ...item, quantity: item.quantity + quantity, notes }
                        : item
                );
            } else {
                // Add new item
                newItems = [...state.items, { menuItem, quantity, notes }];
            }

            const total = newItems.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
            const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

            return {
                items: newItems,
                total,
                itemCount
            };
        }

        case 'REMOVE_ITEM': {
            const newItems = state.items.filter(item => item.menuItem.id !== action.payload.menuItemId);
            const total = newItems.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
            const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

            return {
                items: newItems,
                total,
                itemCount
            };
        }

        case 'UPDATE_QUANTITY': {
            const { menuItemId, quantity } = action.payload;
            
            if (quantity <= 0) {
                return cartReducer(state, { type: 'REMOVE_ITEM', payload: { menuItemId } });
            }

            const newItems = state.items.map(item =>
                item.menuItem.id === menuItemId
                    ? { ...item, quantity }
                    : item
            );

            const total = newItems.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
            const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

            return {
                items: newItems,
                total,
                itemCount
            };
        }

        case 'UPDATE_NOTES': {
            const { menuItemId, notes } = action.payload;
            const newItems = state.items.map(item =>
                item.menuItem.id === menuItemId
                    ? { ...item, notes }
                    : item
            );

            return {
                ...state,
                items: newItems
            };
        }

        case 'CLEAR_CART':
            return {
                items: [],
                total: 0,
                itemCount: 0
            };

        case 'LOAD_CART':
            const items = action.payload;
            const total = items.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
            const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
            
            return {
                items,
                total,
                itemCount
            };

        default:
            return state;
    }
}

const initialState: CartState = {
    items: [],
    total: 0,
    itemCount: 0
};

export function CartProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    // Load cart from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('arapacafe-cart');
        if (savedCart) {
            try {
                const parsedCart = JSON.parse(savedCart);
                dispatch({ type: 'LOAD_CART', payload: parsedCart });
            } catch (error) {
                console.error('Error loading cart from localStorage:', error);
            }
        }
    }, []);

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('arapacafe-cart', JSON.stringify(state.items));
    }, [state.items]);

    const addItem = (menuItem: MenuItem, quantity = 1, notes = '') => {
        dispatch({ type: 'ADD_ITEM', payload: { menuItem, quantity, notes } });
    };

    const removeItem = (menuItemId: number) => {
        dispatch({ type: 'REMOVE_ITEM', payload: { menuItemId } });
    };

    const updateQuantity = (menuItemId: number, quantity: number) => {
        dispatch({ type: 'UPDATE_QUANTITY', payload: { menuItemId, quantity } });
    };

    const updateNotes = (menuItemId: number, notes: string) => {
        dispatch({ type: 'UPDATE_NOTES', payload: { menuItemId, notes } });
    };

    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
    };

    const getItemQuantity = (menuItemId: number) => {
        const item = state.items.find(item => item.menuItem.id === menuItemId);
        return item ? item.quantity : 0;
    };

    const value: CartContextType = {
        state,
        addItem,
        removeItem,
        updateQuantity,
        updateNotes,
        clearCart,
        getItemQuantity
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
