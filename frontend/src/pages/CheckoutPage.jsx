// pages/CheckoutPage.jsx
import React, { useEffect, useState } from 'react';
import { getCart } from '../services/cartService';
import { createOrder } from '../services/orderService';
import { useNavigate } from 'react-router-dom';

export default function CheckoutPage() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    fromName:'', toName:'', message:'', phone:'', addressLine:'', city:'', district:'', postalCode:'', country:'Sri Lanka', deliveryDate:'', paymentMethod:'card'
  });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const data = await getCart();
        setCart(data.items || []);
      } catch (e) {
        setError('Unable to load cart.');
      } finally { setLoading(false); }
    })();
  }, []);

  const total = cart.reduce((s,i) => s + (i.price||0)*i.quantity, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Basic client-side validation
    if (!form.fromName || !form.toName || !form.phone || !form.addressLine || !form.city) {
      setError('Please fill required fields.');
      return;
    }

    try {
      const payload = { ...form, deliveryDate: form.deliveryDate || null };
      const { order, warning } = await createOrder(payload);
      if (warning) {
        // server auto-cancelled
        alert(warning);
        // Optionally navigate to user's orders (which will show cancelled order)
        navigate('/orders');
        return;
      }
      // success: redirect to order detail or orders list
      navigate(`/orders/${order._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order.');
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="w-6 h-6 border-3 border-pink-300 border-t-pink-600 rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Loading your order...</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Checkout</h1>
          <p className="text-gray-600">Complete your beautiful flower order</p>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-pink-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Order Summary - Right Side */}
          <div className="lg:col-span-2 lg:order-2">
            <div className="bg-white rounded-2xl shadow-xl border border-pink-100 sticky top-8">
              <div className="p-6 border-b border-pink-100">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                  <svg className="w-6 h-6 text-pink-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                  </svg>
                  Order Summary
                </h2>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {cart.map(i => (
                    <div key={i.flowerId} className="flex justify-between items-start p-4 bg-pink-50 rounded-xl border border-pink-100">
                      <div className="flex-1">
                        <div className="font-semibold text-gray-800">{i.name}</div>
                        <div className="text-sm text-pink-600 font-medium">Size: {i.size}</div>
                        <div className="text-sm text-gray-500">Quantity: {i.quantity}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-gray-800">LKR {i.price * i.quantity}</div>
                        <div className="text-xs text-gray-500">LKR {i.price} each</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-pink-200 mt-6 pt-6">
                  <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white p-4 rounded-xl">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold">Total Amount</span>
                      <span className="text-2xl font-bold">LKR {total}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Checkout Form - Left Side */}
          <div className="lg:col-span-3 lg:order-1">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-pink-100">
              <div className="p-6 border-b border-pink-100">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                  <svg className="w-6 h-6 text-pink-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                  </svg>
                  Order Details
                </h2>
              </div>

              <div className="p-6">
                {error && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      <span className="text-red-700 font-medium">{error}</span>
                    </div>
                  </div>
                )}

                {/* Personal Information */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <svg className="w-5 h-5 text-pink-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">From Name *</label>
                      <input 
                        type="text"
                        placeholder="Your name"
                        value={form.fromName}
                        onChange={e=>setForm({...form, fromName:e.target.value})}
                        required
                        className="w-full p-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 bg-pink-50 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">To Name *</label>
                      <input 
                        type="text"
                        placeholder="Recipient's name"
                        value={form.toName}
                        onChange={e=>setForm({...form, toName:e.target.value})}
                        required
                        className="w-full p-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 bg-pink-50 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                      <input 
                        type="tel"
                        placeholder="+94 XX XXX XXXX"
                        value={form.phone}
                        onChange={e=>setForm({...form, phone:e.target.value})}
                        required
                        className="w-full p-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 bg-pink-50 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Date</label>
                      <input 
                        type="date"
                        value={form.deliveryDate}
                        onChange={e=>setForm({...form, deliveryDate:e.target.value})}
                        className="w-full p-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 bg-pink-50 focus:bg-white"
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <svg className="w-5 h-5 text-pink-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    Delivery Address
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address Line *</label>
                      <input 
                        type="text"
                        placeholder="Street address, building, apartment"
                        value={form.addressLine}
                        onChange={e=>setForm({...form, addressLine:e.target.value})}
                        required
                        className="w-full p-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 bg-pink-50 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                      <input 
                        type="text"
                        placeholder="City"
                        value={form.city}
                        onChange={e=>setForm({...form, city:e.target.value})}
                        required
                        className="w-full p-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 bg-pink-50 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">District</label>
                      <input 
                        type="text"
                        placeholder="District (optional)"
                        value={form.district}
                        onChange={e=>setForm({...form, district:e.target.value})}
                        className="w-full p-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 bg-pink-50 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Postal Code</label>
                      <input 
                        type="text"
                        placeholder="Postal code"
                        value={form.postalCode}
                        onChange={e=>setForm({...form, postalCode:e.target.value})}
                        className="w-full p-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 bg-pink-50 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                      <select 
                        value={form.country}
                        onChange={e=>setForm({...form, country:e.target.value})}
                        className="w-full p-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 bg-pink-50 focus:bg-white"
                      >
                        <option value="Sri Lanka">Sri Lanka</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <svg className="w-5 h-5 text-pink-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                    </svg>
                    Love Message
                  </h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Personal Message (Optional)</label>
                    <textarea 
                      placeholder="Add a heartfelt message to make this gift even more special..."
                      value={form.message}
                      onChange={e=>setForm({...form, message:e.target.value})}
                      rows="4"
                      className="w-full p-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 bg-pink-50 focus:bg-white resize-none"
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <svg className="w-5 h-5 text-pink-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
                    </svg>
                    Payment Method
                  </h3>
                  <div className="p-4 bg-pink-50 rounded-xl border border-pink-200">
                    <div className="flex items-center">
                      <svg className="w-6 h-6 text-pink-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
                      </svg>
                      <span className="font-medium text-gray-800">Card Payment</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2 ml-9">Secure payment processing available at checkout</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-pink-100">
                  <button 
                    type="submit" 
                    className="flex-1 bg-gradient-to-r from-pink-500 to-pink-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-pink-600 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    Place Order
                  </button>
                  <button 
                    type="button" 
                    onClick={()=>navigate('/cart')}
                    className="flex-1 sm:flex-initial bg-white text-pink-600 font-semibold py-4 px-6 rounded-xl border-2 border-pink-200 hover:bg-pink-50 hover:border-pink-300 transition-all duration-200 flex items-center justify-center"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                    </svg>
                    Back to Cart
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}