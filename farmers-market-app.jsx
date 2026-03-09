import React, { useState } from 'react';
import { ShoppingCart, Heart, MapPin, Star, Search, LogOut, Menu, X, Plus, Minus, Trash2, Home, Store } from 'lucide-react';

export default function FarmersMarketApp() {
  const [currentUser, setCurrentUser] = useState(null);
  const [userType, setUserType] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);

  // Mock vendor data
  const vendors = [
    {
      id: 1,
      name: "Sunset Valley Farm",
      image: "🌾",
      rating: 4.8,
      reviews: 124,
      location: "5 miles away",
      badge: "Family Owned",
      products: [
        { id: 101, name: "Organic Tomatoes", price: 4.99, quantity: 15, image: "🍅" },
        { id: 102, name: "Fresh Basil", price: 2.99, quantity: 20, image: "🌿" },
        { id: 103, name: "Cherry Tomatoes", price: 5.99, quantity: 8, image: "🍒" },
      ]
    },
    {
      id: 2,
      name: "Meadow's Honey & Herbs",
      image: "🐝",
      rating: 4.9,
      reviews: 89,
      location: "3 miles away",
      badge: "Certified Organic",
      products: [
        { id: 201, name: "Raw Honey", price: 12.99, quantity: 10, image: "🍯" },
        { id: 202, name: "Lavender Bundle", price: 6.99, quantity: 12, image: "💜" },
        { id: 203, name: "Herb Mix", price: 4.49, quantity: 18, image: "🌱" },
      ]
    },
    {
      id: 3,
      name: "Green Garden Co.",
      image: "🥬",
      rating: 4.7,
      reviews: 156,
      location: "7 miles away",
      badge: "Sustainable",
      products: [
        { id: 301, name: "Leafy Greens Mix", price: 5.49, quantity: 12, image: "🥗" },
        { id: 302, name: "Bell Peppers", price: 3.99, quantity: 20, image: "🫑" },
        { id: 303, name: "Cucumber Bundle", price: 4.99, quantity: 15, image: "🥒" },
      ]
    },
    {
      id: 4,
      name: "Berry Bliss Farm",
      image: "🫐",
      rating: 4.9,
      reviews: 203,
      location: "4 miles away",
      badge: "Fresh Daily",
      products: [
        { id: 401, name: "Blueberries", price: 7.99, quantity: 8, image: "🫐" },
        { id: 402, name: "Strawberries", price: 6.99, quantity: 12, image: "🍓" },
        { id: 403, name: "Raspberry Mix", price: 8.99, quantity: 6, image: "🫐" },
      ]
    }
  ];

  // Add to cart
  const addToCart = (product, vendorId) => {
    const vendor = vendors.find(v => v.id === vendorId);
    const cartItem = {
      ...product,
      vendorId,
      vendorName: vendor.name,
      cartId: `${vendorId}-${product.id}-${Date.now()}`
    };
    setCart([...cart, cartItem]);
  };

  // Remove from cart
  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  // Update cart quantity
  const updateQuantity = (cartId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartId);
    } else {
      setCart(cart.map(item =>
        item.cartId === cartId ? { ...item, quantity } : item
      ));
    }
  };

  // Toggle wishlist
  const toggleWishlist = (productId) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const filteredVendors = vendors.filter(vendor =>
    vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vendor.products.some(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Login/Register
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center p-4">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Outfit:wght@400;500;600;700&display=swap');
          * { font-family: 'Outfit', sans-serif; }
          .display-font { font-family: 'Playfair Display', serif; }
        `}</style>
        
        <div className="w-full max-w-md">
          <div className="text-center mb-12">
            <div className="text-6xl mb-4">🌱</div>
            <h1 className="text-4xl font-bold display-font text-amber-900 mb-2">FreshLocal</h1>
            <p className="text-amber-700">Your neighborhood farmers market, delivered</p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-500 focus:outline-none bg-amber-50"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-500 focus:outline-none bg-amber-50"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={() => {
                  setCurrentUser({ email: "customer@example.com", name: "Jamie" });
                  setUserType('customer');
                  setCurrentPage('home');
                }}
                className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold py-3 rounded-xl hover:shadow-lg transition-all duration-300"
              >
                Shop
              </button>
              <button
                onClick={() => {
                  setCurrentUser({ email: "vendor@example.com", name: "Alex" });
                  setUserType('vendor');
                  setCurrentPage('vendor-dashboard');
                }}
                className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold py-3 rounded-xl hover:shadow-lg transition-all duration-300"
              >
                Sell
              </button>
            </div>
          </div>

          <p className="text-center text-sm text-gray-600 mt-6">Demo: Click Shop or Sell to explore</p>
        </div>
      </div>
    );
  }

  // Customer Home Page
  if (currentPage === 'home' && userType === 'customer') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Outfit:wght@400;500;600;700&display=swap');
          * { font-family: 'Outfit', sans-serif; }
          .display-font { font-family: 'Playfair Display', serif; }
          .vendor-card {
            transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          }
          .vendor-card:hover {
            transform: translateY(-8px);
          }
          .product-grid {
            animation: fadeInUp 0.6s ease-out;
          }
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>

        {/* Header */}
        <div className="bg-white border-b-2 border-amber-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🌱</span>
              <h1 className="text-2xl font-bold display-font text-amber-900">FreshLocal</h1>
            </div>
            
            <div className="hidden md:flex flex-1 mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-3 text-amber-400" size={20} />
                <input
                  type="text"
                  placeholder="Search vendors or products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-full border-2 border-amber-200 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setCurrentPage('cart')}
                className="relative p-2 hover:bg-amber-100 rounded-full transition-all"
              >
                <ShoppingCart className="text-amber-700" size={24} />
                {cart.length > 0 && (
                  <span className="absolute top-0 right-0 bg-orange-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
                    {cart.length}
                  </span>
                )}
              </button>
              
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 hover:bg-amber-100 rounded-full transition-all md:hidden"
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>

              <button
                onClick={() => {
                  setCurrentUser(null);
                  setUserType(null);
                  setCurrentPage('home');
                  setCart([]);
                }}
                className="hidden md:flex items-center gap-2 text-gray-600 hover:text-amber-700 transition-all"
              >
                <LogOut size={20} /> Logout
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden px-4 pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-amber-400" size={18} />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border-2 border-amber-200 focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 py-12">
          {/* Hero Section */}
          {searchQuery === '' && (
            <div className="mb-12 bg-gradient-to-r from-emerald-500 via-amber-500 to-orange-500 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
              <div className="absolute -right-20 -top-20 text-8xl opacity-10">🥕</div>
              <div className="absolute -left-10 -bottom-10 text-7xl opacity-10">🍅</div>
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold display-font mb-3">Support Local Farmers</h2>
                <p className="text-lg opacity-95 max-w-xl">Fresh, organic, and delicious food directly from your neighborhood farms. Shop now and taste the difference!</p>
              </div>
            </div>
          )}

          {/* Vendor Grid */}
          <div>
            <h3 className="text-2xl font-bold display-font text-gray-900 mb-8">
              {searchQuery ? `Search Results (${filteredVendors.length})` : 'Featured Vendors'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 product-grid">
              {filteredVendors.map((vendor) => (
                <div
                  key={vendor.id}
                  onClick={() => {
                    setSelectedVendor(vendor);
                    setCurrentPage('vendor-detail');
                  }}
                  className="vendor-card bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl cursor-pointer border-2 border-transparent hover:border-amber-300"
                >
                  <div className="bg-gradient-to-br from-amber-200 to-orange-200 h-32 flex items-center justify-center text-6xl">
                    {vendor.image}
                  </div>
                  
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-bold text-gray-900 text-lg">{vendor.name}</h4>
                        <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                          <MapPin size={14} /> {vendor.location}
                        </p>
                      </div>
                      <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap">
                        {vendor.badge}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 mb-3">
                      <Star size={16} className="fill-amber-500 text-amber-500" />
                      <span className="font-bold text-gray-900">{vendor.rating}</span>
                      <span className="text-gray-600 text-sm">({vendor.reviews})</span>
                    </div>

                    <p className="text-sm text-gray-700 mb-4">{vendor.products.length} products available</p>
                    
                    <button className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold py-2 rounded-lg hover:shadow-lg transition-all">
                      View Store
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Vendor Detail Page
  if (currentPage === 'vendor-detail' && selectedVendor && userType === 'customer') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Outfit:wght@400;500;600;700&display=swap');
          * { font-family: 'Outfit', sans-serif; }
          .display-font { font-family: 'Playfair Display', serif; }
          .product-card {
            transition: all 0.3s ease;
          }
          .product-card:hover {
            transform: translateY(-4px);
          }
        `}</style>

        {/* Header */}
        <div className="bg-white border-b-2 border-amber-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-2 text-amber-700 hover:text-amber-900 font-semibold"
            >
              ← Back
            </button>
            <button
              onClick={() => setCurrentPage('cart')}
              className="relative p-2 hover:bg-amber-100 rounded-full transition-all"
            >
              <ShoppingCart className="text-amber-700" size={24} />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-orange-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Vendor Header */}
        <div className="bg-gradient-to-r from-amber-200 to-orange-200 py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-start gap-6">
              <div className="text-7xl">{selectedVendor.image}</div>
              <div className="flex-1">
                <h1 className="text-4xl font-bold display-font text-gray-900 mb-3">{selectedVendor.name}</h1>
                <div className="flex items-center gap-6 mb-4">
                  <div className="flex items-center gap-1">
                    <Star size={20} className="fill-amber-600 text-amber-600" />
                    <span className="text-xl font-bold text-gray-900">{selectedVendor.rating}</span>
                    <span className="text-gray-700">({selectedVendor.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <MapPin size={18} /> {selectedVendor.location}
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="bg-emerald-100 text-emerald-700 font-bold px-3 py-1 rounded-full text-sm">
                    {selectedVendor.badge}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold display-font text-gray-900 mb-8">Products</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedVendor.products.map((product) => (
              <div key={product.id} className="product-card bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl border-2 border-amber-100">
                <div className="bg-gradient-to-br from-amber-100 to-orange-100 h-40 flex items-center justify-center text-6xl">
                  {product.image}
                </div>
                
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{product.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">
                        Stock: <span className="font-semibold text-green-600">{product.quantity}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="p-2 hover:bg-pink-100 rounded-lg transition-all"
                    >
                      <Heart
                        size={20}
                        className={wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}
                      />
                    </button>
                  </div>

                  <div className="mb-4">
                    <p className="text-3xl font-bold text-amber-600">${product.price.toFixed(2)}</p>
                  </div>

                  <button
                    onClick={() => addToCart(product, selectedVendor.id)}
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold py-3 rounded-lg hover:shadow-lg transition-all"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Cart Page
  if (currentPage === 'cart' && userType === 'customer') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Outfit:wght@400;500;600;700&display=swap');
          * { font-family: 'Outfit', sans-serif; }
          .display-font { font-family: 'Playfair Display', serif; }
        `}</style>

        {/* Header */}
        <div className="bg-white border-b-2 border-amber-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-2 text-amber-700 hover:text-amber-900 font-semibold"
            >
              ← Continue Shopping
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold display-font text-gray-900 mb-8">Your Cart</h1>

          {cart.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🛒</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
              <p className="text-gray-600 mb-6">Start adding fresh products from your favorite vendors!</p>
              <button
                onClick={() => setCurrentPage('home')}
                className="bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:shadow-lg transition-all"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.cartId} className="bg-white rounded-2xl p-6 border-2 border-amber-100 shadow-sm hover:shadow-md transition-all">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="text-5xl">{item.image}</div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-600 font-semibold mb-1">{item.vendorName}</p>
                          <h3 className="font-bold text-lg text-gray-900">{item.name}</h3>
                          <p className="text-2xl font-bold text-amber-600 mt-2">${item.price.toFixed(2)}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.cartId)}
                          className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-all"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>

                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                          className="p-2 hover:bg-gray-200 rounded-lg transition-all"
                        >
                          <Minus size={18} />
                        </button>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.cartId, parseInt(e.target.value) || 1)}
                          className="w-16 text-center border-2 border-amber-200 rounded-lg py-1 font-bold"
                          min="1"
                        />
                        <button
                          onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                          className="p-2 hover:bg-gray-200 rounded-lg transition-all"
                        >
                          <Plus size={18} />
                        </button>
                        <span className="ml-auto text-lg font-bold text-gray-900">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border-2 border-amber-200 sticky top-20">
                  <h3 className="font-bold text-xl text-gray-900 mb-6 display-font">Order Summary</h3>
                  
                  <div className="space-y-3 mb-6 pb-6 border-b-2 border-amber-300">
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal:</span>
                      <span className="font-bold">${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Delivery:</span>
                      <span className="font-bold">Free</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Tax:</span>
                      <span className="font-bold">${(cartTotal * 0.08).toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between mb-6">
                    <span className="font-bold text-lg text-gray-900">Total:</span>
                    <span className="font-bold text-2xl text-amber-600">${(cartTotal * 1.08).toFixed(2)}</span>
                  </div>

                  <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-4 rounded-xl hover:shadow-lg transition-all text-lg">
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Vendor Dashboard
  if (currentPage === 'vendor-dashboard' && userType === 'vendor') {
    const [vendorListings] = useState([
      { id: 101, name: "Organic Tomatoes", price: 4.99, quantity: 15, sold: 42 },
      { id: 102, name: "Fresh Basil", price: 2.99, quantity: 20, sold: 58 },
    ]);

    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Outfit:wght@400;500;600;700&display=swap');
          * { font-family: 'Outfit', sans-serif; }
          .display-font { font-family: 'Playfair Display', serif; }
        `}</style>

        {/* Header */}
        <div className="bg-white border-b-2 border-emerald-100">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Store className="text-emerald-600" size={28} />
              <h1 className="text-2xl font-bold display-font text-gray-900">Vendor Dashboard</h1>
            </div>
            
            <button
              onClick={() => {
                setCurrentUser(null);
                setUserType(null);
                setCurrentPage('home');
              }}
              className="flex items-center gap-2 text-gray-600 hover:text-emerald-700 transition-all font-semibold"
            >
              <LogOut size={20} /> Logout
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl p-8 border-2 border-emerald-200">
              <p className="text-gray-700 font-semibold mb-2">Total Sales</p>
              <p className="text-4xl font-bold text-emerald-700">$1,247</p>
              <p className="text-sm text-gray-600 mt-2">+12% from last week</p>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-8 border-2 border-blue-200">
              <p className="text-gray-700 font-semibold mb-2">Orders</p>
              <p className="text-4xl font-bold text-blue-700">24</p>
              <p className="text-sm text-gray-600 mt-2">This month</p>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8 border-2 border-purple-200">
              <p className="text-gray-700 font-semibold mb-2">Ratings</p>
              <p className="text-4xl font-bold text-purple-700">4.8</p>
              <p className="text-sm text-gray-600 mt-2">Based on 89 reviews</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mb-12 flex gap-4">
            <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-3 px-6 rounded-xl hover:shadow-lg transition-all flex items-center gap-2">
              <Plus size={20} /> Create Listing
            </button>
            <button className="bg-white border-2 border-emerald-500 text-emerald-700 font-bold py-3 px-6 rounded-xl hover:bg-emerald-50 transition-all">
              Manage Account
            </button>
          </div>

          {/* Listings */}
          <div className="bg-white rounded-2xl shadow-md border-2 border-emerald-100 overflow-hidden">
            <div className="p-6 border-b-2 border-emerald-100">
              <h2 className="text-2xl font-bold display-font text-gray-900">Your Products</h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-emerald-50 border-b-2 border-emerald-200">
                  <tr>
                    <th className="px-6 py-4 text-left font-bold text-gray-900">Product</th>
                    <th className="px-6 py-4 text-left font-bold text-gray-900">Price</th>
                    <th className="px-6 py-4 text-left font-bold text-gray-900">Stock</th>
                    <th className="px-6 py-4 text-left font-bold text-gray-900">Sold</th>
                    <th className="px-6 py-4 text-left font-bold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {vendorListings.map((listing) => (
                    <tr key={listing.id} className="border-b border-gray-200 hover:bg-emerald-50 transition-all">
                      <td className="px-6 py-4 font-semibold text-gray-900">{listing.name}</td>
                      <td className="px-6 py-4 text-emerald-600 font-bold">${listing.price.toFixed(2)}</td>
                      <td className="px-6 py-4">
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-semibold">
                          {listing.quantity}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-900 font-semibold">{listing.sold}</td>
                      <td className="px-6 py-4">
                        <button className="text-emerald-600 hover:text-emerald-800 font-semibold">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
