"use client";

import React, { useState } from "react";
import { Order, OrderStatus, MenuItem } from "../types";

interface OrdersSectionProps {
   orders: Order[];
   onUpdateStatus: (orderId: string, newStatus: OrderStatus) => void;
   onDeleteOrder: (orderId: string) => void;
}

const statusColors: Record<OrderStatus, string> = {
   "Pendiente": "status-pending",
   "En Preparación": "status-preparing",
   "Listo": "status-ready",
   "Entregado": "status-delivered",
   "Cancelado": "status-cancelled",
};

const statusIcons: Record<OrderStatus, string> = {
   "Pendiente": "⏳",
   "En Preparación": "👨‍🍳",
   "Listo": "✅",
   "Entregado": "🍽️",
   "Cancelado": "❌",
};

const allStatuses: OrderStatus[] = [
   "Pendiente",
   "En Preparación",
   "Listo",
   "Entregado",
   "Cancelado",
];

export default function OrdersSection({
   orders,
   onUpdateStatus,
   onDeleteOrder,
}: OrdersSectionProps) {
   const [filterStatus, setFilterStatus] = useState<OrderStatus | "Todos">("Todos");
   const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

   const filteredOrders = orders.filter(
      (o) => filterStatus === "Todos" || o.status === filterStatus
   );

   const activeOrders = orders.filter(
      (o) => o.status !== "Entregado" && o.status !== "Cancelado"
   ).length;

   const totalRevenue = orders
      .filter((o) => o.status !== "Cancelado")
      .reduce((acc, o) => acc + o.total, 0);

   const formatTime = (date: Date) => {
      return new Date(date).toLocaleTimeString("es-MX", {
         hour: "2-digit",
         minute: "2-digit",
      });
   };

   return (
      <div className="orders-section">
         <div className="section-header">
            <div>
               <h1 className="section-title">Gestión de Órdenes</h1>
               <p className="section-subtitle">Administra y controla el estado de las órdenes</p>
            </div>
         </div>

         {/* KPI Cards */}
         <div className="kpi-grid">
            <div className="kpi-card kpi-blue">
               <div className="kpi-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" /><rect x="9" y="3" width="6" height="4" rx="2" /></svg>
               </div>
               <div className="kpi-content">
                  <span className="kpi-value">{orders.length}</span>
                  <span className="kpi-label">Total Órdenes</span>
               </div>
            </div>
            <div className="kpi-card kpi-orange">
               <div className="kpi-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
               </div>
               <div className="kpi-content">
                  <span className="kpi-value">{activeOrders}</span>
                  <span className="kpi-label">Órdenes Activas</span>
               </div>
            </div>
            <div className="kpi-card kpi-green">
               <div className="kpi-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
               </div>
               <div className="kpi-content">
                  <span className="kpi-value">${totalRevenue.toLocaleString()}</span>
                  <span className="kpi-label">Ventas Totales</span>
               </div>
            </div>
         </div>

         {/* Status filters */}
         <div className="orders-filters">
            <button
               className={`filter-btn ${filterStatus === "Todos" ? "active" : ""}`}
               onClick={() => setFilterStatus("Todos")}
            >
               Todos ({orders.length})
            </button>
            {allStatuses.map((s) => {
               const count = orders.filter((o) => o.status === s).length;
               return (
                  <button
                     key={s}
                     className={`filter-btn ${filterStatus === s ? "active" : ""}`}
                     onClick={() => setFilterStatus(s)}
                  >
                     {statusIcons[s]} {s} ({count})
                  </button>
               );
            })}
         </div>

         {/* Orders table */}
         <div className="orders-table-container">
            <table className="orders-table">
               <thead>
                  <tr>
                     <th>ID</th>
                     <th>Mesa</th>
                     <th>Platillos</th>
                     <th>Total</th>
                     <th>Hora</th>
                     <th>Estado</th>
                     <th>Acciones</th>
                  </tr>
               </thead>
               <tbody>
                  {filteredOrders.map((order) => (
                     <React.Fragment key={order.id}>
                        <tr
                           className={`order-row ${expandedOrder === order.id ? "expanded" : ""}`}
                           onClick={() =>
                              setExpandedOrder(expandedOrder === order.id ? null : order.id)
                           }
                        >
                           <td className="order-id">{order.id}</td>
                           <td>
                              <span className="table-number">
                                 🪑 {order.tableNumber}
                              </span>
                           </td>
                           <td>
                              <span className="items-count">
                                 {order.items.reduce((a, i) => a + i.quantity, 0)} items
                              </span>
                           </td>
                           <td className="order-total">${order.total.toLocaleString()}</td>
                           <td className="order-time">{formatTime(order.createdAt)}</td>
                           <td>
                              <span className={`status-badge ${statusColors[order.status]}`}>
                                 {statusIcons[order.status]} {order.status}
                              </span>
                           </td>
                           <td className="actions-cell" onClick={(e) => e.stopPropagation()}>
                              <select
                                 className="status-select"
                                 value={order.status}
                                 onChange={(e) =>
                                    onUpdateStatus(order.id, e.target.value as OrderStatus)
                                 }
                              >
                                 {allStatuses.map((s) => (
                                    <option key={s} value={s}>
                                       {s}
                                    </option>
                                 ))}
                              </select>
                              <button
                                 className="delete-btn"
                                 onClick={() => onDeleteOrder(order.id)}
                                 title="Eliminar orden"
                              >
                                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="3 6 5 6 21 6" />
                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                 </svg>
                              </button>
                           </td>
                        </tr>
                        {expandedOrder === order.id && (
                           <tr className="order-details-row">
                              <td colSpan={7}>
                                 <div className="order-details">
                                    <h4>Detalle de la orden {order.id}</h4>
                                    <div className="order-items-list">
                                       {order.items.map((item, i) => (
                                          <div key={i} className="order-item-detail">
                                             <span className="item-name">
                                                {item.menuItem.name}
                                             </span>
                                             <span className="item-qty">x{item.quantity}</span>
                                             <span className="item-price">
                                                ${(item.menuItem.price * item.quantity).toFixed(2)}
                                             </span>
                                          </div>
                                       ))}
                                    </div>
                                    <div className="order-detail-total">
                                       <span>Total:</span>
                                       <span>${order.total.toLocaleString()}</span>
                                    </div>
                                 </div>
                              </td>
                           </tr>
                        )}
                     </React.Fragment>
                  ))}
               </tbody>
            </table>
         </div>

         {filteredOrders.length === 0 && (
            <div className="empty-state">
               <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.3">
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="2" />
               </svg>
               <p>No hay órdenes con el filtro seleccionado</p>
            </div>
         )}
      </div>
   );
}
