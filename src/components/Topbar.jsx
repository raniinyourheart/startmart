import { useState } from 'react'
import { Search, Bell, Zap } from 'lucide-react'
import { toast } from 'react-hot-toast'

const Topbar = () => {
  const [search, setSearch] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) {
      toast.success(`Mencari: ${search}`)
    }
  }

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="flex items-center justify-between px-8 py-4">
        <h1 className="font-syne text-xl font-bold text-gray-900">StarMart Platform</h1>
        
        <div className="flex items-center gap-4">
          <form onSubmit={handleSearch} className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-xl">
            <Search size={18} className="text-gray-400" />
            <input 
              type="text" 
              placeholder="Cari produk, pesanan..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent outline-none text-sm w-64"
            />
          </form>
          
          <button 
            onClick={() => toast.success('Cache berhasil di-refresh!')}
            className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition"
          >
            <Zap size={18} className="text-gray-600" />
          </button>
          
          <button 
            onClick={() => toast.info('5 notifikasi baru')}
            className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center relative hover:bg-gray-100 transition"
          >
            <Bell size={18} className="text-gray-600" />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full animate-pulse"></div>
          </button>
          
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm cursor-pointer">
            AR
          </div>
        </div>
      </div>
    </header>
  )
}

export default Topbar