import { motion } from 'motion/react';
import { ChefHat, Leaf, ShieldCheck, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';

// Counter component for animated statistics
function Counter({ end, label, suffix = '' }: { end: number, label: string, suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16); // 60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="text-center p-6 bg-white dark:bg-brown-800 rounded-2xl shadow-lg border border-maroon-100 dark:border-brown-700">
      <div className="font-serif text-4xl md:text-5xl font-bold text-maroon-600 dark:text-saffron-400 mb-2">
        {count}{suffix}
      </div>
      <div className="text-brown-600 dark:text-cream-200 font-medium uppercase tracking-wider text-sm">
        {label}
      </div>
    </div>
  );
}

export default function About() {
  const features = [
    { icon: ChefHat, title: 'Authentic Recipes', desc: 'Passed down through generations' },
    { icon: Leaf, title: 'Fresh Ingredients', desc: 'Locally sourced and carefully selected' },
    { icon: ShieldCheck, title: 'Hygienic Kitchen', desc: 'Highest standards of cleanliness' },
    { icon: Heart, title: 'Family Dining', desc: 'Welcoming atmosphere for everyone' },
  ];

  return (
    <section id="about" className="py-24 bg-cream-100 dark:bg-brown-900 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Collage */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600" 
                alt="Restaurant Ambience" 
                className="rounded-2xl rounded-tr-[4rem] w-full h-64 object-cover shadow-xl"
              />
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/7/7d/Chef_preparing_naan_to_be_baked_in_a_tandoori.jpeg" 
                alt="Chef preparing food" 
                className="rounded-2xl rounded-bl-[4rem] w-full h-64 object-cover shadow-xl mt-8"
              />
            </div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-maroon-600 text-saffron-400 p-6 rounded-full shadow-2xl border-4 border-cream-100 dark:border-brown-900">
              <div className="text-center">
                <span className="block font-serif text-3xl font-bold">15+</span>
                <span className="text-xs uppercase tracking-widest">Years</span>
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-saffron-500"></div>
              <span className="text-saffron-500 font-semibold uppercase tracking-wider text-sm">Our Story</span>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-brown-900 dark:text-cream-100 leading-tight">
              A Legacy of <span className="text-maroon-600 dark:text-saffron-400">Culinary Excellence</span> in Raebareli
            </h2>
            
            <p className="text-brown-600 dark:text-cream-200 mb-6 text-lg leading-relaxed">
              At Amritsari Haveli, we bring the rich, vibrant flavors of Punjab and North India right to your table. Founded on the principles of traditional Indian hospitality (Atithi Devo Bhava), our restaurant has grown to become Raebareli's most loved dining destination.
            </p>
            
            <p className="text-brown-600 dark:text-cream-200 mb-10 text-lg leading-relaxed">
              Every dish is crafted using authentic traditional recipes, rich Indian spices, and the freshest ingredients. Whether you are craving our signature Amritsari Kulcha, a hearty Dal Makhani, or delightful Indian sweets, we promise an unforgettable experience.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="bg-maroon-50 dark:bg-brown-800 p-3 rounded-xl text-maroon-600 dark:text-saffron-400 shrink-0">
                    <feature.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brown-900 dark:text-cream-100 mb-1">{feature.title}</h4>
                    <p className="text-sm text-brown-500 dark:text-cream-200/70">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20"
        >
          <Counter end={10000} label="Happy Customers" suffix="+" />
          <Counter end={50} label="Signature Dishes" suffix="+" />
          <Counter end={15} label="Years of Service" suffix="+" />
        </motion.div>
      </div>
    </section>
  );
}
