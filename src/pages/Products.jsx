import { useState } from 'react'
import { Search, Plus, Edit, Trash2, Eye } from 'lucide-react'
import { toast } from 'react-hot-toast'

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('all')

  const products = [
    { id: 1, name: 'iPhone 15 Pro Max', sku: 'APL-001', category: 'Elektronik', price: 19999000, stock: 47, status: 'active', rating: 4.9, sold: 1240 },
    { id: 2, name: 'Samsung Galaxy S24', sku: 'SAM-024', category: 'Elektronik', price: 17500000, stock: 12, status: 'low', rating: 4.7, sold: 987 },
    { id: 3, name: 'Nike Air Max 270', sku: 'NK-270', category: 'Fashion', price: 1850000, stock: 89, status: 'active', rating: 4.8, sold: 2103 },
    { id: 4, name: 'AirPods Pro 2', sku: 'APL-AP2', category: 'Elektronik', price: 3999000, stock: 0, status: 'out', rating: 4.9, sold: 756 },
    { id: 5, name: 'ASUS ROG Flow', sku: 'ASS-Z13', category: 'Elektronik', price: 24999000, stock: 5, status: 'low', rating: 4.6, sold: 432 },
    { id: 6, name: 'Adidas Ultraboost', sku: 'ADS-UB5', category: 'Fashion', price: 2400000, stock: 134, status: 'active', rating: 4.7, sold: 1876 },
  ]

  const categories = ['all', 'Elektronik', 'Fashion', 'Makanan', 'Olahraga']

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = category === 'all' || product.category === category
    return matchesSearch && matchesCategory
  })

  const getStatusStyle = (status) => {
    switch(status) {
      case 'active': return 'bg-green-100 text-green-700'
      case 'low': return 'bg-amber-100 text-amber-700'
      default: return 'bg-rose-100 text-rose-700'
    }
  }

  const getStatusText = (status) => {
    switch(status) {
      case 'active': return 'Aktif'
      case 'low': return 'Stok Rendah'
      default: return 'Habis'
    }
  }

  const handleAddProduct = () => {
    toast.success('Fitur tambah produk akan segera hadir!')
  }

  const handleEdit = (product) => {
    toast.success(`Edit ${product.name}`)
  }

  const handleDelete = (product) => {
    toast.error(`Hapus ${product.name}? (Demo only)`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-syne text-2xl font-bold text-gray-900">Manajemen Produk</h1>
          <p className="text-gray-500 text-sm mt-1">Kelola semua produk toko Anda</p>
        </div>
        <button 
          onClick={handleAddProduct}
          className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-xl text-sm hover:bg-amber-600"
        >
          <Plus size={16} />
          Tambah Produk
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm capitalize ${
                category === cat 
                  ? 'bg-amber-500 text-white' 
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Cari produk..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent outline-none text-sm w-64"
          />
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left p-4 text-xs font-semibold text-gray-400 uppercase">Produk</th>
                <th className="text-left p-4 text-xs font-semibold text-gray-400 uppercase">SKU</th>
                <th className="text-left p-4 text-xs font-semibold text-gray-400 uppercase">Kategori</th>
                <th className="text-left p-4 text-xs font-semibold text-gray-400 uppercase">Harga</th>
                <th className="text-left p-4 text-xs font-semibold text-gray-400 uppercase">Stok</th>
                <th className="text-left p-4 text-xs font-semibold text-gray-400 uppercase">Status</th>
                <th className="text-left p-4 text-xs font-semibold text-gray-400 uppercase">Terjual</th>
                <th className="text-left p-4 text-xs font-semibold text-gray-400 uppercase">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                  <td className="p-4">
                    <div className="font-semibold text-gray-900">{product.name}</div>
                  </td>
                  <td className="p-4 text-sm text-gray-500">{product.sku}</td>
                  <td className="p-4 text-sm text-gray-600">{product.category}</td>
                  <td className="p-4 text-sm font-semibold text-gray-900">Rp{(product.price / 1000000).toFixed(1)}jt</td>
                  <td className={`p-4 text-sm font-semibold ${
                    product.stock < 10 ? 'text-rose-500' : 
                    product.stock < 20 ? 'text-amber-500' : 'text-gray-900'
                  }`}>
                    {product.stock}
                  </td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusStyle(product.status)}`}>
                      {getStatusText(product.status)}
                    </span>
                  </td>
                  <td className="p-4 text-sm font-semibold text-gray-900">{product.sold.toLocaleString()}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleEdit(product)}
                        className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(product)}
                        className="p-1.5 rounded-lg hover:bg-gray-100 text-rose-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <div className="text-2xl font-bold text-gray-900">{products.length}</div>
          <div className="text-sm text-gray-500">Total Produk</div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <div className="text-2xl font-bold text-gray-900">
            {products.reduce((sum, p) => sum + p.stock, 0)}
          </div>
          <div className="text-sm text-gray-500">Total Stok</div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <div className="text-2xl font-bold text-gray-900">
            {products.filter(p => p.stock < 20).length}
          </div>
          <div className="text-sm text-gray-500">Stok Menipis</div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <div className="text-2xl font-bold text-gray-900">
            {products.reduce((sum, p) => sum + p.sold, 0).toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">Total Terjual</div>
        </div>
      </div>
    </div>
  )
}

export default Products