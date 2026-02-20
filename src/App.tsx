/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Home, 
  FileText, 
  Plus, 
  BarChart3, 
  User, 
  Bell, 
  ChevronRight, 
  ChevronLeft,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Camera,
  Upload,
  Calendar,
  MoreVertical,
  Download,
  LogOut,
  Shield,
  Users,
  Settings,
  Ban,
  ArrowRight,
  RotateCw,
  Maximize2
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn, View, Expense, MOCK_EXPENSES } from './types';

// --- Components ---

const BottomNav = ({ currentView, setView }: { currentView: View, setView: (v: View) => void }) => {
  const navItems = [
    { id: 'inicio', icon: Home, label: 'Inicio' },
    { id: 'gastos', icon: FileText, label: 'Gastos' },
    { id: 'nuevo', icon: Plus, label: 'Nuevo', isCenter: true },
    { id: 'indicadores', icon: BarChart3, label: 'Indicadores' },
    { id: 'perfil', icon: User, label: 'Perfil' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#1a1a1a] text-white h-20 flex items-center justify-around px-4 bottom-nav-shadow z-50">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setView(item.id as View)}
          className={cn(
            "flex flex-col items-center justify-center transition-all duration-200",
            item.isCenter ? "relative -top-6" : "",
            currentView === item.id ? "text-blue-500" : "text-gray-400"
          )}
        >
          {item.isCenter ? (
            <div className="bg-blue-600 p-4 rounded-full border-4 border-[#1a1a1a] shadow-lg">
              <item.icon size={28} className="text-white" />
            </div>
          ) : (
            <item.icon size={24} />
          )}
          <span className={cn("text-[10px] mt-1 font-medium", item.isCenter ? "mt-7" : "")}>
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
};

// --- Views ---

const LoginView = ({ onLogin }: { onLogin: () => void }) => {
  return (
    <div className="min-h-screen bg-gradient-brand flex flex-col items-center justify-center px-8 text-white">
      <div className="w-32 h-32 bg-black/20 rounded-full flex items-center justify-center mb-12 border-4 border-white/20">
        <User size={64} className="text-white" />
      </div>
      
      <div className="w-full space-y-4 max-w-sm">
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-black" size={20} />
          <input 
            type="text" 
            placeholder="Username" 
            className="w-full bg-white/20 border-2 border-black rounded-full py-3 pl-12 pr-4 text-black placeholder-black/70 focus:outline-none"
          />
        </div>
        <div className="relative">
          <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-black" size={20} />
          <input 
            type="password" 
            placeholder="••••••••••••••••" 
            className="w-full bg-white/20 border-2 border-black rounded-full py-3 pl-12 pr-4 text-black placeholder-black/70 focus:outline-none"
          />
        </div>
        
        <button className="w-full text-center text-sm font-medium text-black mt-2">
          ¿Olvidaste tu contraseña?
        </button>
        
        <div className="flex justify-center gap-6 py-8">
          <button className="w-14 h-14 bg-green-400 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-2xl font-bold">G+</span>
          </button>
          <button className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-2xl font-bold">f</span>
          </button>
        </div>
        
        <button 
          onClick={onLogin}
          className="w-full bg-blue-800 text-white rounded-full py-4 text-lg font-semibold shadow-xl hover:bg-blue-900 transition-colors"
        >
          Inicio de sesion
        </button>
      </div>
    </div>
  );
};

const InicioView = ({ setView }: { setView: (v: View) => void }) => {
  return (
    <div className="pb-24 pt-6 px-4 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            Hola, Admin
            <span className="text-[10px] bg-gray-200 px-2 py-0.5 rounded uppercase font-bold text-gray-600">Admin</span>
          </h1>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            <Calendar size={14} /> Vie 13 Feb 2026
          </p>
        </div>
        <button className="p-2 bg-gray-100 rounded-lg">
          <Bell size={20} />
        </button>
      </header>

      <div className="bg-green-400/20 rounded-lg p-1 flex gap-1">
        <button className="flex-1 py-1 text-xs font-bold bg-white rounded shadow-sm">Admin</button>
        <button className="flex-1 py-1 text-xs font-bold text-gray-500">Jefe</button>
      </div>

      <div className="bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-lg font-bold mb-1">Estado de caja</h2>
          <p className="text-xs opacity-90">Saldo disponible</p>
          <p className="text-3xl font-bold mt-1">219,5 US$</p>
          
          <div className="mt-4">
            <div className="flex justify-between text-xs mb-1">
              <span>Progreso diario</span>
              <span>85 %</span>
            </div>
            <div className="h-2 bg-white/30 rounded-full overflow-hidden">
              <div className="h-full bg-white w-[85%] rounded-full"></div>
            </div>
          </div>
          
          <div className="mt-4 flex justify-between text-xs border-t border-white/20 pt-3">
            <div>
              <p className="opacity-70">Límite diario</p>
              <p className="font-bold">1500 US$</p>
            </div>
            <div className="text-right">
              <p className="opacity-70">Usado hoy</p>
              <p className="font-bold">1280,5 US$</p>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-3">
        <h3 className="text-xl font-bold">Alertas Urgentes</h3>
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl flex gap-3">
          <AlertTriangle className="text-red-500 shrink-0" size={24} />
          <div>
            <p className="text-red-800 font-bold text-sm">3 gastos pendientes requieren atención inmediata</p>
            <p className="text-red-600 text-xs mt-0.5">Hace 15 min</p>
          </div>
        </div>
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-xl flex gap-3">
          <Clock className="text-yellow-500 shrink-0" size={24} />
          <div>
            <p className="text-yellow-800 font-bold text-sm">Límite diario al 85% (1,280 de 1500)</p>
            <p className="text-yellow-600 text-xs mt-0.5">Hace 1 hora</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-bold">Resumen de hoy</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase">Gastos del día</p>
              <p className="text-2xl font-bold mt-1">1,280 $</p>
              <p className="text-[10px] text-gray-400 mt-1">De $1,500 límite</p>
            </div>
            <div className="self-end mt-2">
              <div className="bg-gray-100 p-2 rounded-lg">
                <FileText size={20} className="text-gray-400" />
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase">Pendientes</p>
              <p className="text-2xl font-bold mt-1">3</p>
              <p className="text-[10px] text-gray-400 mt-1">2 urgentes</p>
            </div>
            <div className="self-end mt-2">
              <div className="bg-yellow-100 p-2 rounded-lg">
                <Clock size={20} className="text-yellow-500" />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase">Aprobados</p>
              <p className="text-2xl font-bold mt-1">12</p>
              <p className="text-[10px] text-gray-400 mt-1">Hoy</p>
            </div>
            <div className="self-end mt-2">
              <div className="bg-green-100 p-2 rounded-lg">
                <CheckCircle2 size={20} className="text-green-500" />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase">Rechazados</p>
              <p className="text-2xl font-bold mt-1">2</p>
              <p className="text-[10px] text-gray-400 mt-1">Requieren seguimiento</p>
            </div>
            <div className="self-end mt-2">
              <div className="bg-red-100 p-2 rounded-lg">
                <XCircle size={20} className="text-red-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="flex justify-end">
        <button className="text-blue-600 font-bold flex items-center gap-1 text-sm">
          Ver todos <ChevronRight size={16} />
        </button>
      </div>

      <button 
        onClick={() => setView('cierre')}
        className="w-full bg-blue-600 text-white rounded-xl py-4 font-bold text-lg shadow-lg shadow-blue-200"
      >
        Cierre de hoy
      </button>
    </div>
  );
};

const GastosView = ({ setView, onSelectExpense }: { setView: (v: View) => void, onSelectExpense: (e: Expense) => void }) => {
  const [filter, setFilter] = useState<'riesgo' | 'pendientes' | 'aprobados'>('riesgo');

  return (
    <div className="pb-24">
      <div className="bg-[#0a0f14] text-white p-6 pt-12 flex items-center gap-4">
        <button onClick={() => setView('inicio')}><ChevronLeft size={24} /></button>
        <h1 className="text-xl font-bold uppercase tracking-widest">Para Revisar</h1>
      </div>

      <div className="p-4 space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-bold text-gray-600">Filtro activos</p>
          <div className="flex gap-2">
            <button 
              onClick={() => setFilter('riesgo')}
              className={cn("px-4 py-1.5 rounded-lg text-sm font-bold", filter === 'riesgo' ? "bg-red-500 text-white" : "bg-red-100 text-red-500")}
            >
              Riesgo
            </button>
            <button 
              onClick={() => setFilter('pendientes')}
              className={cn("px-4 py-1.5 rounded-lg text-sm font-bold", filter === 'pendientes' ? "bg-yellow-500 text-white" : "bg-yellow-100 text-yellow-600")}
            >
              Pendientes
            </button>
            <button 
              onClick={() => setFilter('aprobados')}
              className={cn("px-4 py-1.5 rounded-lg text-sm font-bold", filter === 'aprobados' ? "bg-green-500 text-white" : "bg-green-100 text-green-600")}
            >
              Aprobados
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {MOCK_EXPENSES.map((expense) => (
            <div 
              key={expense.id}
              onClick={() => onSelectExpense(expense)}
              className={cn(
                "bg-white rounded-2xl p-4 border-l-8 shadow-sm relative",
                expense.status === 'pendiente' ? "border-yellow-500" : "border-green-500"
              )}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-lg">{expense.description}</h4>
                  <p className="text-xs text-gray-500">{expense.user}</p>
                </div>
                {expense.hasAlert && (
                  <AlertTriangle className="text-red-500" size={20} />
                )}
                {expense.status === 'aprobado' && (
                  <CheckCircle2 className="text-green-500" size={24} />
                )}
              </div>
              
              <div className="mt-2">
                <p className="text-2xl font-bold">{expense.amount.toLocaleString()} $</p>
                <p className="text-xs text-gray-400">{expense.category} {expense.date}</p>
              </div>

              {expense.status === 'pendiente' && (
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 py-1.5 border border-green-500 text-green-500 rounded-lg text-xs font-bold">Aprobar</button>
                  <button className="flex-1 py-1.5 border border-red-500 text-red-500 rounded-lg text-xs font-bold">Rechazar</button>
                </div>
              )}
              
              <Clock className="absolute top-4 right-4 text-gray-300" size={20} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const NuevoGastoView = ({ setView }: { setView: (v: View) => void }) => {
  return (
    <div className="pb-24">
      <div className="p-6 pt-12 flex items-center gap-4">
        <button onClick={() => setView('inicio')}><ChevronLeft size={24} /></button>
        <h1 className="text-2xl font-black uppercase tracking-tight">Registrar Gasto</h1>
      </div>
      <p className="px-6 text-gray-500 -mt-4 mb-6">Complete los datos del comprobante</p>

      <div className="px-6 space-y-6">
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 border-dashed">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-emerald-400 p-2 rounded-lg text-white">
              <Camera size={20} />
            </div>
            <div>
              <h4 className="font-bold text-emerald-900">Comprobante</h4>
              <p className="text-[10px] text-emerald-700">Adjunta una fotografía clara y legible del recibo o boleta</p>
            </div>
          </div>
          
          <div className="bg-white border-2 border-emerald-200 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center">
            <Upload className="text-emerald-400 mb-2" size={32} />
            <p className="font-bold text-sm">Seleccionar archivo</p>
            <p className="text-[10px] text-gray-400">JPG, PNG o PDF Máx. 5MB</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="text-red-500" size={20} />
            <h3 className="font-bold text-lg">Datos requeridos</h3>
          </div>
          <p className="text-xs text-gray-400 -mt-3">Campo obligatorio para el registro</p>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-bold text-gray-700">Descripción del gasto *</label>
              <input type="text" placeholder="Ejemplo: Compra de útiles de oficina para el equipo" className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-bold text-gray-700">Código o serie del comprobante *</label>
              <input type="text" placeholder="Ejemplo: B001-00123456" className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-bold text-gray-700">Monto total (S/) *</label>
              <input type="number" placeholder="0.00" className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-bold text-gray-700">Fecha del gasto *</label>
              <div className="relative">
                <input type="text" placeholder="13/02/2026" className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500" size={20} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const IndicadoresView = () => {
  const data = [
    { name: 'Manten.', value: 5800 },
    { name: 'Operac.', value: 4200 },
    { name: 'Ventas', value: 3500 },
    { name: 'Logist.', value: 2800 },
    { name: 'Admin.', value: 1800 },
  ];

  return (
    <div className="pb-24">
      <div className="bg-[#0a0f14] text-white p-8 pt-12">
        <h1 className="text-2xl font-bold uppercase tracking-widest">Indicadores</h1>
        <p className="text-gray-400 text-sm mt-1">Control y patrones de caja chica</p>
      </div>

      <div className="p-4 space-y-6">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['Semana', 'Mes', '3 meses', 'Año'].map((t, i) => (
            <button key={t} className={cn("px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap shadow-sm", i === 1 ? "bg-slate-700 text-white" : "bg-gray-100 text-gray-600")}>
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-[10px] font-bold text-gray-400 uppercase">Total gastado</p>
            <p className="text-xl font-bold mt-1">$125,400</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-[10px] font-bold text-gray-400 uppercase">N° de gastos</p>
            <p className="text-xl font-bold mt-1">214</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-[10px] font-bold text-gray-400 uppercase">Promedio</p>
            <p className="text-xl font-bold mt-1">$58</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-[10px] font-bold text-gray-400 uppercase">Observados</p>
            <p className="text-xl font-bold mt-1">14</p>
            <p className="text-[10px] text-gray-400">6.5%</p>
          </div>
        </div>

        <section className="space-y-4">
          <h3 className="text-lg font-bold">Gasto por Área</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b'}} />
                <YAxis hide />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill="#d1d5db" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="bg-gray-50 -mx-4 p-4 space-y-4">
          <h3 className="text-lg font-bold">Artículos más repetidos</h3>
          <p className="text-xs text-gray-400 -mt-3">Detecta compras repetitivas por artículo o área</p>
          
          <div className="bg-white rounded-2xl p-4 space-y-4 shadow-sm">
            {[
              { name: 'Martillo', count: 9, area: 'Mantenimiento' },
              { name: 'Taxi', count: 8, area: 'Ventas' },
              { name: 'Tornillos', count: 7, area: 'Mantenimiento' },
              { name: 'Cable UTP', count: 6, area: 'Operaciones' },
              { name: 'Router', count: 5, area: 'Operaciones' },
            ].map((item) => (
              <div key={item.name} className="flex justify-between items-center border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                <div>
                  <p className="font-bold text-sm">{item.name}</p>
                  <p className="text-[10px] text-gray-400">{item.count} veces - {item.area}</p>
                </div>
                <button className="text-[10px] font-bold text-gray-400">Ver &gt;</button>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-bold">Alertas de Patron</h3>
          <div className="bg-red-50 rounded-xl p-4 space-y-3 border border-red-100">
            <div className="flex justify-between items-center border-b border-red-200 pb-2">
              <p className="text-xs font-medium text-red-900">Martillo: 3 compras en 30 días (Mantenimiento)</p>
              <button className="text-[10px] font-bold text-red-500 uppercase">Revisar</button>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-xs font-medium text-red-900">Taxi: 8 registros esta semana (Ventas)</p>
              <button className="text-[10px] font-bold text-red-500 uppercase">Revisar</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

const PerfilView = ({ onLogout }: { onLogout: () => void }) => {
  return (
    <div className="min-h-screen bg-gradient-brand pb-24 px-6 pt-12 text-white flex flex-col items-center">
      <div className="w-40 h-40 rounded-full border-4 border-black overflow-hidden mb-12 shadow-2xl">
        <img 
          src="https://picsum.photos/seed/admin/400/400" 
          alt="Admin" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="w-full max-w-sm space-y-6">
        <div className="bg-white/20 border-2 border-black rounded-xl p-4 flex items-center gap-4 shadow-lg">
          <User size={24} className="text-black" />
          <span className="text-xl font-bold text-black">Administrador</span>
        </div>
        
        <div className="space-y-3">
          <button className="w-full bg-green-600 border-2 border-black rounded-xl py-4 font-bold text-black shadow-lg hover:bg-green-700 transition-colors">
            Usuarios
          </button>
          <button className="w-full bg-green-600 border-2 border-black rounded-xl py-4 font-bold text-black shadow-lg hover:bg-green-700 transition-colors">
            Politicas
          </button>
          <button className="w-full bg-green-600 border-2 border-black rounded-xl py-4 font-bold text-black shadow-lg hover:bg-green-700 transition-colors">
            Lista negra de proveedores
          </button>
        </div>
        
        <button 
          onClick={onLogout}
          className="w-full mt-12 flex items-center justify-center gap-2 text-black font-bold py-4 bg-red-400/30 rounded-xl border-2 border-black/20"
        >
          <LogOut size={20} /> Cerrar Sesión
        </button>
      </div>
    </div>
  );
};

const DetalleGastoView = ({ expense, onClose, onAction }: { expense: Expense, onClose: () => void, onAction: (status: 'aprobado' | 'rechazado') => void }) => {
  return (
    <div className="fixed inset-0 bg-white z-[60] overflow-y-auto pb-24">
      <div className="bg-emerald-400 p-4 pt-12 flex items-center justify-between text-black">
        <button onClick={onClose}><ChevronLeft size={24} /></button>
        <h2 className="text-xl font-black uppercase">Detalle de Gasto</h2>
        <button onClick={onClose}><XCircle size={24} /></button>
      </div>

      <div className="p-4 space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <span className="bg-orange-400 text-black px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              <div className="w-2 h-2 bg-black rounded-full" /> Pendiente
            </span>
            <span className="bg-cyan-400 text-black px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              <div className="w-2 h-2 bg-black rounded-full" /> Mantenimiento
            </span>
          </div>
        </div>

        <div className="flex justify-between items-end">
          <div>
            <p className="text-2xl font-black">S/. {expense.amount.toFixed(2)}</p>
            <p className="text-xs font-bold flex items-center gap-1 mt-1">
              <div className="w-2 h-2 bg-black rounded-full" /> Mantenimiento
            </p>
          </div>
          <div className="flex items-center gap-2">
            <p className="text-xs font-bold">Comprobante :</p>
            <div className="bg-gray-200 p-1 rounded">
              <FileText size={20} />
            </div>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden shadow-lg border-2 border-gray-100">
          <img 
            src="https://picsum.photos/seed/receipt/800/400" 
            alt="Comprobante" 
            className="w-full h-48 object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="bg-gray-800 text-white p-2 flex justify-around text-[10px] font-bold">
            <button className="flex items-center gap-1"><Maximize2 size={12} /> Zoom</button>
            <button className="flex items-center gap-1"><RotateCw size={12} /> Rotar</button>
            <button className="flex items-center gap-1"><User size={12} /> Ver original</button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="bg-red-600 text-white px-4 py-1 rounded-r-full w-fit font-black italic text-sm">ALTO</div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold border-b border-gray-200 py-1">
              <AlertTriangle size={16} className="text-red-600" />
              <span>Posible duplicidad (Hace 5 días)</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold border-b border-gray-200 py-1">
              <AlertTriangle size={16} className="text-yellow-500" />
              <span>Compra recurrente (4 veces en 30 días)</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold border-b border-gray-200 py-1">
              <AlertTriangle size={16} className="text-yellow-500" />
              <span>Fuera de política (&gt; S/.100)</span>
            </div>
          </div>
          <button className="text-blue-600 text-xs font-bold w-full text-center mt-1">Ver todas las alertas &gt;</button>
        </div>

        <section className="space-y-2">
          <h3 className="bg-gray-400 text-black px-4 py-1 font-black uppercase text-sm">Datos del Gasto</h3>
          <div className="text-xs space-y-2 px-2">
            <div className="flex justify-between border-b border-gray-100 pb-1">
              <span className="text-gray-500">Solicitante:</span>
              <span className="font-bold">{expense.user}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-1">
              <span className="text-gray-500">Área:</span>
              <span className="font-bold">{expense.area}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-1">
              <span className="text-gray-500">Categoría:</span>
              <span className="font-bold">{expense.category}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-1">
              <span className="text-gray-500">Método:</span>
              <span className="font-bold">Compra de conectores RJ45 + canaleta</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Monto registrado:</span>
              <div className="flex items-center gap-2">
                <span className="font-bold">S/.{expense.amount.toFixed(2)}</span>
                <button className="text-blue-600 font-bold">Ver más &gt;</button>
              </div>
            </div>
            <div className="flex justify-between items-center bg-gray-100 p-2 rounded">
              <span className="text-gray-500">Monto del comprobante:</span>
              <div className="flex items-center gap-2">
                <span className="font-bold">S/.{expense.amount.toFixed(2)}</span>
                <CheckCircle2 size={16} className="text-green-500" />
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-2">
          <h3 className="bg-gray-400 text-black px-4 py-1 font-black uppercase text-sm">Historial</h3>
          <div className="text-[10px] space-y-1 px-2">
            {[
              { date: '05 Feb', user: 'Juan Ferrari', amount: 100, status: 'Aprobado' },
              { date: '28 Ene', user: 'Carla Ruiz', amount: 95, status: 'Aprobado' },
              { date: '20 Ene', user: 'Juan Ferrari', amount: 130, status: 'Observado', alert: true },
              { date: '18 Ene', user: 'Carla Ruiz', amount: 95, status: 'Aprobado' },
            ].map((h, i) => (
              <div key={i} className="flex justify-between items-center border-b border-gray-100 pb-1">
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">{h.date}</span>
                  <ChevronRight size={10} className="text-black" />
                  <span className="font-bold">{h.user}</span>
                  <span className="font-black italic">● S/.{h.amount}</span>
                </div>
                <div className="flex items-center gap-2">
                  {h.alert && <AlertTriangle size={12} className="text-yellow-500" />}
                  <span className={cn("font-bold", h.status === 'Aprobado' ? "text-green-600" : "text-yellow-600")}>{h.status}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-[#1a1a1a] p-4 flex gap-2 z-[70]">
        <button className="flex-1 bg-white/10 border border-white/20 text-white rounded-lg py-3 text-xs font-bold">Solicitar comentario</button>
        <button className="flex-1 bg-white/10 border border-white/20 text-white rounded-lg py-3 text-xs font-bold">Subir nueva foto</button>
        <button className="bg-emerald-500 p-3 rounded-lg text-black"><Plus size={24} /></button>
      </div>
      
      <div className="fixed bottom-24 left-4 right-4 flex gap-4 z-[70]">
        <button 
          onClick={() => onAction('aprobado')}
          className="flex-1 bg-green-500 text-white font-bold py-4 rounded-xl shadow-lg"
        >
          Aprobar
        </button>
        <button 
          onClick={() => onAction('rechazado')}
          className="flex-1 bg-red-500 text-white font-bold py-4 rounded-xl shadow-lg"
        >
          Rechazar
        </button>
      </div>
    </div>
  );
};

const ResultadoView = ({ type, onContinue }: { type: 'aprobado' | 'rechazado', onContinue: () => void }) => {
  return (
    <div className="fixed inset-0 bg-gradient-brand z-[100] flex flex-col items-center justify-center p-8 text-white">
      <div className="w-full max-w-xs space-y-8 flex flex-col items-center">
        <div className={cn(
          "px-8 py-4 rounded-full text-xl font-bold shadow-xl",
          type === 'aprobado' ? "bg-blue-800" : "bg-red-800"
        )}>
          {type === 'aprobado' ? 'Se aprobo el gasto' : 'Se rechazo el gasto'}
        </div>
        
        {type === 'rechazado' && (
          <h2 className="text-4xl font-bold text-red-900/50 text-center">Pasa a revisión</h2>
        )}
        
        <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-3xl p-8 w-full text-center shadow-2xl">
          <h3 className="text-black font-bold text-xl mb-1">Suministros de oficina</h3>
          <p className="text-black/60 text-sm">Carlos Bazan</p>
          <p className="text-black text-4xl font-black my-4">1,280 $</p>
          <p className="text-black/60 text-sm">Papeleria 13/02/2026</p>
        </div>
        
        <button 
          onClick={onContinue}
          className="w-full bg-blue-800 py-5 rounded-3xl text-xl font-bold shadow-2xl hover:bg-blue-900 transition-all"
        >
          Continuar
        </button>
      </div>
    </div>
  );
};

const CierreView = ({ setView }: { setView: (v: View) => void }) => {
  const [step, setStep] = useState<'summary' | 'generating' | 'done'>('summary');

  if (step === 'generating') {
    return (
      <div className="fixed inset-0 bg-gradient-brand z-[100] flex flex-col items-center justify-center text-white">
        <button className="bg-blue-800 px-12 py-4 rounded-3xl text-xl font-bold shadow-2xl animate-pulse">
          Generando Cierre
        </button>
      </div>
    );
  }

  if (step === 'done') {
    return (
      <div className="fixed inset-0 bg-gradient-brand z-[100] flex flex-col items-center justify-center p-8 text-white space-y-6">
        <button className="w-full max-w-xs bg-blue-800 py-5 rounded-3xl text-xl font-bold shadow-2xl">
          Descargar EXCEL
        </button>
        <button 
          onClick={() => setView('inicio')}
          className="w-full max-w-xs bg-blue-800 py-5 rounded-3xl text-xl font-bold shadow-2xl"
        >
          Continuar
        </button>
      </div>
    );
  }

  return (
    <div className="pb-24 pt-12 px-6 space-y-8">
      <div className="flex items-center justify-between">
        <button onClick={() => setView('inicio')} className="p-2 bg-gray-100 rounded-full"><ChevronLeft size={20} /></button>
        <div className="text-center">
          <p className="text-xs text-gray-400 font-bold uppercase">viernes</p>
          <h1 className="text-xl font-bold">13 de febrero, 2026</h1>
        </div>
        <button className="p-2 bg-gray-100 rounded-full"><ChevronRight size={20} /></button>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Resumen del día</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
              <CheckCircle2 size={20} />
            </div>
            <p className="text-xs text-gray-400 font-bold">Aprobados</p>
            <p className="text-2xl font-bold">24</p>
            <p className="text-xs font-bold">$125,400</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
              <span className="font-bold">$</span>
            </div>
            <p className="text-xs text-gray-400 font-bold">Pagados</p>
            <p className="text-2xl font-bold">18</p>
            <p className="text-xs font-bold">$89,700</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2">
            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600">
              <AlertTriangle size={20} />
            </div>
            <p className="text-xs text-gray-400 font-bold">Observados</p>
            <p className="text-2xl font-bold">5</p>
            <p className="text-xs font-bold">$15,300</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2">
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
              <Clock size={20} />
            </div>
            <p className="text-xs text-gray-400 font-bold">Pendientes</p>
            <p className="text-2xl font-bold">12</p>
            <p className="text-xs font-bold">$42,100</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h3 className="text-lg font-bold">Detalle por estado</h3>
          <p className="text-[10px] text-gray-400 font-bold">Últimos movimientos</p>
        </div>
        
        <div className="space-y-3">
          {[
            { title: 'Pago proveedores materiales', amount: 15400, time: '14:30', status: 'Pagado', cat: 'Compras' },
            { title: 'Pago proveedores materiales', amount: 15400, time: '14:30', status: 'Pagado', cat: 'Compras' },
            { title: 'Factura servicios externos', amount: 8500, time: '12:00', status: 'Observado', cat: 'Operaciones' },
            { title: 'Anticipo proyecto nuevo', amount: 12000, time: '11:45', status: 'Pendiente', cat: 'Proyectos' },
          ].map((item, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex justify-between items-center">
              <div className="space-y-2">
                <p className="font-bold text-sm">{item.title}</p>
                <div className="flex gap-2">
                  <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-[10px] font-bold">{item.cat}</span>
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold",
                    item.status === 'Pagado' ? "bg-blue-50 text-blue-500" : 
                    item.status === 'Observado' ? "bg-orange-50 text-orange-500" : "bg-gray-50 text-gray-500"
                  )}>{item.status}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-sm">${item.amount.toLocaleString()}</p>
                <p className="text-[10px] text-gray-400 mt-1">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <button 
        onClick={() => {
          setStep('generating');
          setTimeout(() => setStep('done'), 2000);
        }}
        className="w-full bg-blue-600 text-white rounded-xl py-4 font-bold text-lg shadow-lg shadow-blue-200"
      >
        Generar Cierre
      </button>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<View>('login');
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [resultado, setResultado] = useState<'aprobado' | 'rechazado' | null>(null);

  const handleLogin = () => setView('inicio');
  const handleLogout = () => setView('login');

  const handleSelectExpense = (e: Expense) => {
    setSelectedExpense(e);
    setView('detalle');
  };

  const handleExpenseAction = (status: 'aprobado' | 'rechazado') => {
    setResultado(status);
    setView('resultado');
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen relative shadow-2xl overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="min-h-screen"
        >
          {view === 'login' && <LoginView onLogin={handleLogin} />}
          {view === 'inicio' && <InicioView setView={setView} />}
          {view === 'gastos' && <GastosView setView={setView} onSelectExpense={handleSelectExpense} />}
          {view === 'nuevo' && <NuevoGastoView setView={setView} />}
          {view === 'indicadores' && <IndicadoresView />}
          {view === 'perfil' && <PerfilView onLogout={handleLogout} />}
          {view === 'detalle' && selectedExpense && (
            <DetalleGastoView 
              expense={selectedExpense} 
              onClose={() => setView('gastos')} 
              onAction={handleExpenseAction}
            />
          )}
          {view === 'resultado' && resultado && (
            <ResultadoView 
              type={resultado} 
              onContinue={() => setView('gastos')} 
            />
          )}
          {view === 'cierre' && <CierreView setView={setView} />}
        </motion.div>
      </AnimatePresence>

      {view !== 'login' && view !== 'detalle' && view !== 'resultado' && (
        <BottomNav currentView={view} setView={setView} />
      )}
    </div>
  );
}
