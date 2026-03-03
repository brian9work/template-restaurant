"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MenuItem, MenuCategory, OrderItem } from "../types";

interface MenuSectionProps {
   menuItems: MenuItem[];
   onAddToOrder: (item: MenuItem, quantity: number) => void;
}

const categories: MenuCategory[] = [
   "Entradas",
   "Platos Fuertes",
   "Ensaladas",
   "Postres",
   "Bebidas",
];

const categoryIcons: Record<MenuCategory, string> = {
   "Entradas": "🥗",
   "Platos Fuertes": "🥩",
   "Ensaladas": "🥬",
   "Postres": "🍰",
   "Bebidas": "🍹",
};

export default function MenuSection({ menuItems, onAddToOrder }: MenuSectionProps) {
   const [selectedCategory, setSelectedCategory] = useState<MenuCategory | "Todos">("Todos");
   const [quantities, setQuantities] = useState<Record<string, number>>({});
   const [searchTerm, setSearchTerm] = useState("");
   const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});

   const filteredItems = menuItems.filter((item) => {
      const matchesCategory = selectedCategory === "Todos" || item.category === selectedCategory;
      const matchesSearch =
         item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
         item.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
   });

   const handleQuantityChange = (itemId: string, delta: number) => {
      setQuantities((prev) => ({
         ...prev,
         [itemId]: Math.max(1, (prev[itemId] || 1) + delta),
      }));
   };

   const handleAddToOrder = (item: MenuItem) => {
      const qty = quantities[item.id] || 1;
      onAddToOrder(item, qty);
      setAddedItems((prev) => ({ ...prev, [item.id]: true }));
      setTimeout(() => {
         setAddedItems((prev) => ({ ...prev, [item.id]: false }));
      }, 1500);
      setQuantities((prev) => ({ ...prev, [item.id]: 1 }));
   };

   return (
      <div className="menu-section">
         <div className="section-header">
            <div>
               <h1 className="section-title">Menú del Restaurante</h1>
               <p className="section-subtitle">Selecciona los platillos para crear una orden</p>
            </div>
            <div className="menu-search">
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
               </svg>
               <input
                  type="text"
                  placeholder="Buscar platillo..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
               />
            </div>
         </div>

         <div className="category-tabs">
            <button
               className={`category-tab ${selectedCategory === "Todos" ? "active" : ""}`}
               onClick={() => setSelectedCategory("Todos")}
            >
               <span>📋</span>
               <span>Todos</span>
            </button>
            {categories.map((cat) => (
               <button
                  key={cat}
                  className={`category-tab ${selectedCategory === cat ? "active" : ""}`}
                  onClick={() => setSelectedCategory(cat)}
               >
                  <span>{categoryIcons[cat]}</span>
                  <span>{cat}</span>
               </button>
            ))}
         </div>

         <div className="menu-grid">
            {filteredItems.map((item) => (
               <div
                  key={item.id}
                  className={`menu-card ${addedItems[item.id] ? "added" : ""}`}
               >
                  <div className="menu-card-image">
                     <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 300px"
                        style={{ objectFit: "cover" }}
                     />
                     <div className="menu-card-category">{item.category}</div>
                     {!item.available && (
                        <div className="menu-card-unavailable">No disponible</div>
                     )}
                  </div>
                  <div className="menu-card-content">
                     <h3 className="menu-card-title">{item.name}</h3>
                     <p className="menu-card-desc">{item.description}</p>
                     <div className="menu-card-footer">
                        <span className="menu-card-price">${item.price.toFixed(2)}</span>
                        <div className="menu-card-actions">
                           <div className="quantity-controls">
                              <button
                                 className="qty-btn"
                                 onClick={() => handleQuantityChange(item.id, -1)}
                              >
                                 −
                              </button>
                              <span className="qty-display">{quantities[item.id] || 1}</span>
                              <button
                                 className="qty-btn"
                                 onClick={() => handleQuantityChange(item.id, 1)}
                              >
                                 +
                              </button>
                           </div>
                           <button
                              className="add-to-order-btn"
                              onClick={() => handleAddToOrder(item)}
                              disabled={!item.available}
                           >
                              {addedItems[item.id] ? "✓ Agregado" : "Agregar"}
                           </button>
                        </div>
                     </div>
                  </div>
               </div>
            ))}
         </div>

         {filteredItems.length === 0 && (
            <div className="empty-state">
               <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.3">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
               </svg>
               <p>No se encontraron platillos</p>
            </div>
         )}
      </div>
   );
}
