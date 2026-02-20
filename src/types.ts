import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type View = 'login' | 'inicio' | 'gastos' | 'nuevo' | 'indicadores' | 'perfil' | 'detalle' | 'cierre' | 'resultado';

export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
  status: 'pendiente' | 'aprobado' | 'rechazado' | 'observado';
  user: string;
  category: string;
  area: string;
  provider: string;
  hasAlert?: boolean;
  alertType?: 'riesgo' | 'duplicidad' | 'politica';
  receiptUrl?: string;
}

export const MOCK_EXPENSES: Expense[] = [
  {
    id: '1',
    description: 'Suministros de oficina',
    amount: 1280,
    date: '13/02/2026',
    status: 'pendiente',
    user: 'Carlos Bazan',
    category: 'Papeleria',
    area: 'Administración',
    provider: 'Librería El Sol',
    hasAlert: true,
    alertType: 'riesgo'
  },
  {
    id: '2',
    description: 'Repuestos Wi-Fi',
    amount: 128.50,
    date: '13/02/2026',
    status: 'pendiente',
    user: 'Juan Ferrari',
    category: 'Mantenimiento',
    area: 'Sistemas',
    provider: 'Electro Systems S.A.C',
    hasAlert: true,
    alertType: 'duplicidad'
  },
  {
    id: '3',
    description: 'Taxi a oficina',
    amount: 25,
    date: '12/02/2026',
    status: 'aprobado',
    user: 'Carla Ruiz',
    category: 'Transporte',
    area: 'Ventas',
    provider: 'Taxi Express'
  }
];
