import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=2000" 
          alt="Traditional Indian Food" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brown-900/90 via-brown-900/70 to-transparent"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Hero Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-saffron-500/20 text-saffron-400 border border-saffron-500/30 backdrop-blur-sm mb-6">
              <Star size={16} fill="currentColor" />
              <span className="font-medium text-sm tracking-wider uppercase">Authentic Flavours of India</span>
            </div>
            
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-cream-100 leading-tight mb-6">
              Experience the <span className="text-saffron-400 italic">Authentic Taste</span> of India
            </h1>
            
            <p className="text-lg md:text-xl text-cream-100/90 mb-10 max-w-lg font-light leading-relaxed">
              Traditional recipes, bold spices, and unforgettable flavours in the heart of Raebareli. Discover culinary excellence with every bite.
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <a 
                href="#menu"
                className="bg-saffron-500 hover:bg-saffron-400 text-brown-900 px-8 py-3.5 rounded-full font-semibold text-lg transition-all transform hover:scale-105 flex items-center gap-2"
              >
                View Menu <ArrowRight size={20} />
              </a>
              <a 
                href="#reservation"
                className="bg-transparent hover:bg-white/10 text-cream-100 border-2 border-cream-100/30 px-8 py-3.5 rounded-full font-semibold text-lg transition-all backdrop-blur-sm"
              >
                Reserve Table
              </a>
            </div>
          </motion.div>

          {/* Floating Food Cards */}
          <div className="hidden lg:block relative h-[600px]">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute top-10 left-10 w-64 bg-cream-100 dark:bg-brown-900 p-4 rounded-2xl shadow-2xl z-20 border border-white/10"
            >
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Chole_Bhature_from_Nagpur.JPG/960px-Chole_Bhature_from_Nagpur.JPG" alt="Chole Bhature" className="w-full h-40 object-cover rounded-xl mb-3" />
              <h3 className="font-serif font-bold text-lg dark:text-cream-100">Chole Bhature</h3>
              <p className="text-maroon-600 dark:text-saffron-400 font-semibold">₹150</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute top-1/2 right-0 -translate-y-1/2 w-72 bg-cream-100 dark:bg-brown-900 p-4 rounded-2xl shadow-2xl z-30 border border-white/10"
            >
              <img src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=400" alt="Butter Chicken" className="w-full h-48 object-cover rounded-xl mb-3" />
              <div className="flex justify-between items-center">
                <h3 className="font-serif font-bold text-xl dark:text-cream-100">Butter Chicken</h3>
                <div className="flex text-saffron-500 text-sm">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
              </div>
              <p className="text-maroon-600 dark:text-saffron-400 font-semibold mt-1">₹380</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute bottom-10 left-20 w-56 bg-cream-100 dark:bg-brown-900 p-3 rounded-2xl shadow-2xl z-10 border border-white/10"
            >
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Day_96_Melting_Pot.jpg/960px-Day_96_Melting_Pot.jpg" alt="Shahi Paneer" className="w-full h-32 object-cover rounded-xl mb-2" />
              <h3 className="font-serif font-bold dark:text-cream-100">Shahi Paneer</h3>
              <p className="text-maroon-600 dark:text-saffron-400 font-semibold text-sm">₹280</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
