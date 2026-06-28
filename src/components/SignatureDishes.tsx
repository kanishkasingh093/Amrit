import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { menuItems } from '../data';

export default function SignatureDishes() {
  const signatureDishes = menuItems.filter(item => item.isSignature).slice(0, 8); // Take top 8

  return (
    <section className="py-24 bg-white dark:bg-brown-950">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-12 bg-saffron-500"></div>
            <span className="text-saffron-500 font-semibold uppercase tracking-wider text-sm">Must Try</span>
            <div className="h-px w-12 bg-saffron-500"></div>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold text-brown-900 dark:text-cream-100 mb-6"
          >
            Our <span className="text-maroon-600 dark:text-saffron-400">Signature</span> Dishes
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brown-600 dark:text-cream-200 text-lg"
          >
            Handpicked favorites beloved by our guests. Prepared with traditional methods and authentic spices.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {signatureDishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-cream-50 dark:bg-brown-900 rounded-3xl overflow-hidden shadow-lg border border-black/5 dark:border-white/5 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={dish.image} 
                  alt={dish.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-brown-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-brown-900 dark:text-cream-100 shadow-md">
                  ₹{dish.price}
                </div>
                <div className="absolute top-4 left-4 bg-maroon-600/90 text-white px-2 py-1 rounded text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                  {dish.isVeg ? (
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500 border border-white"></span> VEG</span>
                  ) : (
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500 border border-white"></span> NON-VEG</span>
                  )}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif text-xl font-bold text-brown-900 dark:text-cream-100 group-hover:text-maroon-600 dark:group-hover:text-saffron-400 transition-colors">
                    {dish.name}
                  </h3>
                </div>
                
                <div className="flex items-center gap-1 text-saffron-500 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.floor(dish.rating) ? "currentColor" : "none"} className={i >= Math.floor(dish.rating) ? "text-gray-300 dark:text-gray-600" : ""} />
                  ))}
                  <span className="text-xs font-medium text-brown-500 dark:text-cream-200/50 ml-1">({dish.rating})</span>
                </div>
                
                <p className="text-brown-600 dark:text-cream-200/80 text-sm line-clamp-2">
                  {dish.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="#menu"
            className="inline-flex items-center justify-center gap-2 border-2 border-maroon-600 text-maroon-600 dark:border-saffron-400 dark:text-saffron-400 px-8 py-3 rounded-full font-semibold hover:bg-maroon-600 hover:text-white dark:hover:bg-saffron-400 dark:hover:text-brown-900 transition-all"
          >
            View Full Menu
          </a>
        </div>
      </div>
    </section>
  );
}
