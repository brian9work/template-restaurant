"use client";

import React, { useState, useMemo } from "react";
import { Expense, ExpenseCategory, Order, DailySummary } from "../types";

interface ExpensesSectionProps {
   expenses: Expense[];
   orders: Order[];
   onAddExpense: (expense: Omit<Expense, "id">) => void;
   onDeleteExpense: (expenseId: string) => void;
}

const expenseCategoryIcons: Record<ExpenseCategory, string> = {
   "Ingredientes": "🥕",
   "Personal": "👥",
   "Servicios": "💡",
   "Mantenimiento": "🔧",
   "Marketing": "📢",
   "Otro": "📦",
};

const allExpenseCategories: ExpenseCategory[] = [
   "Ingredientes",
   "Personal",
   "Servicios",
   "Mantenimiento",
   "Marketing",
   "Otro",
];

export default function ExpensesSection({
   expenses,
   orders,
   onAddExpense,
   onDeleteExpense,
}: ExpensesSectionProps) {
   const [activeTab, setActiveTab] = useState<"expenses" | "reports">("expenses");
   const [showForm, setShowForm] = useState(false);
   const [filterCategory, setFilterCategory] = useState<ExpenseCategory | "Todos">("Todos");

   // Form state
   const [formData, setFormData] = useState({
      description: "",
      amount: "",
      category: "Ingredientes" as ExpenseCategory,
      notes: "",
   });

   // Calculations
   const totalExpenses = expenses.reduce((acc, e) => acc + e.amount, 0);
   const totalSales = orders
      .filter((o) => o.status !== "Cancelado")
      .reduce((acc, o) => acc + o.total, 0);
   const profit = totalSales - totalExpenses;

   const expensesByCategory = useMemo(() => {
      const map: Record<string, number> = {};
      expenses.forEach((e) => {
         map[e.category] = (map[e.category] || 0) + e.amount;
      });
      return Object.entries(map).sort((a, b) => b[1] - a[1]);
   }, [expenses]);

   const filteredExpenses = expenses.filter(
      (e) => filterCategory === "Todos" || e.category === filterCategory
   );

   const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onAddExpense({
         description: formData.description,
         amount: Number(formData.amount),
         category: formData.category,
         date: new Date(),
         notes: formData.notes || undefined,
      });
      setFormData({ description: "", amount: "", category: "Ingredientes", notes: "" });
      setShowForm(false);
   };

   const formatDate = (date: Date) => {
      return new Date(date).toLocaleDateString("es-MX", {
         day: "2-digit",
         month: "short",
         year: "numeric",
      });
   };

   const maxExpense = expensesByCategory.length > 0 ? expensesByCategory[0][1] : 1;

   return (
      <div className="expenses-section">
         <div className="section-header">
            <div>
               <h1 className="section-title">Gastos y Reportes</h1>
               <p className="section-subtitle">Control financiero del restaurante</p>
            </div>
         </div>

         {/* KPI Cards */}
         <div className="kpi-grid">
            <div className="kpi-card kpi-green">
               <div className="kpi-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                     <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                     <polyline points="17 6 23 6 23 12" />
                  </svg>
               </div>
               <div className="kpi-content">
                  <span className="kpi-value">${totalSales.toLocaleString()}</span>
                  <span className="kpi-label">Ventas Totales</span>
               </div>
            </div>
            <div className="kpi-card kpi-red">
               <div className="kpi-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                     <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
                     <polyline points="17 18 23 18 23 12" />
                  </svg>
               </div>
               <div className="kpi-content">
                  <span className="kpi-value">${totalExpenses.toLocaleString()}</span>
                  <span className="kpi-label">Gastos Totales</span>
               </div>
            </div>
            <div className={`kpi-card ${profit >= 0 ? "kpi-green" : "kpi-red"}`}>
               <div className="kpi-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                     <line x1="12" y1="1" x2="12" y2="23" />
                     <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
               </div>
               <div className="kpi-content">
                  <span className="kpi-value">
                     {profit >= 0 ? "+" : "-"}${Math.abs(profit).toLocaleString()}
                  </span>
                  <span className="kpi-label">{profit >= 0 ? "Ganancia" : "Pérdida"}</span>
               </div>
            </div>
         </div>

         {/* Tab navigation */}
         <div className="expense-tabs">
            <button
               className={`expense-tab ${activeTab === "expenses" ? "active" : ""}`}
               onClick={() => setActiveTab("expenses")}
            >
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                  <line x1="1" y1="10" x2="23" y2="10" />
               </svg>
               Gastos
            </button>
            <button
               className={`expense-tab ${activeTab === "reports" ? "active" : ""}`}
               onClick={() => setActiveTab("reports")}
            >
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 20V10" />
                  <path d="M12 20V4" />
                  <path d="M6 20v-6" />
               </svg>
               Reportes
            </button>
         </div>

         {activeTab === "expenses" && (
            <div className="expenses-content">
               <div className="expenses-toolbar">
                  <div className="expense-filters">
                     <button
                        className={`filter-btn ${filterCategory === "Todos" ? "active" : ""}`}
                        onClick={() => setFilterCategory("Todos")}
                     >
                        Todos
                     </button>
                     {allExpenseCategories.map((cat) => (
                        <button
                           key={cat}
                           className={`filter-btn ${filterCategory === cat ? "active" : ""}`}
                           onClick={() => setFilterCategory(cat)}
                        >
                           {expenseCategoryIcons[cat]} {cat}
                        </button>
                     ))}
                  </div>
                  <button className="add-expense-btn" onClick={() => setShowForm(!showForm)}>
                     {showForm ? (
                        <>
                           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <line x1="18" y1="6" x2="6" y2="18" />
                              <line x1="6" y1="6" x2="18" y2="18" />
                           </svg>
                           Cancelar
                        </>
                     ) : (
                        <>
                           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <line x1="12" y1="5" x2="12" y2="19" />
                              <line x1="5" y1="12" x2="19" y2="12" />
                           </svg>
                           Nuevo Gasto
                        </>
                     )}
                  </button>
               </div>

               {showForm && (
                  <form className="expense-form" onSubmit={handleSubmit}>
                     <div className="form-grid">
                        <div className="form-group">
                           <label>Descripción</label>
                           <input
                              type="text"
                              required
                              placeholder="Ej: Compra de ingredientes"
                              value={formData.description}
                              onChange={(e) =>
                                 setFormData((p) => ({ ...p, description: e.target.value }))
                              }
                           />
                        </div>
                        <div className="form-group">
                           <label>Monto ($)</label>
                           <input
                              type="number"
                              required
                              min="0"
                              step="0.01"
                              placeholder="0.00"
                              value={formData.amount}
                              onChange={(e) =>
                                 setFormData((p) => ({ ...p, amount: e.target.value }))
                              }
                           />
                        </div>
                        <div className="form-group">
                           <label>Categoría</label>
                           <select
                              value={formData.category}
                              onChange={(e) =>
                                 setFormData((p) => ({
                                    ...p,
                                    category: e.target.value as ExpenseCategory,
                                 }))
                              }
                           >
                              {allExpenseCategories.map((cat) => (
                                 <option key={cat} value={cat}>
                                    {expenseCategoryIcons[cat]} {cat}
                                 </option>
                              ))}
                           </select>
                        </div>
                        <div className="form-group">
                           <label>Notas (opcional)</label>
                           <input
                              type="text"
                              placeholder="Detalles adicionales..."
                              value={formData.notes}
                              onChange={(e) =>
                                 setFormData((p) => ({ ...p, notes: e.target.value }))
                              }
                           />
                        </div>
                     </div>
                     <button type="submit" className="submit-expense-btn">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                           <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Registrar Gasto
                     </button>
                  </form>
               )}

               <div className="expenses-table-container">
                  <table className="expenses-table">
                     <thead>
                        <tr>
                           <th>Descripción</th>
                           <th>Categoría</th>
                           <th>Monto</th>
                           <th>Fecha</th>
                           <th>Notas</th>
                           <th>Acciones</th>
                        </tr>
                     </thead>
                     <tbody>
                        {filteredExpenses.map((exp) => (
                           <tr key={exp.id}>
                              <td className="expense-desc">{exp.description}</td>
                              <td>
                                 <span className="expense-category-badge">
                                    {expenseCategoryIcons[exp.category]} {exp.category}
                                 </span>
                              </td>
                              <td className="expense-amount">-${exp.amount.toLocaleString()}</td>
                              <td className="expense-date">{formatDate(exp.date)}</td>
                              <td className="expense-notes">{exp.notes || "—"}</td>
                              <td>
                                 <button
                                    className="delete-btn"
                                    onClick={() => onDeleteExpense(exp.id)}
                                    title="Eliminar gasto"
                                 >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                       <polyline points="3 6 5 6 21 6" />
                                       <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                    </svg>
                                 </button>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>

               {filteredExpenses.length === 0 && (
                  <div className="empty-state">
                     <p>No hay gastos registrados en esta categoría</p>
                  </div>
               )}
            </div>
         )}

         {activeTab === "reports" && (
            <div className="reports-content">
               <div className="reports-grid">
                  {/* Chart: Expenses by Category */}
                  <div className="report-card">
                     <h3 className="report-card-title">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                           <path d="M18 20V10" />
                           <path d="M12 20V4" />
                           <path d="M6 20v-6" />
                        </svg>
                        Gastos por Categoría
                     </h3>
                     <div className="bar-chart">
                        {expensesByCategory.map(([category, amount]) => (
                           <div key={category} className="bar-chart-item">
                              <div className="bar-label">
                                 <span>{expenseCategoryIcons[category as ExpenseCategory]} {category}</span>
                                 <span className="bar-amount">${amount.toLocaleString()}</span>
                              </div>
                              <div className="bar-track">
                                 <div
                                    className="bar-fill"
                                    style={{ width: `${(amount / maxExpense) * 100}%` }}
                                 />
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>

                  {/* Summary Card */}
                  <div className="report-card">
                     <h3 className="report-card-title">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                           <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                           <polyline points="14 2 14 8 20 8" />
                           <line x1="16" y1="13" x2="8" y2="13" />
                           <line x1="16" y1="17" x2="8" y2="17" />
                           <polyline points="10 9 9 9 8 9" />
                        </svg>
                        Resumen Financiero
                     </h3>
                     <div className="summary-items">
                        <div className="summary-item">
                           <span className="summary-icon income">↗</span>
                           <div className="summary-info">
                              <span className="summary-label">Ingresos por Ventas</span>
                              <span className="summary-value income">${totalSales.toLocaleString()}</span>
                           </div>
                        </div>
                        <div className="summary-item">
                           <span className="summary-icon expense">↘</span>
                           <div className="summary-info">
                              <span className="summary-label">Gastos Totales</span>
                              <span className="summary-value expense">${totalExpenses.toLocaleString()}</span>
                           </div>
                        </div>
                        <div className="summary-divider"></div>
                        <div className="summary-item">
                           <span className={`summary-icon ${profit >= 0 ? "income" : "expense"}`}>
                              {profit >= 0 ? "↗" : "↘"}
                           </span>
                           <div className="summary-info">
                              <span className="summary-label">{profit >= 0 ? "Ganancia Neta" : "Pérdida Neta"}</span>
                              <span className={`summary-value ${profit >= 0 ? "income" : "expense"}`}>
                                 {profit >= 0 ? "+" : "-"}${Math.abs(profit).toLocaleString()}
                              </span>
                           </div>
                        </div>
                        <div className="summary-divider"></div>
                        <div className="summary-item">
                           <span className="summary-icon info">📊</span>
                           <div className="summary-info">
                              <span className="summary-label">Margen de Ganancia</span>
                              <span className="summary-value info">
                                 {totalSales > 0 ? ((profit / totalSales) * 100).toFixed(1) : 0}%
                              </span>
                           </div>
                        </div>
                        <div className="summary-item">
                           <span className="summary-icon info">🧾</span>
                           <div className="summary-info">
                              <span className="summary-label">Número de Gastos</span>
                              <span className="summary-value info">{expenses.length}</span>
                           </div>
                        </div>
                        <div className="summary-item">
                           <span className="summary-icon info">📋</span>
                           <div className="summary-info">
                              <span className="summary-label">Órdenes Completadas</span>
                              <span className="summary-value info">
                                 {orders.filter((o) => o.status === "Entregado").length}
                              </span>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Top Selling Items */}
                  <div className="report-card full-width">
                     <h3 className="report-card-title">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                           <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                        Platillos Más Vendidos
                     </h3>
                     <div className="top-items">
                        {(() => {
                           const itemCounts: Record<string, { name: string; count: number; revenue: number }> = {};
                           orders
                              .filter((o) => o.status !== "Cancelado")
                              .forEach((o) =>
                                 o.items.forEach((item) => {
                                    const name = item.menuItem.name;
                                    if (!itemCounts[name]) {
                                       itemCounts[name] = { name, count: 0, revenue: 0 };
                                    }
                                    itemCounts[name].count += item.quantity;
                                    itemCounts[name].revenue += item.menuItem.price * item.quantity;
                                 })
                              );
                           return Object.values(itemCounts)
                              .sort((a, b) => b.count - a.count)
                              .slice(0, 5)
                              .map((item, index) => (
                                 <div key={item.name} className="top-item">
                                    <span className="top-item-rank">#{index + 1}</span>
                                    <span className="top-item-name">{item.name}</span>
                                    <span className="top-item-count">{item.count} vendidos</span>
                                    <span className="top-item-revenue">${item.revenue.toLocaleString()}</span>
                                 </div>
                              ));
                        })()}
                     </div>
                  </div>
               </div>
            </div>
         )}
      </div>
   );
}
