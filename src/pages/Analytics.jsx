import { useState } from 'react'
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts'
import { Calendar, Download, Filter } from 'lucide-react'
import { toast } from 'react-hot-toast'

const Analytics = () => {
  const [period, setPeriod] = useState('monthly')
  
  const monthlyData = [
    { name: 'Jan', revenue: 42, orders: 320, profit: 18 },
    { name: 'Feb', revenue: 58, orders: 410, profit: 26 },
    { name: 'Mar', revenue: 51, orders: 380, profit: 22 },
    { name: 'Apr', revenue: 73, orders: 520, profit: 34 },
    { name: 'Mei', revenue: 89, orders: 640, profit: 41 },
    { name: 'Jun', revenue: 94, orders: 710, profit: 44 },
    { name: 'Jul', revenue: 87, orders: 680, profit: 38 },
    { name: 'Ags', revenue: 102, orders: 790, profit: 49 },
    { name: 'Sep', revenue: 115, orders: 850, profit: 56 },
    { name: 'Okt', revenue: 108, orders: 820, profit: 52 },
    { name: 'Nov', revenue: 124, orders: 940, profit: 61 },
    { name: 'Des', revenue: 141, orders: 1080, profit: 72 },
  ]

  const categoryData = [
    { name: 'Elektronik', value: 42, color: '#3B82F6' },
    { name: 'Fashion', value: 28, color: '#8B5CF6' },
    { name: 'Makanan', value: 15, color: '#22C55E' },
    { name: 'Olahraga', value: 9, color: '#F59E0B' },
    { name: 'Kecantikan', value: 6, color: '#F43F5E' },
  ]

  const deviceData = [
    { name: 'Mobile', value: 65, color: '#3B82F6' },
    { name: 'Desktop', value: 25, color: '#8B5CF6' },
    { name: 'Tablet', value: 10, color: '#22C55E' },
  ]

  const handleExport = () => {
    toast.success('Exporting analytics data...')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-syne text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-500 text-sm mt-1">Visualisasi data penjualan dan performa toko</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm hover:bg-gray-50">
            <Filter size={16} />
            Filter
          </button>
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-xl text-sm hover:bg-amber-600"
          >
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* Period Selector */}
      <div className="flex gap-2 bg-white p-1 rounded-xl border border-gray-200 w-fit">
        {['daily', 'weekly', 'monthly', 'yearly'].map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`px-4 py-2 text-sm rounded-lg capitalize ${
              period === p 
                ? 'bg-amber-500 text-white' 
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="mb-6">
          <h3 className="font-syne font-bold text-gray-900">Revenue Overview</h3>
          <p className="text-xs text-gray-400 mt-1">Pendapatan per bulan (dalam jutaan)</p>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ backgroundColor: 'white', borderRadius: '12px', border: '1px solid #E5E7EB' }}
            />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#FFD23F" strokeWidth={3} name="Revenue (JT)" />
            <Line type="monotone" dataKey="profit" stroke="#22C55E" strokeWidth={3} name="Profit (JT)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Orders Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="mb-6">
          <h3 className="font-syne font-bold text-gray-900">Orders Overview</h3>
          <p className="text-xs text-gray-400 mt-1">Jumlah pesanan per bulan</p>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ backgroundColor: 'white', borderRadius: '12px', border: '1px solid #E5E7EB' }}
            />
            <Legend />
            <Bar dataKey="orders" fill="#14B8A6" radius={[8, 8, 0, 0]} name="Total Orders" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-syne font-bold text-gray-900 mb-6">Kategori Produk</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Device Distribution */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-syne font-bold text-gray-900 mb-6">Traffic Device</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={deviceData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {deviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default Analytics