"use client";

import React, { JSX } from "react";

type ActiveSection = "menu" | "orders" | "expenses";

interface SidebarProps {
   activeSection: ActiveSection;
   onSectionChange: (section: ActiveSection) => void;
   ordersCount: number;
}

export default function Sidebar({
   activeSection,
   onSectionChange,
   ordersCount,
}: SidebarProps) {
   const navItems: { id: ActiveSection; label: string; icon: JSX.Element; badge?: number }[] = [
      {
         id: "menu",
         label: "Menú",
         icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
               <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
            </svg>
         ),
      },
      {
         id: "orders",
         label: "Órdenes",
         icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
               <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
               <rect x="9" y="3" width="6" height="4" rx="2" />
               <path d="M9 14l2 2 4-4" />
            </svg>
         ),
         badge: ordersCount,
      },
      {
         id: "expenses",
         label: "Gastos y Reportes",
         icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
               <line x1="12" y1="1" x2="12" y2="23" />
               <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
         ),
      },
   ];

   return (
      <aside className="sidebar">
         <div className="sidebar-header">
            <div className="sidebar-logo">
               <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                  <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                  <line x1="9" y1="9" x2="9.01" y2="9" />
                  <line x1="15" y1="9" x2="15.01" y2="9" />
               </svg>
               <span>La Buena Mesa</span>
            </div>
            <p className="sidebar-subtitle">Sistema de Gestión</p>
         </div>

         <nav className="sidebar-nav">
            {navItems.map((item) => (
               <button
                  key={item.id}
                  className={`sidebar-nav-item ${activeSection === item.id ? "active" : ""}`}
                  onClick={() => onSectionChange(item.id)}
               >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                     <span className="nav-badge">{item.badge}</span>
                  )}
               </button>
            ))}
         </nav>

         <div className="sidebar-footer">
            <div className="sidebar-status">
               <span className="status-dot"></span>
               <span>Restaurante Abierto</span>
            </div>
            <p className="sidebar-time">
               {new Date().toLocaleDateString("es-MX", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
               })}
            </p>
         </div>
      </aside>
   );
}
