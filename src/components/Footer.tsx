import { Cake, Facebook, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Cake className="h-8 w-8 text-rose-500" />
              <span className="text-2xl font-bold">Crystal Bakery</span>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Ludhiana's premier destination for artisanal baked goods and professional baking education.
              Crafting memories one cake at a time.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-rose-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-rose-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-rose-500 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-rose-500 transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-rose-500 transition-colors">About Us</a></li>
              <li><a href="#products" className="text-gray-400 hover:text-rose-500 transition-colors">Products</a></li>
              <li><a href="#courses" className="text-gray-400 hover:text-rose-500 transition-colors">Courses</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-rose-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Our Specialties</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Wedding Cakes</li>
              <li>Custom Cookies</li>
              <li>Cupcakes</li>
              <li>Pancakes</li>
              <li>Dry Cakes</li>
              <li>Professional Training</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Crystal Bakery, Ludhiana. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
