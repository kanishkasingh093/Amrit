import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-cream-100 dark:bg-brown-900">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-12 bg-maroon-600 dark:bg-saffron-500"></div>
            <span className="text-maroon-600 dark:text-saffron-500 font-semibold uppercase tracking-wider text-sm">Visit Us</span>
            <div className="h-px w-12 bg-maroon-600 dark:bg-saffron-500"></div>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold text-brown-900 dark:text-cream-100 mb-6"
          >
            Get In <span className="text-maroon-600 dark:text-saffron-400">Touch</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-brown-950 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-brown-800 flex flex-col items-center text-center gap-4"
          >
            <div className="bg-maroon-50 dark:bg-brown-800 p-4 rounded-full text-maroon-600 dark:text-saffron-400">
              <MapPin size={28} />
            </div>
            <div>
              <h4 className="font-bold text-brown-900 dark:text-cream-100 text-xl mb-2">Location</h4>
              <p className="text-brown-700 dark:text-cream-100">
                Civil Lines, Raebareli<br />
                Uttar Pradesh, 229001<br />
                India
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-brown-950 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-brown-800 flex flex-col items-center text-center gap-4"
          >
            <div className="bg-maroon-50 dark:bg-brown-800 p-4 rounded-full text-maroon-600 dark:text-saffron-400">
              <Phone size={28} />
            </div>
            <div>
              <h4 className="font-bold text-brown-900 dark:text-cream-100 text-xl mb-2">Contact</h4>
              <p className="text-brown-700 dark:text-cream-100">
                +91 98765 43210<br />
                +91 91234 56789
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-brown-950 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-brown-800 flex flex-col items-center text-center gap-4"
          >
            <div className="bg-maroon-50 dark:bg-brown-800 p-4 rounded-full text-maroon-600 dark:text-saffron-400">
              <Clock size={28} />
            </div>
            <div>
              <h4 className="font-bold text-brown-900 dark:text-cream-100 text-xl mb-2">Hours</h4>
              <p className="text-brown-700 dark:text-cream-100">
                Monday–Sunday<br />
                10:00 AM – 11:00 PM
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
