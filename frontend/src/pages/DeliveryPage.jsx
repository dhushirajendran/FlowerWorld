// pages/DeliveryPage.jsx
import React, { useEffect, useState } from "react";
import {
  createDelivery,
  getAllDeliveries,
  updateDelivery,
  deleteDelivery,
} from "../services/deliveryService";

export default function DeliveryPage() {
  const [deliveries, setDeliveries] = useState([]);

  // Fake/mock data to simulate backend
  const mockDeliveries = [
    {
      _id: "1",
      recipientName: "Alice",
      address: "Colombo 03, Sri Lanka",
      phone: "0712345678",
      deliveryDate: "2025-09-25",
      status: "Pending",
      createdAt: "2025-09-20T10:00:00Z",
    },
    {
      _id: "2",
      recipientName: "Bob",
      address: "Kandy 20000, Sri Lanka",
      phone: "0771234567",
      deliveryDate: "2025-09-26",
      status: "Delivered",
      createdAt: "2025-09-21T09:00:00Z",
    },
    {
      _id: "3",
      recipientName: "Charlie",
      address: "Galle 80000, Sri Lanka",
      phone: "0765432198",
      deliveryDate: "2025-09-27",
      status: "Pending",
      createdAt: "2025-09-22T14:30:00Z",
    },
  ];

  useEffect(() => {
    // For demo, we just use mock data
    setDeliveries(mockDeliveries);
  }, []);

  const statusColors = {
    Pending: "bg-pink-100 text-pink-800 border-pink-200",
    Delivered: "bg-white text-green-600 border-green-200",
  };

  const statusIcons = {
    Pending: (
      <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
      </svg>
    ),
    Delivered: (
      <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
      </svg>
    ),
  };

  const handleDelete = (id) => {
    // For demo only
    setDeliveries((prev) => prev.filter((d) => d._id !== id));
    alert(`Delivery ${id} deleted (demo only)`);
  };

  const handleUpdateStatus = (id) => {
    // For demo only: toggle status
    setDeliveries((prev) =>
      prev.map((d) =>
        d._id === id
          ? { ...d, status: d.status === "Pending" ? "Delivered" : "Pending" }
          : d
      )
    );
  };

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-pink-700">Delivery Dashboard</h1>
              <p className="text-pink-500 mt-1">Manage your deliveries efficiently</p>
            </div>
            <div className="bg-pink-100 text-pink-700 px-4 py-2 rounded-lg font-semibold">
              {deliveries.length} Deliveries
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deliveries.map((d) => (
              <div
                key={d._id}
                className="bg-white border border-pink-100 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300"
              >
                <div className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-pink-800">{d.recipientName}</h3>
                    <div className={`flex items-center px-3 py-1 rounded-full text-xs font-medium border ${statusColors[d.status]}`}>
                      {statusIcons[d.status]}
                      {d.status}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start">
                      <div className="bg-pink-100 p-2 rounded-lg mr-3">
                        <svg className="w-5 h-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div className="text-sm text-gray-600 flex-1">{d.address}</div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-pink-100 p-2 rounded-lg mr-3">
                        <svg className="w-5 h-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div className="text-sm text-gray-600">{d.phone}</div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-pink-100 p-2 rounded-lg mr-3">
                        <svg className="w-5 h-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div className="text-sm text-gray-600">
                        {new Date(d.deliveryDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-pink-100 flex justify-between items-center">
                    <span className="text-xs text-gray-500">
                      Created: {new Date(d.createdAt).toLocaleDateString()}
                    </span>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleUpdateStatus(d._id)}
                        className="px-3 py-1 bg-pink-500 hover:bg-pink-600 text-white text-xs rounded-lg transition-colors duration-200"
                      >
                        {d.status === "Pending" ? "Mark Delivered" : "Mark Pending"}
                      </button>
                      <button
                        onClick={() => handleDelete(d._id)}
                        className="p-1 text-gray-400 hover:text-red-500 transition-colors duration-200"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {deliveries.length === 0 && (
            <div className="text-center py-12">
              <div className="inline-block bg-pink-100 p-4 rounded-full mb-4">
                <svg className="w-12 h-12 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-pink-700">No deliveries found</h3>
              <p className="text-pink-500 mt-1">Get started by creating a new delivery</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}