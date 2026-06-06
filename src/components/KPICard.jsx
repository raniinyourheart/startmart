import { TrendingUp, TrendingDown } from 'lucide-react'

const KPICard = ({ label, value, change, trend, icon: Icon, color }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
    <div className="flex justify-between items-start mb-4">
      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{label}</span>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
        <Icon size={20} style={{ color }} />
      </div>
    </div>
    <div className="font-syne text-3xl font-bold text-gray-900 mb-2">{value}</div>
    <div className={`flex items-center gap-1 text-sm font-medium ${trend === 'up' ? 'text-green-500' : 'text-rose-500'}`}>
      {trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
      <span>{change}</span>
      <span className="text-gray-400 font-normal">vs bulan lalu</span>
    </div>
  </div>
)

export default KPICard