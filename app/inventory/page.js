'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function InventoryPage() {
  const [inventory, setInventory] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState(1000);
  const [threshold, setThreshold] = useState(250);
  const [loading, setLoading] = useState(true);

  const quantityOptions = [250, 500, 750, 1000, 1250, 1500, 1750, 2000];

  useEffect(() => {
    fetchInventory();
  }, []);

  async function fetchInventory() {
    try {
      const { data, error } = await supabase
        .from('inventory')
        .select('*')
        .order('name');
      
      if (error) throw error;
      setInventory(data || []);
    } catch (error) {
      console.error('Error fetching inventory:', error);
    } finally {
      setLoading(false);
    }
  }

  async function addItem(e) {
    e.preventDefault();
    try {
      const { data, error } = await supabase
        .from('inventory')
        .insert([{ name: itemName, quantity, threshold }])
        .select();
      
      if (error) throw error;
      
      setInventory([...inventory, ...data]);
      setShowModal(false);
      setItemName('');
      setQuantity(1000);
      setThreshold(250);
      
      // Check if item should be added to shopping list
      if (quantity <= threshold) {
        await addToShoppingList(itemName);
      }
    } catch (error) {
      console.error('Error adding item:', error);
      alert('Error adding item. Please try again.');
    }
  }

  async function updateQuantity(id, newQuantity, itemName, itemThreshold) {
    try {
      const { error } = await supabase
        .from('inventory')
        .update({ quantity: newQuantity })
        .eq('id', id);
      
      if (error) throw error;
      
      setInventory(inventory.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));

      // Check if item should be added to shopping list
      if (newQuantity <= itemThreshold) {
        await addToShoppingList(itemName);
      }
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  }

  async function addToShoppingList(itemName) {
    try {
      // Check if item already exists in shopping list
      const { data: existing } = await supabase
        .from('shopping_list')
        .select('*')
        .eq('item_name', itemName)
        .single();

      if (!existing) {
        await supabase
          .from('shopping_list')
          .insert([{ item_name: itemName, completed: false }]);
      }
    } catch (error) {
      console.error('Error adding to shopping list:', error);
    }
  }

  async function deleteItem(id) {
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    try {
      const { error } = await supabase
        .from('inventory')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      setInventory(inventory.filter(item => item.id !== id));
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  }

  const increaseQuantity = () => {
    const currentIndex = quantityOptions.indexOf(quantity);
    if (currentIndex < quantityOptions.length - 1) {
      setQuantity(quantityOptions[currentIndex + 1]);
    }
  };

  const decreaseQuantity = () => {
    const currentIndex = quantityOptions.indexOf(quantity);
    if (currentIndex > 0) {
      setQuantity(quantityOptions[currentIndex - 1]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-10 left-10 text-6xl opacity-10 animate-bounce">🥬</div>
      <div className="absolute top-40 right-20 text-5xl opacity-10 animate-pulse">🥕</div>
      <div className="absolute bottom-20 left-20 text-7xl opacity-10 animate-bounce">🧅</div>
      <div className="absolute bottom-40 right-10 text-6xl opacity-10 animate-pulse">🥔</div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link href="/" className="text-green-600 hover:text-green-800 transition-colors">
              <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-800">📦 HomeEase Inventory</h1>
              <p className="text-xs sm:text-sm text-green-600 mt-1">Track your fresh ingredients</p>
            </div>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="w-full sm:w-auto bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            + Add Item
          </button>
        </div>

        {/* Inventory Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-green-600 text-lg">🔄 Loading inventory...</div>
          </div>
        ) : inventory.length === 0 ? (
          <div className="bg-gradient-to-br from-white to-green-50 rounded-3xl shadow-2xl p-8 sm:p-12 text-center border-4 border-green-200">
            <div className="text-6xl sm:text-7xl mb-4 animate-bounce">📦</div>
            <h3 className="text-2xl sm:text-3xl font-bold text-green-800 mb-2">No items in inventory</h3>
            <p className="text-gray-600 mb-6 text-sm sm:text-base">Start by adding your first kitchen item! 🥬🥕🍅</p>
            <button
              onClick={() => setShowModal(true)}
              className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all font-semibold shadow-lg"
            >
              Add Your First Item
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {inventory.map((item) => (
              <div
                key={item.id}
                className={`bg-gradient-to-br from-white to-green-50 rounded-2xl shadow-xl p-4 sm:p-6 transition-all duration-300 hover:shadow-2xl hover:scale-105 ${
                  item.quantity <= item.threshold ? 'border-4 border-red-400 animate-pulse' : 'border-2 border-green-200'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl sm:text-3xl">🥬</span>
                    <h3 className="text-lg sm:text-xl font-bold text-green-800 capitalize">{item.name}</h3>
                  </div>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="text-red-500 hover:text-red-700 transition-colors p-1"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-xs sm:text-sm text-gray-600 mb-2">
                    <span className="font-semibold">Quantity</span>
                    <span className={`font-bold ${item.quantity <= item.threshold ? 'text-red-600' : 'text-green-600'}`}>
                      {item.quantity}g
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
                    <div
                      className={`h-3 rounded-full transition-all duration-500 ${
                        item.quantity <= item.threshold ? 'bg-gradient-to-r from-red-500 to-orange-500' : 'bg-gradient-to-r from-green-500 to-emerald-500'
                      }`}
                      style={{ width: `${Math.min((item.quantity / (item.threshold * 4)) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    ⚡ Threshold: {item.threshold}g
                  </div>
                </div>

                {item.quantity <= item.threshold && (
                  <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-300 rounded-xl p-3 mb-4 animate-pulse">
                    <p className="text-red-700 text-sm font-bold flex items-center gap-2">
                      <span className="text-lg">⚠️</span> Low Stock Alert!
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, Math.max(0, item.quantity - 250), item.name, item.threshold)}
                    className="bg-gradient-to-r from-red-500 to-red-600 text-white px-3 sm:px-4 py-2 rounded-xl hover:from-red-600 hover:to-red-700 transition-all font-bold shadow-lg hover:shadow-xl transform hover:scale-110 text-sm sm:text-base"
                  >
                    -
                  </button>
                  <select
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value), item.name, item.threshold)}
                    className="flex-1 border-2 border-green-300 rounded-xl px-2 sm:px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white font-semibold text-green-700 text-sm sm:text-base"
                  >
                    {quantityOptions.map(opt => (
                      <option key={opt} value={opt}>{opt}g</option>
                    ))}
                  </select>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 250, item.name, item.threshold)}
                    className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 sm:px-4 py-2 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all font-bold shadow-lg hover:shadow-xl transform hover:scale-110 text-sm sm:text-base"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Item Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-white to-green-50 rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 border-4 border-green-200 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <span className="text-3xl">🥬</span>
                <h2 className="text-xl sm:text-2xl font-bold text-green-800">Add New Item</h2>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors p-1"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={addItem}>
              <div className="mb-4">
                <label className="block text-green-800 font-bold mb-2 text-sm sm:text-base">🏷️ Item Name</label>
                <input
                  type="text"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  className="w-full border-2 border-green-300 rounded-xl px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white text-sm sm:text-base"
                  placeholder="e.g., Rice, Tomato, Oil"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-green-800 font-bold mb-2 text-sm sm:text-base">⚖️ Quantity</label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={decreaseQuantity}
                    className="bg-gradient-to-r from-red-500 to-red-600 text-white px-3 sm:px-4 py-2 rounded-xl hover:from-red-600 hover:to-red-700 transition-all font-bold shadow-lg text-sm sm:text-base"
                  >
                    -
                  </button>
                  <select
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value))}
                    className="flex-1 border-2 border-green-300 rounded-xl px-3 sm:px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white font-semibold text-green-700 text-sm sm:text-base"
                    required
                  >
                    {quantityOptions.map(opt => (
                      <option key={opt} value={opt}>{opt}g</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={increaseQuantity}
                    className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 sm:px-4 py-2 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all font-bold shadow-lg text-sm sm:text-base"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-green-800 font-bold mb-2 text-sm sm:text-base">⚡ Low Stock Threshold (g)</label>
                <input
                  type="number"
                  value={threshold}
                  onChange={(e) => setThreshold(parseInt(e.target.value))}
                  className="w-full border-2 border-green-300 rounded-xl px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white text-sm sm:text-base"
                  min="0"
                  step="50"
                  required
                />
                <p className="text-xs sm:text-sm text-gray-600 mt-2 bg-yellow-50 p-2 rounded-lg border border-yellow-200">
                  💡 Item will be added to shopping list when below this amount
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all font-bold shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
              >
                ✅ Add Item to Inventory
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
