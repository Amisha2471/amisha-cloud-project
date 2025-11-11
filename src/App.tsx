import { useState } from 'react';
import { Cake, ShoppingCart, Heart, LogIn } from 'lucide-react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import { Auth } from './components/Auth';
import { ShoppingCart as CartComponent } from './components/ShoppingCart';
import { Favorites } from './components/Favorites';
import { Shop } from './components/Shop';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Courses from './components/Courses';
import Contact from './components/Contact';
import Footer from './components/Footer';

function AppContent() {
  const { user } = useAuth();
  const [view, setView] = useState<'home' | 'shop' | 'cart' | 'favorites' | 'auth'>('home');

  return (
    <div className="min-h-screen bg-white">
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={() => setView('home')}
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            >
              <Cake className="h-8 w-8 text-rose-500" />
              <span className="text-2xl font-bold text-gray-900">Crystal Bakery</span>
            </button>

            <div className="hidden md:flex space-x-8">
              <button
                onClick={() => setView('home')}
                className="text-gray-700 hover:text-rose-500 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => setView('shop')}
                className="text-gray-700 hover:text-rose-500 transition-colors"
              >
                Shop
              </button>
              <a href="#courses" className="text-gray-700 hover:text-rose-500 transition-colors">
                Courses
              </a>
              <a href="#contact" className="text-gray-700 hover:text-rose-500 transition-colors">
                Contact
              </a>
            </div>

            <div className="flex items-center space-x-4">
              {user && (
                <>
                  <button
                    onClick={() => setView('favorites')}
                    className="p-2 text-gray-700 hover:text-rose-500 transition-colors relative"
                  >
                    <Heart className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() => setView('cart')}
                    className="p-2 text-gray-700 hover:text-rose-500 transition-colors relative"
                  >
                    <ShoppingCart className="w-6 h-6" />
                  </button>
                </>
              )}
              <button
                onClick={() => setView(user ? 'home' : 'auth')}
                className={`p-2 rounded-lg transition-colors ${
                  user
                    ? 'bg-rose-500 text-white hover:bg-rose-600'
                    : 'bg-rose-500 text-white hover:bg-rose-600'
                }`}
              >
                {user ? `${user.email.split('@')[0]}` : <LogIn className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-16">
        {view === 'home' && (
          <>
            <Hero />
            <About />
            <Products />
            <Courses />
            <Contact />
          </>
        )}

        {view === 'shop' && (
          <Shop />
        )}

        {view === 'cart' && (
          <div className="py-16 px-4">
            <CartComponent onClose={() => setView('shop')} />
          </div>
        )}

        {view === 'favorites' && (
          <div className="py-16 px-4">
            <Favorites onClose={() => setView('shop')} />
          </div>
        )}

        {view === 'auth' && (
          <div className="py-16 px-4">
            <Auth onClose={() => setView('home')} />
          </div>
        )}

        {view !== 'home' && <Footer />}
        {view === 'home' && <Footer />}
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <FavoritesProvider>
          <AppContent />
        </FavoritesProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
