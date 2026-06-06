import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { 
  Home, BarChart3, Globe, Package, ShoppingBag, Users,
  CreditCard, Bell, Settings, Star
} from 'lucide-react'

const Sidebar = () => {
  const menuItems = [
    { icon: <Home size={20} />, name: 'Dashboard', path: '/' },
    { icon: <BarChart3 size={20} />, name: 'Analytics', path: '/analytics' },
    { icon: <Globe size={20} />, name: 'Peta Penjualan', path: '/sales-map' },
    { icon: <Package size={20} />, name: 'Produk', path: '/products', badge: '248' },
    { icon: <ShoppingBag size={20} />, name: 'Pesanan', path: '/orders', badge: '12' },
    { icon: <Users size={20} />, name: 'Pelanggan', path: '/customers' },
    { icon: <CreditCard size={20} />, name: 'Pembayaran', path: '/payments' },
    { icon: <Bell size={20} />, name: 'Notifikasi', path: '/notifications' },
    { icon: <Settings size={20} />, name: 'Pengaturan', path: '/settings' },
  ]

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen sticky top-0 flex flex-col flex-shrink-0">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-star rounded-xl flex items-center justify-center">
            <Star size={22} className="text-gray-900 fill-current" />
          </div>
          <div>
            <div className="font-syne font-bold text-xl text-gray-900">StarMart</div>
            <div className="text-xs bg-amber-50 text-amber-600 px-2 rounded-full inline-block">BETA</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-xl cursor-pointer transition ${
                isActive 
                  ? 'bg-amber-50 text-amber-600' 
                  : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
              }`
            }
          >
            {item.icon}
            <span className="flex-1 text-sm font-medium">{item.name}</span>
            {item.badge && (
              <span className="bg-rose-500 text-white text-xs px-2 py-0.5 rounded-full">{item.badge}</span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
            AR
          </div>
          <div className="flex-1">
            <div className="text-sm font-semibold text-gray-900">Andi Rizky</div>
            <div className="text-xs text-gray-500">Seller Pro ✦</div>
          </div>
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar