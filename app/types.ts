// ==================== MENU TYPES ====================
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  available: boolean;
}

export type MenuCategory = 
  | "Entradas"
  | "Platos Fuertes"
  | "Ensaladas"
  | "Postres"
  | "Bebidas";

// ==================== ORDER TYPES ====================
export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
  notes?: string;
}

export interface Order {
  id: string;
  tableNumber: number;
  items: OrderItem[];
  status: OrderStatus;
  createdAt: Date;
  total: number;
  customerName?: string;
}

export type OrderStatus = 
  | "Pendiente"
  | "En Preparación"
  | "Listo"
  | "Entregado"
  | "Cancelado";

// ==================== EXPENSE TYPES ====================
export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: ExpenseCategory;
  date: Date;
  notes?: string;
}

export type ExpenseCategory =
  | "Ingredientes"
  | "Personal"
  | "Servicios"
  | "Mantenimiento"
  | "Marketing"
  | "Otro";

// ==================== REPORT TYPES ====================
export interface DailySummary {
  date: string;
  totalSales: number;
  totalExpenses: number;
  ordersCount: number;
  profit: number;
}
