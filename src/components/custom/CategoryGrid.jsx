import { 
  ShoppingBag, 
  Home, 
  Car, 
  Heart, 
  Briefcase, 
  Utensils,
  GraduationCap,
  Wrench 
} from 'lucide-react';
import Link from 'next/link';

const categories = [
  { icon: ShoppingBag, name: 'Retail', count: '45,231 companies', color: 'bg-blue-100 text-blue-600' },
  { icon: Home, name: 'Home Services', count: '32,456 companies', color: 'bg-green-100 text-green-600' },
  { icon: Car, name: 'Automotive', count: '28,789 companies', color: 'bg-red-100 text-red-600' },
  { icon: Heart, name: 'Health & Medical', count: '24,567 companies', color: 'bg-pink-100 text-pink-600' },
  { icon: Briefcase, name: 'Professional Services', count: '21,345 companies', color: 'bg-purple-100 text-purple-600' },
  { icon: Utensils, name: 'Restaurants', count: '19,876 companies', color: 'bg-yellow-100 text-yellow-600' },
  { icon: GraduationCap, name: 'Education', count: '16,543 companies', color: 'bg-indigo-100 text-indigo-600' },
  { icon: Wrench, name: 'Contractors', count: '14,321 companies', color: 'bg-orange-100 text-orange-600' },
];

export default function CategoryGrid() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Browse by Category</h2>
        <p className="text-gray-600 mb-8">Find reviews in popular categories</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Link 
                key={index}
                href={`/category/${category.name.toLowerCase().replace(' & ', '-').replace(' ', '-')}`}
                className="group"
              >
                <div className="bg-white p-6 rounded-lg border border-gray-200 hover:border-green-500 hover:shadow-lg transition-all">
                  <div className={`${category.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{category.name}</h3>
                  <p className="text-gray-600 text-sm">{category.count}</p>
                  <div className="mt-4 text-green-600 font-medium text-sm group-hover:text-green-700">
                    Browse category →
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}