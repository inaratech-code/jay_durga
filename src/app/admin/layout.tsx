import Link from "next/link";
import { LayoutDashboard, Users, Box, ShoppingCart, Settings, LogOut } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-brand-light font-sans text-brand-dark">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-white border-r border-brand-pink shrink-0 hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-brand-pink">
           <Link href="/" className="text-xl font-light tracking-tight text-brand-dark flex items-center gap-1">
             JAY DURGA <span className="text-brand-gold font-bold">.</span>
           </Link>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 bg-brand-pink/50 text-brand-dark rounded-xl font-medium">
             <LayoutDashboard size={18} /> Dashboard
          </Link>
          <Link href="/admin/orders" className="flex items-center gap-3 px-4 py-3 text-brand-muted hover:text-brand-dark hover:bg-brand-pink/20 rounded-xl transition-colors">
             <ShoppingCart size={18} /> Orders <span className="ml-auto bg-brand-rose text-brand-dark text-[10px] px-2 py-0.5 rounded-full">New</span>
          </Link>
          <Link href="/admin/products" className="flex items-center gap-3 px-4 py-3 text-brand-muted hover:text-brand-dark hover:bg-brand-pink/20 rounded-xl transition-colors">
             <Box size={18} /> Inventory
          </Link>
          <Link href="/admin/retailers" className="flex items-center gap-3 px-4 py-3 text-brand-muted hover:text-brand-dark hover:bg-brand-pink/20 rounded-xl transition-colors">
             <Users size={18} /> Retailers
          </Link>
        </nav>
        <div className="p-4 border-t border-brand-pink">
           <button className="flex items-center gap-3 px-4 py-3 w-full text-brand-muted hover:text-brand-dark hover:bg-brand-pink/20 rounded-xl transition-colors">
              <LogOut size={18} /> Logout
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-brand-pink flex items-center justify-between px-6 shrink-0">
           <h2 className="font-medium text-brand-dark">Overview</h2>
           <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                 <p className="text-sm font-medium">B2B Admin</p>
                 <p className="text-xs text-brand-muted">admin@jaydurga.com</p>
              </div>
              <div className="w-10 h-10 bg-brand-gold/20 rounded-full flex items-center justify-center text-brand-gold font-bold">
                 A
              </div>
           </div>
        </header>
        <div className="flex-1 overflow-y-auto p-6 bg-[#fcfcfc] hide-scrollbar">
           {children}
        </div>
      </main>
    </div>
  );
}
