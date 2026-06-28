import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, Users, Utensils } from 'lucide-react';

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    request: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `Hello! I would like to make a reservation.
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Email:* ${formData.email}
*Date:* ${formData.date}
*Time:* ${formData.time}
*Guests:* ${formData.guests}
${formData.request ? `*Special Request:* ${formData.request}` : ''}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = '919876543210'; // The owner's WhatsApp number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    setSubmitted(true);
    setFormData({
      name: '', phone: '', email: '', date: '', time: '', guests: '2', request: ''
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="reservation" className="py-24 bg-white dark:bg-brown-950 relative">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="max-w-6xl mx-auto bg-cream-50 dark:bg-brown-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-gray-100 dark:border-brown-800">
          
          {/* Image Side */}
          <div className="lg:w-1/2 relative min-h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200" 
              alt="Restaurant Interior" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brown-900 via-brown-900/40 to-transparent flex flex-col justify-end p-10">
              <h3 className="font-serif text-3xl font-bold text-white mb-2">Book Your Table</h3>
              <p className="text-cream-200">Join us for an unforgettable dining experience at Amritsari Haveli.</p>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-1/2 p-8 md:p-12">
            <div className="mb-8">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-brown-900 dark:text-cream-100 mb-2">
                Make a Reservation
              </h2>
              <p className="text-brown-600 dark:text-cream-200/80">
                For parties larger than 10, please contact us directly.
              </p>
            </div>

            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 p-6 rounded-2xl text-center flex flex-col items-center gap-4"
              >
                <div className="w-16 h-16 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center text-green-600 dark:text-green-300">
                  <Utensils size={32} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Reservation Confirmed!</h4>
                  <p>Thank you for choosing Amritsari Haveli. We look forward to serving you.</p>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-brown-700 dark:text-cream-200 mb-1">Full Name</label>
                    <input 
                      required
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-brown-950 border border-gray-200 dark:border-brown-700 focus:outline-none focus:border-maroon-500 dark:focus:border-saffron-500 text-brown-900 dark:text-cream-100"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brown-700 dark:text-cream-200 mb-1">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-brown-950 border border-gray-200 dark:border-brown-700 focus:outline-none focus:border-maroon-500 dark:focus:border-saffron-500 text-brown-900 dark:text-cream-100"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-brown-700 dark:text-cream-200 mb-1">Date</label>
                    <div className="relative">
                      <input 
                        required
                        type="date" 
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-brown-950 border border-gray-200 dark:border-brown-700 focus:outline-none focus:border-maroon-500 dark:focus:border-saffron-500 text-brown-900 dark:text-cream-100"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brown-700 dark:text-cream-200 mb-1">Time</label>
                    <div className="relative">
                      <input 
                        required
                        type="time" 
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-brown-950 border border-gray-200 dark:border-brown-700 focus:outline-none focus:border-maroon-500 dark:focus:border-saffron-500 text-brown-900 dark:text-cream-100"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brown-700 dark:text-cream-200 mb-1">Guests</label>
                    <div className="relative">
                      <select 
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-brown-950 border border-gray-200 dark:border-brown-700 focus:outline-none focus:border-maroon-500 dark:focus:border-saffron-500 text-brown-900 dark:text-cream-100 appearance-none"
                      >
                        {[1,2,3,4,5,6,7,8,9,10].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                        ))}
                      </select>
                      <Users className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-brown-700 dark:text-cream-200 mb-1">Special Requests (Optional)</label>
                  <textarea 
                    name="request"
                    value={formData.request}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-brown-950 border border-gray-200 dark:border-brown-700 focus:outline-none focus:border-maroon-500 dark:focus:border-saffron-500 text-brown-900 dark:text-cream-100 resize-none"
                    placeholder="E.g. Anniversary celebration, window seat preferred..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-maroon-600 hover:bg-maroon-700 text-white font-semibold py-4 rounded-xl transition-colors shadow-lg shadow-maroon-600/30 text-lg"
                >
                  Confirm Reservation
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
