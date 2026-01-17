'use client'

import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const CartContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'init':
      return action.payload || state;
    case 'add': {
      const { item, qty } = action.payload;
      const existing = state.items.find((i) => i.id === item.id);
      let items;
      if (existing) {
        items = state.items.map((i) =>
          i.id === item.id ? { ...i, quantity: Math.min(99, (i.quantity || 0) + (qty || 1)) } : i
        );
      } else {
        items = [...state.items, { id: item.id, name: item.name, price: item.price, image: item.image, quantity: qty || 1 }];
      }
      return { ...state, items };
    }
    case 'remove': {
      const id = action.payload;
      return { ...state, items: state.items.filter((i) => i.id !== id) };
    }
    case 'updateQty': {
      const { id, qty } = action.payload;
      return {
        ...state,
        items: state.items.map((i) => (i.id === id ? { ...i, quantity: Math.max(1, Math.min(99, qty)) } : i)),
      };
    }
    case 'clear':
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });

  useEffect(() => {
    try {
      const raw = localStorage.getItem('cart');
      if (raw) dispatch({ type: 'init', payload: JSON.parse(raw) });
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(state));
    } catch {}
  }, [state]);

  const itemCount = useMemo(() => state.items.reduce((n, i) => n + (i.quantity || 0), 0), [state.items]);
  const subtotal = useMemo(() => state.items.reduce((s, i) => s + (i.price || 0) * (i.quantity || 0), 0), [state.items]);

  const value = useMemo(
    () => ({
      items: state.items,
      itemCount,
      subtotal,
      addItem: (item, qty = 1) => dispatch({ type: 'add', payload: { item, qty } }),
      removeItem: (id) => dispatch({ type: 'remove', payload: id }),
      updateQty: (id, qty) => dispatch({ type: 'updateQty', payload: { id, qty } }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [state.items, itemCount, subtotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
