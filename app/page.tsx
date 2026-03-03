"use client";

import React, { useState, useCallback } from "react";
import Sidebar from "./components/Sidebar";
import MenuSection from "./components/MenuSection";
import OrdersSection from "./components/OrdersSection";
import ExpensesSection from "./components/ExpensesSection";
import OrderCart from "./components/OrderCart";
import { menuItems, initialOrders, initialExpenses } from "./data";
import {
  MenuItem,
  Order,
  OrderItem,
  OrderStatus,
  Expense,
} from "./types";

type ActiveSection = "menu" | "orders" | "expenses";

export default function Home() {
  const [activeSection, setActiveSection] = useState<ActiveSection>("menu");
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);

  // Cart state
  const [cartItems, setCartItems] = useState<OrderItem[]>([]);
  const [tableNumber, setTableNumber] = useState(1);
  const [orderCounter, setOrderCounter] = useState(6);

  // Toast state
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  const showToast = useCallback((message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // Menu handlers
  const handleAddToCart = useCallback(
    (item: MenuItem, quantity: number) => {
      setCartItems((prev) => {
        const existing = prev.find((ci) => ci.menuItem.id === item.id);
        if (existing) {
          return prev.map((ci) =>
            ci.menuItem.id === item.id
              ? { ...ci, quantity: ci.quantity + quantity }
              : ci
          );
        }
        return [...prev, { menuItem: item, quantity }];
      });
      showToast(`${item.name} x${quantity} agregado a la orden`, "success");
    },
    [showToast]
  );

  const handleCartQuantityChange = useCallback(
    (itemId: string, quantity: number) => {
      setCartItems((prev) =>
        prev.map((ci) =>
          ci.menuItem.id === itemId ? { ...ci, quantity } : ci
        )
      );
    },
    []
  );

  const handleRemoveFromCart = useCallback(
    (itemId: string) => {
      setCartItems((prev) => prev.filter((ci) => ci.menuItem.id !== itemId));
    },
    []
  );

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handlePlaceOrder = useCallback(() => {
    if (cartItems.length === 0) return;

    const total = cartItems.reduce(
      (acc, item) => acc + item.menuItem.price * item.quantity,
      0
    );

    const newOrder: Order = {
      id: `ORD-${String(orderCounter).padStart(3, "0")}`,
      tableNumber,
      items: [...cartItems],
      status: "Pendiente",
      createdAt: new Date(),
      total,
      customerName: `Mesa ${tableNumber}`,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    setOrderCounter((prev) => prev + 1);
    showToast(`Orden ${newOrder.id} creada exitosamente para Mesa ${tableNumber}`, "success");
  }, [cartItems, tableNumber, orderCounter, showToast]);

  // Order handlers
  const handleUpdateOrderStatus = useCallback(
    (orderId: string, newStatus: OrderStatus) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
      showToast(`Orden ${orderId} actualizada a: ${newStatus}`, "info");
    },
    [showToast]
  );

  const handleDeleteOrder = useCallback(
    (orderId: string) => {
      setOrders((prev) => prev.filter((o) => o.id !== orderId));
      showToast(`Orden ${orderId} eliminada`, "error");
    },
    [showToast]
  );

  // Expense handlers
  const handleAddExpense = useCallback(
    (expense: Omit<Expense, "id">) => {
      const newExpense: Expense = {
        ...expense,
        id: `EXP-${String(expenses.length + 1).padStart(3, "0")}`,
      };
      setExpenses((prev) => [newExpense, ...prev]);
      showToast("Gasto registrado exitosamente", "success");
    },
    [expenses.length, showToast]
  );

  const handleDeleteExpense = useCallback(
    (expenseId: string) => {
      setExpenses((prev) => prev.filter((e) => e.id !== expenseId));
      showToast("Gasto eliminado", "error");
    },
    [showToast]
  );

  const pendingOrders = orders.filter(
    (o) => o.status !== "Entregado" && o.status !== "Cancelado"
  ).length;

  return (
    <div className="app-layout">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        ordersCount={pendingOrders}
      />

      <main className="main-content">
        <div className={`section-container ${activeSection === "menu" ? "with-cart" : ""}`}>
          {activeSection === "menu" && (
            <>
              <div className="menu-main">
                <MenuSection
                  menuItems={menuItems}
                  onAddToOrder={handleAddToCart}
                />
              </div>
              <OrderCart
                items={cartItems}
                tableNumber={tableNumber}
                onUpdateQuantity={handleCartQuantityChange}
                onRemoveItem={handleRemoveFromCart}
                onTableChange={setTableNumber}
                onPlaceOrder={handlePlaceOrder}
                onClearCart={handleClearCart}
              />
            </>
          )}
          {activeSection === "orders" && (
            <OrdersSection
              orders={orders}
              onUpdateStatus={handleUpdateOrderStatus}
              onDeleteOrder={handleDeleteOrder}
            />
          )}
          {activeSection === "expenses" && (
            <ExpensesSection
              expenses={expenses}
              orders={orders}
              onAddExpense={handleAddExpense}
              onDeleteExpense={handleDeleteExpense}
            />
          )}
        </div>
      </main>

      {/* Toast notification */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span className="toast-icon">
            {toast.type === "success" && "✓"}
            {toast.type === "error" && "✕"}
            {toast.type === "info" && "ℹ"}
          </span>
          {toast.message}
        </div>
      )}
    </div>
  );
}
