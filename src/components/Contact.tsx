import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-earth-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Details */}
          <div>
            <h2 className="text-primary-600 font-semibold tracking-wider uppercase text-sm mb-2">Hubungi Kami</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-8">
              Punya Pertanyaan? Kami Siap Membantu
            </h3>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary-600 shadow-sm border border-earth-100 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-gray-900 mb-1">Lokasi Dapur</h4>
                  <p className="text-gray-600">Jl. Sejahtera No. 42, Senayan<br/>Jakarta Selatan, 12190</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary-600 shadow-sm border border-earth-100 shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-gray-900 mb-1">Jam Operasional</h4>
                  <p className="text-gray-600">Senin - Sabtu: 07.00 - 18.00 WIB<br/>Minggu: Tutup</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary-600 shadow-sm border border-earth-100 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-gray-900 mb-1">WhatsApp & Telepon</h4>
                  <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-primary-600 transition-colors block">
                    +62 812-3456-7890
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary-600 shadow-sm border border-earth-100 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-gray-900 mb-1">Email</h4>
                  <a href="mailto:hello@dapursehat.com" className="text-gray-600 hover:text-primary-600 transition-colors block">
                    hello@dapursehat.com
                  </a>
                </div>
              </div>
            </div>
            
            <a 
              href="https://wa.me/6281234567890" 
              target="_blank" 
              rel="noreferrer"
              className="mt-12 inline-flex items-center justify-center w-full sm:w-auto whatsapp-btn py-4 px-8"
            >
              <span className="uppercase text-xs font-bold tracking-wider">Chat via WhatsApp</span>
            </a>
          </div>

          {/* Map Embed - Using a stylized placeholder or Google Maps iframe */}
          <div className="h-[400px] lg:h-auto min-h-[400px] rounded-3xl overflow-hidden shadow-sm border border-earth-200 relative bg-earth-200">
            {/* Example mock map iframe, normally uses real embed code */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.2403606827!2d106.75874989679169!3d-6.229746499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf0fdad786a2!2sSenayan%2C%20South%20Jakarta%20City%2C%20Jakarta!5e0!3m2!1sen!2sid!4v1699999999999!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Dapur Sehat"
              className="absolute inset-0 grayscale contrast-125 opacity-90"
            />
          </div>
          
        </div>
      </div>
    </section>
  );
}
