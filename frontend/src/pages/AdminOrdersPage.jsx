import React, { useEffect, useState } from 'react';
import { getAllOrdersAdmin, deleteOrderAdmin } from '../services/orderService';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await getAllOrdersAdmin();
      setOrders(res.orders || []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this order?')) return;
    try {
      await deleteOrderAdmin(id);
      fetchOrders(); // refresh list
    } catch (e) {
      console.error(e);
      alert('Failed to delete order');
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">All Orders (Admin)</h1>
      <div className="bg-white rounded shadow p-4">
        {orders.map(o => (
          <div key={o._id} className="border-b py-3">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-semibold">#{o._id} - {o.toName} ({o.city})</div>
                <div className="text-sm">From: {o.fromName} | Phone: {o.phone}</div>
                <div className="text-sm">Status: {o.status} | Total: LKR {o.total}</div>
                <div className="text-sm text-gray-600">Ordered: {new Date(o.createdAt).toLocaleString()}</div>
                <div className="mt-2">
                  {o.items.map(item => (
                    <div key={item._id || item.flowerId} className="text-sm ml-2">
                      {item.name} - {item.size} - Qty: {item.quantity} - LKR {item.price} 
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2">


              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
