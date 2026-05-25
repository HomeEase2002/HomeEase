'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function ShoppingPage() {
  const [shoppingList, setShoppingList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShoppingList();
  }, []);

  async function fetchShoppingList() {
    try {
      const { data, error } = await supabase
        .from('shopping_list')
        .select('*')
        .order('completed')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setShoppingList(data || []);
    } catch (error) {
      console.error('Error fetching shopping list:', error);
    } finally {
      setLoading(false);
    }
  }

  async function toggleComplete(id, currentStatus) {
    try {
      const { error } = await supabase
        .from('shopping_list')
        .update({ completed: !currentStatus })
        .eq('id', id);
      
      if (error) throw error;
      
      setShoppingList(shoppingList.map(item => 
        item.id === id ? { ...item, completed: !currentStatus } : item
      ));
    } catch (error) {
      console.error('Error updating item:', error);
    }
  }

  async function deleteItem(id) {
    try {
      const { error } = await supabase
        .from('shopping_list')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      setShoppingList(shoppingList.filter(item => item.id !== id));
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  }

  async function clearCompleted() {
    if (!confirm('Clear all completed items?')) return;
    
    try {
      const { error } = await supabase
        .from('shopping_list')
        .delete()
        .eq('completed', true);
      
      if (error) throw error;
      setShoppingList(shoppingList.filter(item => !item.completed));
    } catch (error) {
      console.error('Error clearing completed items:', error);
    }
  }

  async function addCustomItem() {
    const itemName = prompt('Enter item name:');
    if (!itemName || !itemName.trim()) return;

    try {
      const { data, error } = await supabase
        .from('shopping_list')
        .insert([{ item_name: itemName.trim(), completed: false }])
        .select();
      
      if (error) throw error;
      setShoppingList([...data, ...shoppingList]);
    } catch (error) {
      console.error('Error adding item:', error);
      alert('Error adding item. Please try again.');
    }
  }

  const activeItems = shoppingList.filter(item => !item.completed);
  const completedItems = shoppingList.filter(item => item.completed);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-10 left-10 text-6xl opacity-10 animate-bounce">🛒</div>
      <div className="absolute top-40 right-20 text-5xl opacity-10 animate-pulse">🛍️</div>
      <div className="absolute bottom-20 left-20 text-7xl opacity-10 animate-bounce">📝</div>
      <div className="absolute bottom-40 right-10 text-6xl opacity-10 animate-pulse">✅</div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link href="/" className="text-amber-600 hover:text-amber-800 transition-colors">
              <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-amber-800">🛒 HomeEase Shopping</h1>
              <p className="text-xs sm:text-sm text-amber-600 mt-1">Never forget what to buy</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
            {completedItems.length > 0 && (
              <button
                onClick={clearCompleted}
                className="bg-gradient-to-r from-red-600 to-red-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl hover:from-red-700 hover:to-red-800 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
              >
                🗑️ Clear Completed
              </button>
            )}
            <button
              onClick={addCustomItem}
              className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl hover:from-amber-700 hover:to-orange-700 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
            >
              + Add Item
            </button>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-2xl p-4 sm:p-6 mb-6 shadow-lg">
          <p className="text-blue-800 text-sm sm:text-base">
            💡 <strong>Tip:</strong> Items below threshold are automatically added here. 
            You can also add missing ingredients from recipes with one click! 🎉
          </p>
        </div>

        {/* Shopping List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-amber-600 text-lg">🔄 Loading shopping list...</div>
          </div>
        ) : shoppingList.length === 0 ? (
          <div className="bg-gradient-to-br from-white to-yellow-50 rounded-3xl shadow-2xl p-8 sm:p-12 text-center border-4 border-yellow-200">
            <div className="text-6xl sm:text-7xl mb-4 animate-bounce">🛒</div>
            <h3 className="text-2xl sm:text-3xl font-bold text-amber-800 mb-2">Shopping list is empty</h3>
            <p className="text-gray-600 mb-6 text-sm sm:text-base">
              Items will automatically appear here when inventory runs low, or you can add items manually! 🎯
            </p>
            <button
              onClick={addCustomItem}
              className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-3 rounded-xl hover:from-amber-700 hover:to-orange-700 transition-all font-semibold shadow-lg"
            >
              Add Your First Item
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Active Items */}
            {activeItems.length > 0 && (
              <div className="bg-gradient-to-br from-white to-yellow-50 rounded-3xl shadow-2xl p-4 sm:p-6 border-2 border-yellow-200">
                <h2 className="text-xl sm:text-2xl font-bold text-amber-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">🛍️</span> To Buy ({activeItems.length})
                </h2>
                <div className="space-y-3">
                  {activeItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl hover:from-amber-100 hover:to-orange-100 transition-all shadow-md hover:shadow-lg border border-amber-200"
                    >
                      <button
                        onClick={() => toggleComplete(item.id, item.completed)}
                        className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 border-3 border-amber-500 rounded-lg hover:border-amber-600 transition-all hover:scale-110 bg-white"
                      >
                        {item.completed && (
                          <svg className="w-full h-full text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </button>
                      <span className="flex-1 text-gray-800 font-semibold capitalize text-sm sm:text-base">
                        {item.item_name}
                      </span>
                      <button
                        onClick={() => deleteItem(item.id)}
                        className="text-red-500 hover:text-red-700 transition-colors p-1 hover:scale-110"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Completed Items */}
            {completedItems.length > 0 && (
              <div className="bg-gradient-to-br from-white to-green-50 rounded-3xl shadow-2xl p-4 sm:p-6 border-2 border-green-200">
                <h2 className="text-xl sm:text-2xl font-bold text-green-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">✅</span> Completed ({completedItems.length})
                </h2>
                <div className="space-y-3">
                  {completedItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200 shadow-md"
                    >
                      <button
                        onClick={() => toggleComplete(item.id, item.completed)}
                        className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 border-2 border-green-600 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 transition-all hover:scale-110"
                      >
                        <svg className="w-full h-full text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </button>
                      <span className="flex-1 text-gray-500 line-through capitalize font-medium text-sm sm:text-base">
                        {item.item_name}
                      </span>
                      <button
                        onClick={() => deleteItem(item.id)}
                        className="text-red-500 hover:text-red-700 transition-colors p-1 hover:scale-110"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Quick Actions */}
        <div className="mt-8 bg-gradient-to-br from-white to-purple-50 rounded-3xl shadow-2xl p-4 sm:p-6 border-2 border-purple-200">
          <h3 className="text-xl sm:text-2xl font-bold text-purple-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">⚡</span> Quick Actions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link href="/inventory">
              <div className="p-4 sm:p-6 border-2 border-green-200 rounded-2xl hover:border-green-400 transition-all cursor-pointer bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-xl transform hover:scale-105">
                <div className="flex items-center gap-3">
                  <span className="text-3xl sm:text-4xl">📦</span>
                  <div>
                    <h4 className="font-bold text-green-800 text-sm sm:text-base">Update Inventory</h4>
                    <p className="text-xs sm:text-sm text-gray-600">Manage your kitchen items</p>
                  </div>
                </div>
              </div>
            </Link>
            <Link href="/recipes">
              <div className="p-4 sm:p-6 border-2 border-orange-200 rounded-2xl hover:border-orange-400 transition-all cursor-pointer bg-gradient-to-br from-orange-50 to-red-50 hover:shadow-xl transform hover:scale-105">
                <div className="flex items-center gap-3">
                  <span className="text-3xl sm:text-4xl">📖</span>
                  <div>
                    <h4 className="font-bold text-orange-800 text-sm sm:text-base">Browse Recipes</h4>
                    <p className="text-xs sm:text-sm text-gray-600">Find what you can make</p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
