import { ChefHat } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-16 bg-gradient-to-br from-rose-50 via-white to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 bg-rose-100 px-4 py-2 rounded-full mb-6">
              <ChefHat className="h-5 w-5 text-rose-600" />
              <span className="text-sm font-semibold text-rose-600">Premium Bakery & Learning Institute</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Welcome to <span className="text-rose-500">Crystal Bakery</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Discover the art of baking with Ludhiana's finest bakery and premier baking institute.
              From delicious treats to professional training, we bring sweetness to every moment.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#products" className="bg-rose-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-rose-600 transition-colors shadow-lg hover:shadow-xl">
                Our Products
              </a>
              <a href="#courses" className="bg-white text-rose-500 px-8 py-3 rounded-lg font-semibold border-2 border-rose-500 hover:bg-rose-50 transition-colors">
                Learn Baking
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-rose-200 to-amber-200 overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1070850/pexels-photo-1070850.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Bakery Display"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
              <p className="text-3xl font-bold text-rose-500">15+</p>
              <p className="text-gray-600 font-medium">Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
