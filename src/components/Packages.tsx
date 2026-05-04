import { Check } from 'lucide-react';
import packagesData from '../data/packages.json';

export function Packages() {
  const handleOrder = (packageName: string) => {
    const text = `Halo Dapur Sehat, saya tertarik dengan ${packageName}. Bisa minta info lebih lanjut?`;
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="packages" className="py-20 md:py-28 bg-earth-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary-600 font-semibold tracking-wider uppercase text-sm mb-2">Menu Plan</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
            Pilih Paket Catering Anda
          </h3>
          <p className="text-gray-600 text-lg">
            Ragam pilihan paket dirancang spesifik untuk berbagai kebutuhan diet dan aktivitas harian Anda.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packagesData.map((pkg) => (
            <div 
              key={pkg.id} 
              className={`card flex flex-col relative overflow-hidden ${
                pkg.isPopular ? 'border-2 border-primary-600 scale-105 z-10 md:-mt-4 md:mb-4 shadow-md' : 'bg-white/50 border border-primary-600/10'
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute -right-6 top-4 rotate-45 bg-primary-600 text-white text-[9px] py-1 px-8 z-20 uppercase tracking-widest font-bold">
                  Best Seller
                </div>
              )}
              
              {/* Card Image */}
              <div className="h-48 overflow-hidden relative rounded-t-[23px]">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <img 
                  src={pkg.image} 
                  alt={pkg.name} 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
                <h4 className="absolute bottom-4 left-6 z-20 font-display font-bold text-2xl text-white">
                  {pkg.name}
                </h4>
              </div>

              {/* Card Body */}
              <div className="p-6 md:p-8 flex-grow flex flex-col">
                <div className="mb-4">
                  {pkg.isPopular && <span className="badge">Recommended</span>}
                </div>
                <div className="mb-2">
                  <span className="text-3xl font-bold text-primary-600 italic">
                    Rp {(pkg.price / 1000)}k
                  </span>
                  <span className="text-sm font-normal text-neutral-400 ml-1">
                    {pkg.id === 'paket-harian' ? '/ box' : (pkg.id === 'paket-mingguan' ? '/ mgu' : '/ bln')}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-6 flex-grow">
                  {pkg.description}
                </p>

                <div className="mb-8 space-y-3">
                  {pkg.features.map((feature, i) => (
                    <div key={i} className="flex items-start">
                      <Check className="text-primary-500 shrink-0 mt-0.5" size={18} />
                      <span className="ml-3 text-sm font-medium text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => handleOrder(pkg.name)}
                  className={`w-full py-3 px-4 text-xs font-bold uppercase tracking-wider ${
                    pkg.isPopular 
                      ? 'whatsapp-btn' 
                      : 'border border-neutral-300 rounded-full hover:bg-neutral-50 transition-colors text-neutral-700'
                  }`}
                >
                  Pesan via WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
