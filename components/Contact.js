'use client';
import { useState } from 'react';

export default function Contact({ showToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Other',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      const result = await response.json();
      
      if (response.ok && result.success) {
        showToast(result.message || 'Inquiry successfully transmitted!', true);
        
        // Formulate prefilled WhatsApp concierge message
        const whatsappMessage = `Hello Aurelian Concierge,

I would like to submit a new luxury event inquiry:
- Name: ${formData.name}
- Email: ${formData.email}
- Phone: ${formData.phone}
- Event Type: ${formData.eventType}
- Message: ${formData.message}`;

        const encodedMessage = encodeURIComponent(whatsappMessage);
        // Default concierge WhatsApp phone number (configurable in .env)
        const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919999999999';
        const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;
        
        // Open WhatsApp link in a clean new tab
        window.open(whatsappUrl, '_blank');

        setFormData({
          name: '',
          email: '',
          phone: '',
          eventType: 'Other',
          message: ''
        });
      } else {
        showToast(result.error || 'Failed to transmit inquiry details.', false);
      }
    } catch (err) {
      console.error(err);
      showToast('Network latency detected. Re-verify connectivity.', false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative pt-[100px] pb-0 bg-surface overflow-hidden z-20" id="contact">
      {/* Elegant Luxury Divider */}
      <div className="luxury-divider flex items-center justify-center gap-6 mb-20 relative z-10 reveal active section-observer">
        <div className="h-[1px] w-24 md:w-40 bg-gradient-to-r from-transparent to-[#d4af37]/60"></div>
        <div className="luxury-diamond animate-pulse-shimmer"></div>
        <div className="h-[1px] w-24 md:w-40 bg-gradient-to-l from-transparent to-[#d4af37]/60"></div>
      </div>

      <div className="max-w-container-max mx-auto px-margin-desktop relative z-10">
        <div className="glass-card rounded-3xl p-12 md:p-24 shadow-2xl reveal active section-observer">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            
            <div>
              <span className="text-primary font-label-sm text-label-sm tracking-[0.3em] uppercase block mb-4">Get In Touch</span>
              <h2 className="font-headline-lg text-headline-lg text-on-background mb-8 leading-tight">Begin Your Journey with AURELIAN</h2>
              
              <div className="space-y-12">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary">call</span>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-1">Phone</p>
                    <p className="font-body-lg text-body-lg text-on-background">+91 XXXXX XXXXX</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary">mail</span>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-1">Email</p>
                    <p className="font-body-lg text-body-lg text-on-background">yourevent@email.com</p>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} id="inquiry-form" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">Full Name</label>
                  <input 
                    id="inquiry-name" 
                    name="name" 
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-3 text-body-md transition-all placeholder:text-surface-dim" 
                    placeholder="John Doe" 
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">Email Address</label>
                  <input 
                    id="inquiry-email" 
                    name="email" 
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-3 text-body-md transition-all placeholder:text-surface-dim" 
                    placeholder="john@example.com" 
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">Phone Number</label>
                  <input 
                    id="inquiry-phone" 
                    name="phone" 
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-3 text-body-md transition-all placeholder:text-surface-dim" 
                    placeholder="+91 98765 43210" 
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">Event Category</label>
                  <select 
                    id="inquiry-event" 
                    name="eventType" 
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-3 text-body-md transition-all text-[#ede9e0] bg-[#0c0b09] border-b border-outline-variant cursor-pointer" 
                    required
                  >
                    <option value="Wedding" className="bg-[#0c0b09] text-[#ede9e0]">Luxury Wedding</option>
                    <option value="Party" className="bg-[#0c0b09] text-[#ede9e0]">Celebration & Party</option>
                    <option value="Sport" className="bg-[#0c0b09] text-[#ede9e0]">Sports Event</option>
                    <option value="Other" className="bg-[#0c0b09] text-[#ede9e0]">Other Bespoke Event</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">Message</label>
                <textarea 
                  id="inquiry-message" 
                  name="message" 
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-3 text-body-md transition-all placeholder:text-surface-dim resize-none" 
                  placeholder="Tell us about your vision..." 
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                id="inquiry-submit-btn" 
                className="w-full gradient-btn-gold py-5 font-label-sm text-label-sm uppercase tracking-widest transition-all duration-500 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Curating Inquiry...</span>
                  </>
                ) : (
                  <span>Send Inquiry</span>
                )}
              </button>
            </form>

          </div>
        </div>
      </div>
    </section>
  );
}
