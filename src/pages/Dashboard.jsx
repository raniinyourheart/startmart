import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import { DollarSign, ShoppingCart, UserPlus, Target, TrendingUp, TrendingDown } from 'lucide-react'
import KPICard from '../components/KPICard'
import RevenueChart from '../components/RevenueChart'
import LiveFeed from '../components/LiveFeed'
import ProductsTable from '../components/ProductsTable'
import PaymentsList from '../components/PaymentsList'
import CategoryList from '../components/CategoryList'
import NotificationsList from '../components/NotificationsList'

const Dashboard = () => {
  const [kpiData, setKpiData] = useState([
    { label: 'Total Pendapatan', value: 'Rp847.2M', change: '+24.8%', trend: 'up', icon: DollarSign, color: '#FFD23F' },
    { label: 'Total Pesanan', value: '12,847', change: '+18.2%', trend: 'up', icon: ShoppingCart, color: '#14B8A6' },
    { label: 'Pelanggan Aktif', value: '24,392', change: '+11.5%', trend: 'up', icon: UserPlus, color: '#3B82F6' },
    { label: 'Konversi Rate', value: '4.8%', change: '-2.1%', trend: 'down', icon: Target, color: '#F43F5E' },
  ])

  useEffect(() => {
    toast.success('Dashboard loaded! Real-time updates active')
  }, [])

  return (
    <div className="space-y-6">
      {/* Status Bar */}
      <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 flex items-center gap-3">
        <div className="w-2 h-2 bg-teal-500 rounded-full animate-ping"></div>
        <span className="text-sm text-teal-700">Socket.io terhubung — Live real-time updates aktif</span>
        <span className="text-sm text-teal-600 ml-auto font-semibold">Redis: Connected</span>
      </div>
      
      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpiData.map((kpi, idx) => (
          <KPICard key={idx} {...kpi} />
        ))}
      </div>
      
      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart />
        <LiveFeed />
      </div>
      
      {/* Products Table */}
      <ProductsTable />
      
      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <PaymentsList />
        <CategoryList />
        <NotificationsList />
      </div>
    </div>
  )
}

export default Dashboard