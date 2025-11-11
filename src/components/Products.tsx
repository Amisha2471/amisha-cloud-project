import { Cake, Cookie, IceCream, Coffee } from 'lucide-react';

export default function Products() {
  const products = [
    {
      name: 'Wedding Cakes',
      description: 'Exquisite custom cakes for your special day',
      icon: Cake,
      image: 'https://images.pexels.com/photos/1721934/pexels-photo-1721934.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'rose'
    },
    {
      name: 'Cookies',
      description: 'Freshly baked cookies in multiple flavors',
      icon: Cookie,
      image: 'https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'amber'
    },
    {
      name: 'Cupcakes',
      description: 'Delightful cupcakes with creative toppings',
      icon: IceCream,
      image: 'https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'rose'
    },
    {
      name: 'Regular Cakes',
      description: 'Birthday cakes and celebration specials',
      icon: Cake,
      image: 'https://images.pexels.com/photos/140831/pexels-photo-140831.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'amber'
    },
    {
      name: 'Pancakes',
      description: 'Fluffy pancakes perfect for breakfast',
      icon: Coffee,
      image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'rose'
    },
    {
      name: 'Dry Cakes',
      description: 'Perfect tea-time companions',
      icon: Coffee,
      image: 'https://images.pexels.com/photos/1721934/pexels-photo-1721934.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'amber'
    }
  ];

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-white to-rose-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Products</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Handcrafted with love, baked to perfection
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <div key={index} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute top-4 right-4 bg-${product.color}-500 p-3 rounded-full shadow-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600">{product.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
