import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search } from 'lucide-react';
import { menuItems } from '../data';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'North Indian', 'Punjabi Specials', 'South Indian', 'Desserts', 'Sweets', 'Beverages'];

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="py-24 bg-cream-100 dark:bg-brown-900">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-12 bg-maroon-600 dark:bg-saffron-500"></div>
            <span className="text-maroon-600 dark:text-saffron-500 font-semibold uppercase tracking-wider text-sm">Discover</span>
            <div className="h-px w-12 bg-maroon-600 dark:bg-saffron-500"></div>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold text-brown-900 dark:text-cream-100 mb-6"
          >
            Our <span className="text-maroon-600 dark:text-saffron-400">Exquisite</span> Menu
          </motion.h2>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          
          {/* Categories */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3 w-full md:w-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-maroon-600 text-white shadow-md'
                    : 'bg-white dark:bg-brown-800 text-brown-700 dark:text-cream-200 hover:bg-cream-200 dark:hover:bg-brown-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full bg-white dark:bg-brown-800 border border-gray-200 dark:border-brown-700 focus:outline-none focus:border-maroon-500 dark:focus:border-saffron-500 text-brown-900 dark:text-cream-100 transition-colors shadow-sm"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-brown-950 shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-brown-800"
              >
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-24 h-24 md:w-32 md:h-32 rounded-xl object-cover flex-shrink-0"
                />
                
                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-serif font-bold text-lg md:text-xl text-brown-900 dark:text-cream-100">
                      {item.name}
                    </h3>
                    <span className="font-bold text-maroon-600 dark:text-saffron-400 whitespace-nowrap ml-4">
                      ₹{item.price}
                    </span>
                  </div>
                  
                  <p className="text-sm text-brown-500 dark:text-cream-200/70 mb-2 line-clamp-2">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center gap-3 mt-auto">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${
                      item.isVeg ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {item.isVeg ? 'Veg' : 'Non-Veg'}
                    </span>
                    <span className="text-xs text-brown-400 dark:text-brown-500 font-medium">
                      {item.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-brown-500 dark:text-cream-200/70 text-lg">No dishes found matching your search.</p>
          </div>
        )}

      </div>
    </section>
  );
}
