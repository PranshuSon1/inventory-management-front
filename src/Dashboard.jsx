import * as Tabs from "@radix-ui/react-tabs";
import { MinusCircle, PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { createEvent, getBatches, getProducts, getSales } from "./api";
import Layout from "./Layout";

export default function Dashboard({ onLogout }) {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [batches, setBatches] = useState([]);
  const [sales, setSales] = useState([]);

  useEffect(() => { loadProducts(); }, []);
  useEffect(() => { if(selected) { loadBatches(); loadSales(); } }, [selected]);

  const loadProducts = async () => setProducts(await getProducts());
  const loadBatches = async () => setBatches(await getBatches(selected.id));
  const loadSales = async () => setSales(await getSales(selected.id));

  const simulatePurchase = async () => {
    await createEvent({ product_id: selected.id, event_type: "purchase", quantity: 20, unit_price: 100, timestamp: new Date().toISOString() });
    loadProducts(); loadBatches();
  };

  const simulateSale = async () => {
    await createEvent({ product_id: selected.id, event_type: "sale", quantity: 5, timestamp: new Date().toISOString() });
    loadProducts(); loadBatches(); loadSales();
  };

  return (
    <Layout onLogout={onLogout}>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

        {/* Products Table */}
        <div className="bg-white shadow rounded-lg p-4 mb-6">
          <h2 className="text-lg font-semibold mb-3">Products</h2>
          <table className="table-auto">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 text-left">ID</th>
                <th className="p-2 text-left">Name</th>
                <th className="p-2">Qty</th>
                <th className="p-2">Total Cost</th>
                <th className="p-2">Avg Price</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}
                    className={`cursor-pointer hover:bg-blue-50 ${selected?.id===p.id ? "bg-blue-100" : ""}`}
                    onClick={()=>setSelected(p)}>
                  <td className="p-2">{p.id}</td>
                  <td className="p-2">{p.name}</td>
                  <td className="p-2 text-center">{p.current_quantity}</td>
                  <td className="p-2 text-center">{p.total_inventory_cost}</td>
                  <td className="p-2 text-center">{p.avg_cost_per_unit.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Details Tabs */}
        {selected && (
          <Tabs.Root defaultValue="batches">
            <Tabs.List className="flex border-b mb-4">
              <Tabs.Trigger value="batches" className="px-4 py-2 data-[state=active]:border-b-2 data-[state=active]:border-blue-600">Batches</Tabs.Trigger>
              <Tabs.Trigger value="sales" className="px-4 py-2 data-[state=active]:border-b-2 data-[state=active]:border-blue-600">Sales</Tabs.Trigger>
              <Tabs.Trigger value="chart" className="px-4 py-2 data-[state=active]:border-b-2 data-[state=active]:border-blue-600">Sales Chart</Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="batches">
              <div className="bg-white shadow rounded-lg p-4 mb-4">
                <h2 className="text-lg font-semibold mb-2">Batches for {selected.id}</h2>
                <table className="w-full text-sm border-collapse mb-3">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="p-2">ID</th>
                      <th className="p-2">Qty</th>
                      <th className="p-2">Remaining</th>
                      <th className="p-2">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {batches.map(b => (
                      <tr key={b.id}>
                        <td className="p-2">{b.id.slice(0,6)}...</td>
                        <td className="p-2">{b.quantity}</td>
                        <td className="p-2">{b.remaining_quantity}</td>
                        <td className="p-2">{b.unit_price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="flex space-x-3">
                  <button onClick={simulatePurchase} className="flex items-center bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded">
                    <PlusCircle className="mr-1" size={18}/> Purchase
                  </button>
                  <button onClick={simulateSale} className="flex items-center bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded">
                    <MinusCircle className="mr-1" size={18}/> Sale
                  </button>
                </div>
              </div>
            </Tabs.Content>

            <Tabs.Content value="sales">
              <div className="bg-white shadow rounded-lg p-4">
                <h2 className="text-lg font-semibold mb-2">Sales for {selected.id}</h2>
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="p-2">ID</th>
                      <th className="p-2">Qty</th>
                      <th className="p-2">Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sales.map(s => (
                      <tr key={s.id}>
                        <td className="p-2">{s.id.slice(0,6)}...</td>
                        <td className="p-2">{s.quantity}</td>
                        <td className="p-2">{s.total_cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Tabs.Content>

            <Tabs.Content value="chart">
              <div className="bg-white shadow rounded-lg p-4">
                <h2 className="text-lg font-semibold mb-2">Sales Trend</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={sales.map(s => ({ date: new Date(s.timestamp).toLocaleDateString(), qty: s.quantity }))}>
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="qty" stroke="#2563eb" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Tabs.Content>
          </Tabs.Root>
        )}
      </div>
    </Layout>
  );
}
