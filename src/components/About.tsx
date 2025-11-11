import { Award, Users, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Crystal Bakery</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A perfect blend of artisanal baking and professional education in the heart of Ludhiana
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-rose-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-rose-500 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
              <Award className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Premium Quality</h3>
            <p className="text-gray-600 leading-relaxed">
              We use only the finest ingredients to create exceptional baked goods that delight every palate.
            </p>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-amber-500 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
              <Users className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Expert Training</h3>
            <p className="text-gray-600 leading-relaxed">
              Learn from professional chefs with years of experience in the art and science of baking.
            </p>
          </div>

          <div className="bg-gradient-to-br from-rose-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-rose-500 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
              <Sparkles className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Variety of Flavors</h3>
            <p className="text-gray-600 leading-relaxed">
              From classic to contemporary, we offer an extensive range of flavors and styles to suit every taste.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
