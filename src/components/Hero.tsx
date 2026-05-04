import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-earth-50">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
        <div className="w-[500px] h-[500px] rounded-full bg-primary-100/50 blur-3xl" />
      </div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4">
        <div className="w-[400px] h-[400px] rounded-full bg-earth-200/40 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm text-sm border border-earth-100 max-w-fit">
              <span className="flex h-2.5 w-2.5 bg-primary-500 rounded-full animate-pulse px-1" />
              <span className="font-medium text-gray-700">Makan sehat jadi lebih mudah</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-[4rem] font-display font-bold leading-[1.1] text-primary-600">
              Hidup Sehat Dimulai dari <span className="relative inline-block">
                Makanan
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary-200" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
              Nikmati katering harian bergizi tinggi, dibuat menggunakan bahan segar tanpa MSG. Membantu Anda mencapai target kesehatan tanpa repot memasak.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-5">
              <a 
                href="#packages"
                className="inline-flex items-center justify-center space-x-2 whatsapp-btn px-8 py-3.5"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#packages')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span className="uppercase text-xs font-bold tracking-wider">Pesan Sekarang</span>
              </a>
              <p className="text-sm text-gray-500 font-medium px-4">Diantar fresh setiap hari.</p>
            </div>

            {/* Highlights */}
            <div className="pt-6 grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2">
              {[
                "100% Tanpa MSG",
                "Bahan Segar Organik",
                "Kalori Terencana",
              ].map((highlight, i) => (
                <div key={i} className="flex items-center gap-3 text-primary-500 font-medium">
                  <span className="w-5 h-5 rounded-full border border-primary-500 flex items-center justify-center text-[10px] shrink-0">✓</span>
                  <span className="text-sm">{highlight}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto"
          >
            <div className="relative aspect-square w-full max-w-[500px] mx-auto">
               <div className="absolute inset-0 bg-primary-100 rounded-full animate-[spin_20s_linear_infinite]" style={{ borderRadius: '43% 57% 65% 35% / 45% 45% 55% 55%'}}></div>
               <div className="absolute inset-4 bg-primary-200 rounded-full animate-[spin_25s_linear_infinite_reverse]" style={{ borderRadius: '53% 47% 45% 55% / 35% 55% 45% 65%'}}></div>
               
               <img 
                 src="https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                 alt="Healthy vibrant food bowl"
                 className="absolute inset-6 w-[calc(100%-48px)] h-[calc(100%-48px)] object-cover rounded-full shadow-2xl border-4 border-white"
               />
               
               {/* Floating Card */}
               <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center space-x-4 border border-earth-100"
                >
                 <div className="flex -space-x-2">
                   {[1, 2, 3].map((i) => (
                     <img key={i} src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Customer" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                   ))}
                 </div>
                 <div>
                   <p className="text-sm font-bold text-gray-900">5,000+ Porsi</p>
                   <p className="text-xs text-gray-500 font-medium">terjual bulan ini</p>
                 </div>
               </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
