import { Star } from 'lucide-react';
import testimonialsData from '../data/testimonials.json';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary-600 font-semibold tracking-wider uppercase text-sm mb-2">Suara Pelanggan</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
            Apa Kata Mereka?
          </h3>
          <p className="text-gray-600 text-lg">
            Bergabunglah dengan ratusan pelanggan yang telah mempercayakan asupan nutrisi harian mereka pada kami.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((review) => (
            <div 
              key={review.id} 
              className="card p-6 flex flex-col h-full shadow-sm bg-white/50"
            >
              <div className="flex space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={20} 
                    className={i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"} 
                  />
                ))}
              </div>
              
              <p className="text-gray-700 font-medium leading-relaxed mb-8 flex-grow">
                "{review.comment}"
              </p>
              
              <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl border border-neutral-100 shadow-sm pt-4 mt-auto">
                <div className="w-8 h-8 bg-neutral-100 rounded-full flex items-center justify-center font-display font-bold text-primary-700 uppercase">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h5 className="font-display font-bold text-primary-600 mb-0.5">{review.name}</h5>
                  <span className="text-[10px] text-neutral-500 font-medium uppercase tracking-wider">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
