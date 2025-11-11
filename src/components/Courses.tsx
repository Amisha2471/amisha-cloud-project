import { GraduationCap, Clock, Users, Award } from 'lucide-react';

export default function Courses() {
  const courses = [
    {
      title: 'Wedding Cake Design',
      duration: '3 Months',
      students: 'Small Batch',
      price: '₹45,000',
      features: [
        'Multi-tier cake construction',
        'Advanced decoration techniques',
        'Sugar flowers & figurines',
        'Professional finishing'
      ]
    },
    {
      title: 'Cookie & Cupcake Mastery',
      duration: '6 Weeks',
      students: 'Small Batch',
      price: '₹28,000',
      features: [
        'Various cookie techniques',
        'Creative cupcake designs',
        'Icing & frosting methods',
        'Flavor combinations'
      ]
    },
    {
      title: 'Professional Cake Baking',
      duration: '2 Months',
      students: 'Small Batch',
      price: '₹35,000',
      features: [
        'Regular & dry cake recipes',
        'Texture & moisture control',
        'Professional baking methods',
        'Recipe development'
      ]
    },
    {
      title: 'Basic Cooking Essentials',
      duration: '1 Month',
      students: 'Small Batch',
      price: '₹22,000',
      features: [
        'Fundamental cooking techniques',
        'Ingredient knowledge',
        'Kitchen management',
        'Recipe fundamentals'
      ]
    },
    {
      title: 'Pancake & Breakfast Items',
      duration: '4 Weeks',
      students: 'Small Batch',
      price: '₹18,000',
      features: [
        'Perfect pancake techniques',
        'Breakfast pastries',
        'Batter consistency',
        'Creative toppings'
      ]
    },
    {
      title: 'Complete Professional Course',
      duration: '6 Months',
      students: 'Limited Seats',
      price: '₹95,000',
      features: [
        'All baking techniques',
        'Business management basics',
        'Recipe portfolio',
        'Certificate of Excellence'
      ],
      featured: true
    }
  ];

  return (
    <section id="courses" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Baking Courses</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional training programs designed to turn your passion into expertise
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${
                course.featured
                  ? 'from-rose-500 to-amber-500 text-white'
                  : 'from-gray-50 to-white'
              } rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 ${
                course.featured ? 'md:col-span-2 lg:col-span-1 ring-4 ring-rose-200' : ''
              }`}
            >
              {course.featured && (
                <div className="bg-white text-rose-500 px-4 py-1 rounded-full text-sm font-bold inline-block mb-4">
                  MOST POPULAR
                </div>
              )}
              <h3 className={`text-2xl font-bold mb-4 ${course.featured ? 'text-white' : 'text-gray-900'}`}>
                {course.title}
              </h3>

              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center space-x-2">
                  <Clock className={`h-5 w-5 ${course.featured ? 'text-white' : 'text-rose-500'}`} />
                  <span className={`text-sm ${course.featured ? 'text-white' : 'text-gray-600'}`}>
                    {course.duration}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className={`h-5 w-5 ${course.featured ? 'text-white' : 'text-rose-500'}`} />
                  <span className={`text-sm ${course.featured ? 'text-white' : 'text-gray-600'}`}>
                    {course.students}
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <span className={`text-4xl font-bold ${course.featured ? 'text-white' : 'text-rose-500'}`}>
                  {course.price}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {course.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start space-x-3">
                    <Award className={`h-5 w-5 mt-0.5 flex-shrink-0 ${
                      course.featured ? 'text-white' : 'text-rose-500'
                    }`} />
                    <span className={course.featured ? 'text-white' : 'text-gray-600'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-lg font-semibold transition-all ${
                course.featured
                  ? 'bg-white text-rose-500 hover:bg-gray-100'
                  : 'bg-rose-500 text-white hover:bg-rose-600'
              }`}>
                Enroll Now
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-amber-50 rounded-xl p-8">
          <GraduationCap className="h-12 w-12 text-amber-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Premium Learning Experience</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our courses are priced to reflect the premium quality of instruction, materials,
            and hands-on experience you'll receive. Small batch sizes ensure personalized attention
            and professional-grade training.
          </p>
        </div>
      </div>
    </section>
  );
}
