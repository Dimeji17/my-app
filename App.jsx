import { useState, useEffect } from "react";

const PRODUCTS = [
  { id: 1, title: "Vintage Polaroid Camera", price: 299, category: "Electronics", seller: "John Doe", location: "New York, NY", image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80", badge: "Popular" },
  { id: 2, title: "Designer Leather Jacket", price: 189, category: "Fashion", seller: "Fashion Hub", location: "Los Angeles, CA", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80" },
  { id: 3, title: "Mountain Bike", price: 450, category: "Sports", seller: "Mike Johnson", location: "Denver, CO", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", badge: "New" },
  { id: 4, title: "Modern Floor Lamp", price: 75, category: "Home & Garden", seller: "HomeGoods Store", location: "Seattle, WA", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80" },
  { id: 5, title: "Sony Headphones", price: 120, category: "Electronics", seller: "AudioWorld", location: "Chicago, IL", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80", badge: "Hot" },
  { id: 6, title: "Minimalist Watch", price: 210, category: "Fashion", seller: "TimePiece Co", location: "Austin, TX", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80" },
  { id: 7, title: "Garden Starter Kit", price: 45, category: "Home & Garden", seller: "GreenThumb", location: "Portland, OR", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80" },
  { id: 8, title: "Classic Novels Set", price: 38, category: "Books", seller: "BookNook", location: "Boston, MA", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80" },
  { id: 9, title: "Yoga Mat Pro", price: 65, category: "Sports", seller: "ZenFit", location: "Miami, FL", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80" },
  { id: 10, title: "LEGO Architecture Set", price: 89, category: "Toys", seller: "PlayHouse", location: "San Diego, CA", image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&q=80", badge: "Popular" },
  { id: 11, title: "Mechanical Keyboard", price: 155, category: "Electronics", seller: "TechDesk", location: "San Jose, CA", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80" },
  { id: 12, title: "Ceramic Vase Set", price: 58, category: "Home & Garden", seller: "ArtisanHome", location: "Nashville, TN", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80" },
];

const CATEGORIES = ["All", "Electronics", "Fashion", "Home & Garden", "Sports", "Books", "Toys"];

const BADGE_COLORS = {
  Popular: "bg-pink-100 text-pink-700",
  New: "bg-emerald-100 text-emerald-700",
  Hot: "bg-orange-100 text-orange-700",
};

function AuthModal({ mode, onClose, onSwitch, onLogin }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handle = () => {
    if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
    if (mode === "signup" && !form.name) { setError("Name is required."); return; }
    onLogin({ name: form.name || form.email.split("@")[0], email: form.email });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-8 relative" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl">✕</button>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">M</span>
          </div>
          <span className="font-bold text-gray-900 text-lg">MarketPlace</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-1">{mode === "login" ? "Welcome back" : "Create account"}</h2>
        <p className="text-gray-500 text-sm mb-6">{mode === "login" ? "Sign in to your account" : "Join thousands of sellers & buyers"}</p>
        {error && <div className="bg-red-50 text-red-600 text-sm rounded-lg px-4 py-2 mb-4">{error}</div>}
        {mode === "signup" && (
          <input className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm mb-3 outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition" placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        )}
        <input className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm mb-3 outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition" placeholder="Email address" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm mb-5 outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition" placeholder="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        <button onClick={handle} className="w-full bg-pink-500 hover:bg-pink-600 active:scale-[0.98] text-white font-semibold py-3 rounded-xl transition-all">{mode === "login" ? "Sign In" : "Create Account"}</button>
        <p className="text-center text-sm text-gray-500 mt-4">
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button onClick={onSwitch} className="text-pink-500 font-medium hover:underline">{mode === "login" ? "Sign up" : "Sign in"}</button>
        </p>
      </div>
    </div>
  );
}

function SellModal({ onClose, onPost }) {
  const [form, setForm] = useState({ title: "", price: "", category: "Electronics", location: "", description: "" });
  const [submitted, setSubmitted] = useState(false);

  const handle = () => {
    if (!form.title || !form.price || !form.location) return;
    onPost(form);
    setSubmitted(true);
    setTimeout(() => { onClose(); }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-8 relative max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl">✕</button>
        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">✓</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Item Listed!</h3>
            <p className="text-gray-500 text-sm">Your item is now live on MarketPlace.</p>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">List an Item</h2>
            <div className="space-y-3">
              <input className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition" placeholder="Item title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <input className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition" placeholder="Price ($)" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
                <select className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition bg-white" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <input className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition" placeholder="Location (e.g. Lagos, NG)" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
              <textarea className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition resize-none" placeholder="Description (optional)" rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>
            <button onClick={handle} disabled={!form.title || !form.price || !form.location} className="w-full mt-5 bg-pink-500 hover:bg-pink-600 disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] text-white font-semibold py-3 rounded-xl transition-all">Post Listing</button>
          </>
        )}
      </div>
    </div>
  );
}

function ProductCard({ product, onLike, liked, user, onAuthNeeded }) {
  const handleLike = () => {
    if (!user) { onAuthNeeded(); return; }
    onLike(product.id);
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer border border-gray-100">
      <div className="relative overflow-hidden h-52">
        <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        {product.badge && (
          <span className={`absolute top-3 left-3 text-xs font-semibold px-2 py-1 rounded-full ${BADGE_COLORS[product.badge]}`}>{product.badge}</span>
        )}
        <button onClick={handleLike} className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow transition-all hover:scale-110 ${liked ? "text-pink-500" : "text-gray-400"}`}>
          {liked ? "♥" : "♡"}
        </button>
        <span className="absolute bottom-3 left-3 text-xs bg-white/90 text-gray-600 font-medium px-2 py-0.5 rounded-full">{product.category}</span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-base mb-1 leading-snug">{product.title}</h3>
        <p className="text-pink-500 font-bold text-xl mb-3">${product.price.toLocaleString()}</p>
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <span>👤</span><span className="text-gray-600 font-medium">{product.seller}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-1">
          <span>📍</span><span>{product.location}</span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [liked, setLiked] = useState(new Set());
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState(null);
  const [showSell, setShowSell] = useState(false);
  const [products, setProducts] = useState(PRODUCTS);
  const [sortBy, setSortBy] = useState("default");
  const [menuOpen, setMenuOpen] = useState(false);

  const filtered = products
    .filter(p => (activeCategory === "All" || p.category === activeCategory) &&
      (search === "" || p.title.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase())))
    .sort((a, b) => sortBy === "price-asc" ? a.price - b.price : sortBy === "price-desc" ? b.price - a.price : 0);

  const toggleLike = (id) => {
    setLiked(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handlePost = (form) => {
    const newProduct = {
      id: Date.now(),
      title: form.title,
      price: parseInt(form.price),
      category: form.category,
      seller: user.name,
      location: form.location,
      image: `https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80`,
    };
    setProducts(prev => [newProduct, ...prev]);
  };

  return (
    <div className="min-h-screen bg-pink-50/40">
      {authMode && (
        <AuthModal
          mode={authMode}
          onClose={() => setAuthMode(null)}
          onSwitch={() => setAuthMode(m => m === "login" ? "signup" : "login")}
          onLogin={(u) => setUser(u)}
        />
      )}
      {showSell && user && <SellModal onClose={() => setShowSell(false)} onPost={handlePost} />}

      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center h-16 gap-4">
          <div className="flex items-center gap-2 mr-4 flex-shrink-0">
            <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
            <span className="font-bold text-gray-900 text-lg hidden sm:block">MarketPlace</span>
          </div>
          <div className="flex-1 relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
            <input
              type="text"
              placeholder="Search for items..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-full pl-9 pr-4 py-2 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition"
            />
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {user ? (
              <>
                <button onClick={() => setShowSell(true)} className="hidden sm:flex items-center gap-1.5 bg-pink-500 hover:bg-pink-600 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all active:scale-[0.98]">
                  + Sell Item
                </button>
                <div className="relative">
                  <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center gap-2 text-sm font-medium text-gray-700 px-3 py-2 rounded-full hover:bg-gray-100 transition">
                    <div className="w-7 h-7 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center font-bold text-xs">{user.name[0].toUpperCase()}</div>
                    <span className="hidden md:block">{user.name}</span>
                  </button>
                  {menuOpen && (
                    <div className="absolute right-0 top-12 bg-white rounded-xl shadow-lg border border-gray-100 w-44 py-2 z-50">
                      <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">My Listings</button>
                      <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Saved ({liked.size})</button>
                      <hr className="my-1 border-gray-100" />
                      <button onClick={() => { setUser(null); setMenuOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50">Sign Out</button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <button onClick={() => setAuthMode("login")} className="text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-2 rounded-full hover:bg-gray-100 transition">Sign In</button>
                <button onClick={() => setAuthMode("signup")} className="hidden sm:block bg-pink-500 hover:bg-pink-600 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all active:scale-[0.98]">Sign Up</button>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Category tabs + sort */}
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide flex-1">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat ? "bg-pink-500 text-white shadow-md shadow-pink-200" : "bg-white text-gray-600 hover:bg-pink-50 border border-gray-200"}`}
              >{cat}</button>
            ))}
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="flex-shrink-0 border border-gray-200 rounded-full px-3 py-2 text-sm text-gray-600 bg-white outline-none focus:border-pink-400 cursor-pointer">
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500"><span className="font-semibold text-gray-700">{filtered.length}</span> items {search && `for "${search}"`}</p>
          {user && (
            <button onClick={() => setShowSell(true)} className="sm:hidden flex items-center gap-1.5 bg-pink-500 text-white text-sm font-semibold px-4 py-2 rounded-full">
              + Sell
            </button>
          )}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                liked={liked.has(p.id)}
                onLike={toggleLike}
                user={user}
                onAuthNeeded={() => setAuthMode("login")}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No items found</h3>
            <p className="text-gray-400 text-sm">Try a different search or category</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-gray-200 bg-white py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">M</span>
            </div>
            <span className="font-bold text-gray-800">MarketPlace</span>
          </div>
          <p className="text-xs text-gray-400">© 2026 MarketPlace. Buy & sell anything.</p>
          <div className="flex gap-4 text-xs text-gray-400">
            <a href="#" className="hover:text-pink-500 transition">Privacy</a>
            <a href="#" className="hover:text-pink-500 transition">Terms</a>
            <a href="#" className="hover:text-pink-500 transition">Help</a>
          </div>
        </div>
      </footer>

      {/* Floating help button */}
      <button className="fixed bottom-6 right-6 w-10 h-10 bg-white border border-gray-200 rounded-full shadow-lg flex items-center justify-center text-gray-500 hover:text-pink-500 hover:border-pink-300 transition text-sm font-bold z-30">?</button>
    </div>
  );
}
