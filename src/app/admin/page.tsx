"use client";

import { ArrowUpRight, ArrowDownRight, Package, DollarSign, Users, ShoppingCart } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="bg-white p-6 rounded-2xl border border-brand-pink/50 shadow-sm">
           <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-brand-gold/10 text-brand-gold rounded-xl flex items-center justify-center">
                 <DollarSign size={20} />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-green-500 bg-green-50 px-2 py-1 rounded-full">
                 <ArrowUpRight size={12} /> 12.5%
              </span>
           </div>
           <p className="text-brand-muted text-sm font-medium mb-1">Total Revenue</p>
           <h3 className="text-2xl font-semibold text-brand-dark">Rs. 1.2M</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-brand-pink/50 shadow-sm">
           <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-brand-pink text-brand-dark rounded-xl flex items-center justify-center">
                 <ShoppingCart size={20} />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-green-500 bg-green-50 px-2 py-1 rounded-full">
                 <ArrowUpRight size={12} /> 8.2%
              </span>
           </div>
           <p className="text-brand-muted text-sm font-medium mb-1">New Orders</p>
           <h3 className="text-2xl font-semibold text-brand-dark">342</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-brand-pink/50 shadow-sm">
           <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-brand-rose/20 text-brand-dark rounded-xl flex items-center justify-center">
                 <Users size={20} />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-red-500 bg-red-50 px-2 py-1 rounded-full">
                 <ArrowDownRight size={12} /> 2.1%
              </span>
           </div>
           <p className="text-brand-muted text-sm font-medium mb-1">Active Retailers</p>
           <h3 className="text-2xl font-semibold text-brand-dark">184</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-brand-pink/50 shadow-sm relative overflow-hidden">
           <div className="absolute top-0 right-0 w-20 h-20 bg-brand-rose blur-2xl opacity-20"></div>
           <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="w-10 h-10 bg-red-100 text-red-600 rounded-xl flex items-center justify-center">
                 <Package size={20} />
              </div>
              <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full">
                 Action Needed
              </span>
           </div>
           <p className="text-brand-muted text-sm font-medium mb-1 relative z-10">Low Stock Alerts</p>
           <h3 className="text-2xl font-semibold text-brand-dark relative z-10">12 items</h3>
        </div>

      </div>

      {/* Grid: Charts & Tables */}
      <div className="grid lg:grid-cols-3 gap-6">
         
         <div className="lg:col-span-2 bg-white rounded-2xl border border-brand-pink/50 shadow-sm p-6 overflow-hidden">
            <h3 className="font-medium text-brand-dark mb-6">Recent B2B Orders</h3>
            <div className="overflow-x-auto hide-scrollbar">
              <table className="w-full text-sm text-left">
                 <thead className="text-xs text-brand-muted uppercase bg-brand-light border-b border-brand-pink/50">
                    <tr>
                       <th className="px-4 py-3 font-medium">Order ID</th>
                       <th className="px-4 py-3 font-medium">Retailer</th>
                       <th className="px-4 py-3 font-medium">Date</th>
                       <th className="px-4 py-3 font-medium">Amount</th>
                       <th className="px-4 py-3 font-medium">Status</th>
                    </tr>
                 </thead>
                 <tbody>
                    {[1, 2, 3, 4, 5].map((item) => (
                      <tr key={item} className="border-b border-brand-pink/20 hover:bg-brand-light transition-colors">
                         <td className="px-4 py-4 font-medium text-brand-dark">#ORD-902{item}</td>
                         <td className="px-4 py-4 text-brand-muted">Glamour Salon</td>
                         <td className="px-4 py-4 text-brand-muted">Oct 2{item}, 2026</td>
                         <td className="px-4 py-4 font-semibold text-brand-dark">Rs. 45,000</td>
                         <td className="px-4 py-4">
                           <span className="bg-brand-gold/10 text-brand-dark text-[10px] uppercase font-bold px-2 py-1 rounded-md">Processing</span>
                         </td>
                      </tr>
                    ))}
                 </tbody>
              </table>
            </div>
         </div>

         <div className="lg:col-span-1 bg-white rounded-2xl border border-brand-pink/50 shadow-sm p-6">
            <h3 className="font-medium text-brand-dark mb-6">Stock Alerts</h3>
            <div className="space-y-4">
               {[1, 2, 3, 4].map((item) => (
                 <div key={item} className="flex items-center gap-4 border-b border-brand-pink/30 pb-4 last:border-0 last:pb-0">
                    <div className="w-12 h-12 bg-brand-light rounded-xl flex items-center justify-center">
                       <div className="w-4 h-8 bg-brand-rose/40 rounded-sm"></div>
                    </div>
                    <div>
                       <h4 className="text-sm font-medium text-brand-dark">L'Oréal Serum</h4>
                       <p className="text-xs text-brand-muted">SKU: LOR-001 • <span className="text-red-500 font-medium">3 left in stock</span></p>
                    </div>
                 </div>
               ))}
            </div>
         </div>

      </div>

    </div>
  );
}
