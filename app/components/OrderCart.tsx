"use client";

import React from "react";
import { OrderItem, MenuItem } from "../types";

interface OrderCartProps {
   items: OrderItem[];
   tableNumber: number;
   onUpdateQuantity: (itemId: string, quantity: number) => void;
   onRemoveItem: (itemId: string) => void;
   onTableChange: (tableNumber: number) => void;
   onPlaceOrder: () => void;
   onClearCart: () => void;
}

export default function OrderCart({
   items,
   tableNumber,
   onUpdateQuantity,
   onRemoveItem,
   onTableChange,
   onPlaceOrder,
   onClearCart,
}: OrderCartProps) {
   const total = items.reduce(
      (acc, item) => acc + item.menuItem.price * item.quantity,
      0
   );

   if (items.length === 0) return null;

   return (
      <div className="order-cart">
         <div className="cart-header">
            <h3>
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
               </svg>
               Orden Actual
            </h3>
            <button className="clear-cart-btn" onClick={onClearCart}>
               Limpiar
            </button>
         </div>

         <div className="cart-table-select">
            <label>Mesa #</label>
            <input
               type="number"
               min="1"
               max="30"
               value={tableNumber}
               onChange={(e) => onTableChange(Number(e.target.value))}
            />
         </div>

         <div className="cart-items">
            {items.map((item) => (
               <div key={item.menuItem.id} className="cart-item">
                  <div className="cart-item-info">
                     <span className="cart-item-name">{item.menuItem.name}</span>
                     <span className="cart-item-price">
                        ${(item.menuItem.price * item.quantity).toFixed(2)}
                     </span>
                  </div>
                  <div className="cart-item-controls">
                     <button
                        className="qty-btn small"
                        onClick={() =>
                           item.quantity <= 1
                              ? onRemoveItem(item.menuItem.id)
                              : onUpdateQuantity(item.menuItem.id, item.quantity - 1)
                        }
                     >
                        {item.quantity <= 1 ? "🗑" : "−"}
                     </button>
                     <span className="qty-display small">{item.quantity}</span>
                     <button
                        className="qty-btn small"
                        onClick={() =>
                           onUpdateQuantity(item.menuItem.id, item.quantity + 1)
                        }
                     >
                        +
                     </button>
                  </div>
               </div>
            ))}
         </div>

         <div className="cart-footer">
            <div className="cart-total">
               <span>Total</span>
               <span className="cart-total-amount">${total.toFixed(2)}</span>
            </div>
            <button className="place-order-btn" onClick={onPlaceOrder}>
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
               </svg>
               Confirmar Orden
            </button>
         </div>
      </div>
   );
}
