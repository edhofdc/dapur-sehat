import { motion } from 'motion/react';

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Fresh ingredients" 
                className="w-full h-48 md:h-64 object-cover rounded-2xl shadow-sm rounded-tr-none"
              />
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Cooking process" 
                className="w-full h-48 md:h-64 object-cover rounded-2xl shadow-sm mt-8 rounded-bl-none"
              />
            </div>
            {/* Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-4 rounded-full shadow-xl border border-earth-100">
               <div className="border border-earth-200 rounded-full w-20 h-20 flex flex-col items-center justify-center bg-earth-50 text-center">
                 <span className="font-display font-bold text-xl text-primary-600 block leading-none">100%</span>
                 <span className="text-[10px] font-bold text-gray-800 uppercase tracking-wider mt-1">Alami</span>
               </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col space-y-6">
            <div>
              <h2 className="text-primary-600 font-semibold tracking-wider uppercase text-sm mb-2">Tentang Dapur Sehat</h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 leading-tight">
                Misi Kami: Membuat Indonesia Lebih Sehat, Satu Piring Setiap Harinya.
              </h3>
            </div>
            
            <p className="text-gray-600 leading-relaxed text-lg pb-2">
              Bermula dari kepedulian terhadap tingginya penyakit gaya hidup di perkotaan, Dapur Sehat hadir sebagai solusi katering harian yang fokus pada keseimbangan gizi tanpa mengorbankan rasa masakan nusantara yang kita cintai.
            </p>

            <div className="bg-earth-50 rounded-2xl p-6 border border-earth-100/50">
              <h4 className="font-display font-bold text-lg text-gray-900 mb-4">Visi & Misi Kami</h4>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center mt-1 border border-primary-200">
                    <div className="w-2 h-2 rounded-full bg-primary-600"></div>
                  </div>
                  <p className="ml-4 text-gray-700 font-medium">Menyediakan menu seimbang yang lezat menggunakan bahan pangan lokal premium.</p>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center mt-1 border border-primary-200">
                    <div className="w-2 h-2 rounded-full bg-primary-600"></div>
                  </div>
                  <p className="ml-4 text-gray-700 font-medium">Mendukung gaya hidup sehat bagi masyarakat urban yang sibuk.</p>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center mt-1 border border-primary-200">
                    <div className="w-2 h-2 rounded-full bg-primary-600"></div>
                  </div>
                  <p className="ml-4 text-gray-700 font-medium">Edukasi nutrisi dasar melalui transparansi kalori dalam setiap paket.</p>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
