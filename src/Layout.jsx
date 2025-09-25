import { Layers, Package, ShoppingCart } from "lucide-react";

export default function Layout({ children, onLogout }) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-4 text-xl font-bold border-b">📦 Inventory</div>
        <nav className="flex-1 p-4 space-y-3">
          <div className="flex items-center space-x-2 text-gray-700 font-medium cursor-pointer hover:text-blue-600">
            <Package size={18} /> <span>Products</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-700 font-medium cursor-pointer hover:text-blue-600">
            <Layers size={18} /> <span>Batches</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-700 font-medium cursor-pointer hover:text-blue-600">
            <ShoppingCart size={18} /> <span>Sales</span>
          </div>
        </nav>
        <button
          onClick={onLogout}
          className="m-4 flex items-center justify-center space-x-2 bg-red-500 text-white py-2 rounded hover:bg-red-600"
        >
          <span>Logout</span>
        </button>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
