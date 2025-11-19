import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { ProjectBudget } from '../types';
import { DollarSign, Clock, CreditCard, TrendingUp } from 'lucide-react';

interface BudgetViewProps {
  budget: ProjectBudget;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];

const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: currency || 'USD' }).format(amount);
};

export const BudgetView: React.FC<BudgetViewProps> = ({ budget }) => {
  // Aggregate data for the chart by category
  const chartData = budget.items.reduce((acc, item) => {
    const existing = acc.find(x => x.name === item.category);
    if (existing) {
      existing.value += item.totalCost;
    } else {
      acc.push({ name: item.category, value: item.totalCost });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  const totalHours = budget.items.reduce((acc, item) => acc + item.estimatedHours, 0);

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900/60 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-zinc-800/60 hover:border-primary/30 transition-colors group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-primary/10 border border-primary/20 rounded-xl text-primary group-hover:scale-110 transition-transform">
              <DollarSign className="w-6 h-6" />
            </div>
            <span className="text-xs font-medium text-green-400 bg-green-900/20 px-2 py-1 rounded-full border border-green-900/30">+IVA</span>
          </div>
          <div>
            <p className="text-sm text-zinc-500 font-medium mb-1">Presupuesto Estimado</p>
            <h3 className="text-3xl font-bold text-white tracking-tight">{formatCurrency(budget.totalProjectCost, budget.currency)}</h3>
          </div>
        </div>

        <div className="bg-zinc-900/60 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-zinc-800/60 hover:border-blue-500/30 transition-colors group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400 group-hover:scale-110 transition-transform">
              <Clock className="w-6 h-6" />
            </div>
          </div>
          <div>
            <p className="text-sm text-zinc-500 font-medium mb-1">Esfuerzo Total</p>
            <h3 className="text-3xl font-bold text-white tracking-tight">{totalHours} <span className="text-lg text-zinc-600 font-normal">horas</span></h3>
          </div>
        </div>

        <div className="bg-zinc-900/60 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-zinc-800/60 hover:border-purple-500/30 transition-colors group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl text-purple-400 group-hover:scale-110 transition-transform">
              <CreditCard className="w-6 h-6" />
            </div>
          </div>
          <div>
            <p className="text-sm text-zinc-500 font-medium mb-1">Desglose de Items</p>
            <h3 className="text-3xl font-bold text-white tracking-tight">{budget.items.length} <span className="text-lg text-zinc-600 font-normal">partidas</span></h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Table */}
        <div className="lg:col-span-2 bg-zinc-900/60 backdrop-blur-sm rounded-2xl shadow-lg border border-zinc-800/60 overflow-hidden flex flex-col">
          <div className="px-6 py-5 border-b border-zinc-800/60 flex items-center gap-2">
             <TrendingUp className="w-5 h-5 text-zinc-400" />
            <h3 className="font-semibold text-zinc-200">Desglose Detallado</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-400">
              <thead className="bg-zinc-950/40 text-zinc-500 font-semibold uppercase text-xs tracking-wider">
                <tr>
                  <th className="px-6 py-4">Concepto</th>
                  <th className="px-6 py-4">Categoría</th>
                  <th className="px-6 py-4 text-right">Horas</th>
                  <th className="px-6 py-4 text-right">Tarifa</th>
                  <th className="px-6 py-4 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {budget.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4 font-medium text-zinc-300 group-hover:text-white transition-colors">{item.description}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-zinc-800 text-zinc-300 border border-zinc-700/60">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-zinc-500 group-hover:text-zinc-300">{item.estimatedHours}</td>
                    <td className="px-6 py-4 text-right font-mono text-zinc-500 group-hover:text-zinc-300">{formatCurrency(item.ratePerHour, budget.currency)}</td>
                    <td className="px-6 py-4 text-right font-bold font-mono text-zinc-200 group-hover:text-primary transition-colors">{formatCurrency(item.totalCost, budget.currency)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-zinc-900/60 backdrop-blur-sm rounded-2xl shadow-lg border border-zinc-800/60 p-6 flex flex-col items-center justify-center relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-2xl -mr-10 -mt-10"></div>
          <h3 className="font-semibold text-zinc-200 mb-6 self-start z-10">Distribución de Costos</h3>
          <div className="w-full h-[300px] z-10">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => formatCurrency(value, budget.currency)} 
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', color: '#f4f4f5', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                  itemStyle={{ color: '#e4e4e7', fontWeight: 500 }}
                  cursor={{fill: 'transparent'}}
                />
                <Legend 
                  verticalAlign="bottom" 
                  height={36} 
                  iconType="circle"
                  formatter={(value) => <span className="text-zinc-400 text-xs ml-1">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};