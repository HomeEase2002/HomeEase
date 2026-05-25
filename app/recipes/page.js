'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { getRecipeSuggestions } from '@/lib/gemini';

export default function RecipesPage() {
  const [recipes, setRecipes] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);
  const [filterAvailable, setFilterAvailable] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Recipe form
  const [recipeName, setRecipeName] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  
  // Chatbot
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [aiRecipes, setAiRecipes] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [recipeDetails, setRecipeDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (inventory.length > 0) {
      fetchAIRecipes();
    }
  }, [inventory]);

  async function fetchAIRecipes() {
    setAiLoading(true);
    try {
      const inventoryList = inventory.map(item => item.name).join(', ');
      const prompt = `I have these ingredients: ${inventoryList}. 
      
      Give me ONLY a simple numbered list of 5-10 dish names that can be made using ONLY these ingredients. 
      Do not include any ingredients not in this list.
      Format: Just numbers and dish names, nothing else.
      Example:
      1. Dish Name One
      2. Dish Name Two`;
      
      const response = await getRecipeSuggestions(prompt);
      
      // Parse the response to extract dish names
      const lines = response.split('\n').filter(line => line.trim());
      const dishNames = lines
        .filter(line => /^\d+\./.test(line.trim()))
        .map(line => line.replace(/^\d+\.\s*/, '').trim());
      
      setAiRecipes(dishNames);
    } catch (error) {
      console.error('Error fetching AI recipes:', error);
    } finally {
      setAiLoading(false);
    }
  }

  async function fetchRecipeDetails(dishName) {
    setSelectedRecipe(dishName);
    setDetailsLoading(true);
    try {
      const inventoryList = inventory.map(item => item.name).join(', ');
      const prompt = `Give me the complete recipe for "${dishName}" using ONLY these ingredients: ${inventoryList}.
      
      Format your response exactly like this:
      Ingredients:
      - ingredient 1
      - ingredient 2
      
      Instructions:
      1. Step one
      2. Step two`;
      
      const response = await getRecipeSuggestions(prompt);
      setRecipeDetails(response);
    } catch (error) {
      console.error('Error fetching recipe details:', error);
      setRecipeDetails('Error loading recipe details. Please try again.');
    } finally {
      setDetailsLoading(false);
    }
  }

  async function fetchData() {
    try {
      const [recipesData, inventoryData] = await Promise.all([
        supabase.from('recipes').select('*').order('name'),
        supabase.from('inventory').select('*')
      ]);
      
      setRecipes(recipesData.data || []);
      setInventory(inventoryData.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }

  async function addRecipe(e) {
    e.preventDefault();
    try {
      const ingredientsArray = ingredients.split(',').map(i => i.trim().toLowerCase());
      
      const { data, error } = await supabase
        .from('recipes')
        .insert([{ 
          name: recipeName, 
          ingredients: ingredientsArray,
          instructions 
        }])
        .select();
      
      if (error) throw error;
      
      setRecipes([...recipes, ...data]);
      setShowModal(false);
      setRecipeName('');
      setIngredients('');
      setInstructions('');
    } catch (error) {
      console.error('Error adding recipe:', error);
      alert('Error adding recipe. Please try again.');
    }
  }

  async function deleteRecipe(id) {
    if (!confirm('Are you sure you want to delete this recipe?')) return;
    
    try {
      const { error } = await supabase
        .from('recipes')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      setRecipes(recipes.filter(recipe => recipe.id !== id));
    } catch (error) {
      console.error('Error deleting recipe:', error);
    }
  }

  function canMakeRecipe(recipeIngredients) {
    const inventoryItems = inventory.map(item => item.name.toLowerCase());
    return recipeIngredients.every(ingredient => 
      inventoryItems.some(invItem => 
        invItem.includes(ingredient) || ingredient.includes(invItem)
      )
    );
  }

  async function addMissingIngredientsToShoppingList(recipeIngredients) {
    const inventoryItems = inventory.map(item => item.name.toLowerCase());
    const missingIngredients = recipeIngredients.filter(ingredient => 
      !inventoryItems.some(invItem => 
        invItem.includes(ingredient) || ingredient.includes(invItem)
      )
    );

    try {
      for (const ingredient of missingIngredients) {
        // Check if already in shopping list
        const { data: existing } = await supabase
          .from('shopping_list')
          .select('*')
          .eq('item_name', ingredient)
          .single();

        if (!existing) {
          await supabase
            .from('shopping_list')
            .insert([{ item_name: ingredient, completed: false }]);
        }
      }
      
      alert(`Added ${missingIngredients.length} missing ingredient(s) to shopping list!`);
    } catch (error) {
      console.error('Error adding to shopping list:', error);
    }
  }

  async function sendChatMessage() {
    if (!chatInput.trim()) return;
    
    const userMessage = chatInput;
    setChatInput('');
    setChatMessages([...chatMessages, { role: 'user', content: userMessage }]);
    setChatLoading(true);

    try {
      const inventoryList = inventory.map(item => `${item.name} (${item.quantity}g)`).join(', ');
      const prompt = `I have ONLY these ingredients in my kitchen: ${inventoryList}. 
      
      Please suggest recipes that can be made ONLY with these available ingredients. 
      Do not suggest any recipe that requires ingredients not in this list.
      
      Format your response as a numbered list of recipe names only, like:
      1. Recipe Name 1
      2. Recipe Name 2
      3. Recipe Name 3
      
      Keep it simple - just the recipe names that can be made with the available ingredients.`;
      
      const response = await getRecipeSuggestions(prompt);
      setChatMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      setChatMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. Please make sure your Gemini API key is configured correctly.' 
      }]);
    } finally {
      setChatLoading(false);
    }
  }

  const filteredRecipes = filterAvailable 
    ? recipes.filter(recipe => canMakeRecipe(recipe.ingredients))
    : recipes;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-10 left-10 text-6xl opacity-10 animate-bounce">🍳</div>
      <div className="absolute top-40 right-20 text-5xl opacity-10 animate-pulse">🥘</div>
      <div className="absolute bottom-20 left-20 text-7xl opacity-10 animate-bounce">🍲</div>
      <div className="absolute bottom-40 right-10 text-6xl opacity-10 animate-pulse">🥗</div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link href="/" className="text-orange-600 hover:text-orange-800 transition-colors">
              <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-orange-800">📖 HomeEase Recipes</h1>
              <p className="text-xs sm:text-sm text-orange-600 mt-1">Discover delicious dishes</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
            <button
              onClick={() => setShowChatbot(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
            >
              💬 AI Assistant
            </button>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6">
          <button
            onClick={() => setFilterAvailable(false)}
            className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-bold transition-all shadow-lg text-sm sm:text-base ${
              !filterAvailable 
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white scale-105' 
                : 'bg-white text-gray-700 hover:bg-gray-100 hover:scale-105'
            }`}
          >
            📚 All Recipes
          </button>
          <button
            onClick={() => setFilterAvailable(true)}
            className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-bold transition-all shadow-lg text-sm sm:text-base ${
              filterAvailable 
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white scale-105' 
                : 'bg-white text-gray-700 hover:bg-gray-100 hover:scale-105'
            }`}
          >
            ✨ Can Make Now
          </button>
        </div>

        {/* AI Generated Recipes Section */}
        {aiLoading ? (
          <div className="bg-gradient-to-br from-white to-purple-50 rounded-3xl shadow-2xl p-8 text-center border-4 border-purple-200 mb-8">
            <div className="text-6xl mb-4 animate-spin">🤖</div>
            <h3 className="text-2xl font-bold text-purple-800 mb-2">AI is thinking...</h3>
            <p className="text-gray-600">Generating recipe suggestions based on your inventory</p>
          </div>
        ) : aiRecipes.length > 0 && (
          <div className="bg-gradient-to-br from-white to-purple-50 rounded-3xl shadow-2xl p-6 sm:p-8 border-4 border-purple-200 mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-purple-800 mb-4 flex items-center gap-2">
              <span className="text-3xl">🤖</span> AI Suggested Recipes
            </h2>
            <p className="text-gray-600 mb-6 text-sm sm:text-base">
              Click on any dish to see the full recipe with your available ingredients
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {aiRecipes.map((dishName, idx) => (
                <button
                  key={idx}
                  onClick={() => fetchRecipeDetails(dishName)}
                  className="bg-gradient-to-r from-purple-100 to-pink-100 p-4 rounded-xl hover:from-purple-200 hover:to-pink-200 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 text-left border-2 border-purple-300"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">🍽️</span>
                    <h3 className="text-lg font-bold text-purple-900">{dishName}</h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Recipe Details Modal */}
        {selectedRecipe && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">{selectedRecipe}</h2>
                <button
                  onClick={() => {
                    setSelectedRecipe(null);
                    setRecipeDetails(null);
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {detailsLoading ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4 animate-spin">⏳</div>
                  <p className="text-gray-600">Loading recipe details...</p>
                </div>
              ) : recipeDetails ? (
                <div className="prose max-w-none">
                  <pre className="whitespace-pre-wrap text-gray-800 font-sans">{recipeDetails}</pre>
                </div>
              ) : null}
            </div>
          </div>
        )}

        {/* Recipes Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-orange-600 text-lg">🔄 Loading recipes...</div>
          </div>
        ) : filteredRecipes.length === 0 ? (
          <div className="bg-gradient-to-br from-white to-orange-50 rounded-3xl shadow-2xl p-8 sm:p-12 text-center border-4 border-orange-200">
            <div className="text-6xl sm:text-7xl mb-4 animate-bounce">📖</div>
            <h3 className="text-2xl sm:text-3xl font-bold text-orange-800 mb-2">
              {filterAvailable ? 'No recipes available with current inventory' : 'No recipes yet'}
            </h3>
            <p className="text-gray-600 mb-6 text-sm sm:text-base">
              {filterAvailable 
                ? 'Try adding more items to your inventory or view all recipes! 🥬🥕' 
                : 'Start by adding your first recipe or ask the AI assistant for suggestions! 🤖✨'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              {filterAvailable && (
                <button
                  onClick={() => setFilterAvailable(false)}
                  className="bg-gradient-to-r from-gray-600 to-gray-700 text-white px-6 py-3 rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all font-semibold shadow-lg"
                >
                  View All Recipes
                </button>
              )}
              <button
                onClick={() => setShowModal(true)}
                className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-6 py-3 rounded-xl hover:from-orange-700 hover:to-red-700 transition-all font-semibold shadow-lg"
              >
                Add Your First Recipe
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredRecipes.map((recipe) => {
              const canMake = canMakeRecipe(recipe.ingredients);
              return (
                <div
                  key={recipe.id}
                  className={`bg-gradient-to-br from-white to-orange-50 rounded-2xl shadow-xl p-4 sm:p-6 transition-all duration-300 hover:shadow-2xl hover:scale-105 ${
                    canMake ? 'border-4 border-green-400' : 'border-2 border-orange-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl sm:text-3xl">🍳</span>
                      <h3 className="text-lg sm:text-xl font-bold text-orange-800 capitalize">{recipe.name}</h3>
                    </div>
                    <button
                      onClick={() => deleteRecipe(recipe.id)}
                      className="text-red-500 hover:text-red-700 transition-colors p-1"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>

                  {canMake && (
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-3 mb-4">
                      <p className="text-green-700 text-sm font-bold flex items-center gap-2">
                        <span className="text-lg">✨</span> You can make this!
                      </p>
                    </div>
                  )}

                  <div className="mb-4">
                    <h4 className="font-bold text-orange-700 mb-2 text-sm sm:text-base">🥘 Ingredients:</h4>
                    <div className="flex flex-wrap gap-2">
                      {recipe.ingredients.map((ingredient, idx) => (
                        <span
                          key={idx}
                          className="bg-gradient-to-r from-orange-100 to-red-100 text-orange-800 px-3 py-1 rounded-full text-xs sm:text-sm capitalize font-semibold border border-orange-200"
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-bold text-orange-700 mb-2 text-sm sm:text-base">📝 Instructions:</h4>
                    <p className="text-gray-600 text-xs sm:text-sm line-clamp-3">{recipe.instructions}</p>
                  </div>

                  {!canMake && (
                    <button
                      onClick={() => addMissingIngredientsToShoppingList(recipe.ingredients)}
                      className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-2 sm:py-3 rounded-xl hover:from-orange-700 hover:to-red-700 transition-all font-bold shadow-lg hover:shadow-xl transform hover:scale-105 text-xs sm:text-sm"
                    >
                      🛒 Add Missing Items to Shopping List
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add Recipe Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Add New Recipe</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={addRecipe}>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Recipe Name</label>
                <input
                  type="text"
                  value={recipeName}
                  onChange={(e) => setRecipeName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g., Tomato Rice"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">
                  Ingredients (comma separated)
                </label>
                <textarea
                  value={ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  rows="3"
                  placeholder="e.g., tomato, rice, onion, oil, salt"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Instructions</label>
                <textarea
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  rows="6"
                  placeholder="Enter cooking instructions..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
              >
                Add Recipe
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Chatbot Modal */}
      {showChatbot && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full h-[600px] flex flex-col">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-2xl font-bold text-gray-800">🤖 AI Recipe Assistant</h2>
              <button
                onClick={() => setShowChatbot(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {chatMessages.length === 0 ? (
                <div className="text-center text-gray-500 mt-8">
                  <p className="mb-4">👋 Hi! I'm your AI recipe assistant.</p>
                  <p>Ask me for recipe suggestions based on your inventory!</p>
                </div>
              ) : (
                chatMessages.map((message, idx) => (
                  <div
                    key={idx}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${
                        message.role === 'user'
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    </div>
                  </div>
                ))
              )}
              {chatLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 rounded-lg p-4">
                    <p className="text-gray-600">Thinking...</p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                  className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Ask for recipe suggestions..."
                  disabled={chatLoading}
                  style={{ color: 'black' }}
                />
                <button
                  onClick={sendChatMessage}
                  disabled={chatLoading}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-semibold disabled:bg-gray-400"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
