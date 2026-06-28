import { UtensilsCrossed, Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-cream-50 dark:bg-brown-950 text-brown-900 dark:text-cream-100 pt-20 pb-10 border-t border-brown-200 dark:border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="bg-maroon-600 text-saffron-400 p-2 rounded-full">
                <UtensilsCrossed size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold leading-none text-brown-900 dark:text-white">Amritsari</span>
                <span className="font-serif text-lg leading-none tracking-[0.2em] text-saffron-500 dark:text-saffron-400">HAVELI</span>
              </div>
            </a>
            <p className="text-black dark:text-gray-200 text-sm leading-relaxed mb-6 font-medium">
              Experience the authentic taste of India with our traditional Punjabi and North Indian specialties. Serving love in Raebareli for over 15 years.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-brown-900/10 dark:bg-white/5 flex items-center justify-center text-brown-900 dark:text-white hover:bg-saffron-500 hover:text-white dark:hover:text-brown-900 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brown-900/10 dark:bg-white/5 flex items-center justify-center text-brown-900 dark:text-white hover:bg-saffron-500 hover:text-white dark:hover:text-brown-900 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brown-900/10 dark:bg-white/5 flex items-center justify-center text-brown-900 dark:text-white hover:bg-saffron-500 hover:text-white dark:hover:text-brown-900 transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-black dark:text-white">Explore</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-black dark:text-gray-200 hover:text-maroon-600 dark:hover:text-white font-medium transition-colors">Home</a></li>
              <li><a href="#about" className="text-black dark:text-gray-200 hover:text-maroon-600 dark:hover:text-white font-medium transition-colors">Our Story</a></li>
              <li><a href="#menu" className="text-black dark:text-gray-200 hover:text-maroon-600 dark:hover:text-white font-medium transition-colors">Menu</a></li>
              <li><a href="#gallery" className="text-black dark:text-gray-200 hover:text-maroon-600 dark:hover:text-white font-medium transition-colors">Gallery</a></li>
              <li><a href="#reservation" className="text-black dark:text-gray-200 hover:text-maroon-600 dark:hover:text-white font-medium transition-colors">Reservations</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-black dark:text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-black dark:text-white font-medium">
                <MapPin size={20} className="shrink-0 text-saffron-500 dark:text-saffron-400" />
                <span className="text-sm">Civil Lines, Raebareli, UP, India 229001</span>
              </li>
              <li className="flex gap-3 text-black dark:text-white font-medium">
                <Phone size={20} className="shrink-0 text-saffron-500 dark:text-saffron-400" />
                <span className="text-sm">+91 98765 43210</span>
              </li>
              <li className="flex gap-3 text-black dark:text-white font-medium">
                <Mail size={20} className="shrink-0 text-saffron-500 dark:text-saffron-400" />
                <span className="text-sm">info@amritsarihaveli.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-black dark:text-white">Newsletter</h4>
            <p className="text-black dark:text-gray-200 text-sm mb-4 font-medium">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white dark:bg-white/5 border border-brown-200 dark:border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-saffron-500 text-sm text-black dark:text-white placeholder:text-gray-500"
                required
              />
              <button 
                type="submit"
                className="bg-maroon-600 hover:bg-maroon-500 text-white font-medium py-3 rounded-lg transition-colors text-sm uppercase tracking-wider"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-brown-200 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-black dark:text-gray-400 text-sm font-medium">
            &copy; {new Date().getFullYear()} Amritsari Haveli. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm font-medium">
            <a href="#" className="text-black dark:text-gray-400 hover:text-maroon-600 dark:hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-black dark:text-gray-400 hover:text-maroon-600 dark:hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
