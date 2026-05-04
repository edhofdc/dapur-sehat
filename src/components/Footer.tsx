import { Leaf, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-earth-900 overflow-hidden relative text-earth-100">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-white blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 rounded-full bg-white blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-primary-500 p-2 rounded-full text-white">
                <Leaf size={20} />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                Dapur<span className="text-primary-400">Sehat</span>
              </span>
            </div>
            <p className="text-earth-300 text-sm leading-relaxed max-w-xs">
              Menyediakan pilihan makanan sehat yang lezat, segar, dan terencana untuk mendukung gaya hidup sehat Anda setiap hari.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-display font-semibold mb-6">Jelajahi</h4>
            <ul className="space-y-3">
              {['Beranda', 'Tentang Kami', 'Menu Paket', 'Testimoni'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-earth-300 hover:text-white text-sm transition-colors cursor-pointer">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-white font-display font-semibold mb-6">Hubungi Kami</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3 text-earth-300">
                <MapPin className="text-primary-400 shrink-0 mt-0.5" size={18} />
                <span className="text-sm">Jl. Sejahtera No. 42, Senayan, Jakarta Selatan, 12190</span>
              </div>
              <div className="flex flex-col space-y-4">
                <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="flex items-center space-x-3 text-earth-300 hover:text-white transition-colors group">
                  <Phone className="text-primary-400 group-hover:text-primary-300 transition-colors" size={18} />
                  <span className="text-sm">+62 812-3456-7890</span>
                </a>
                <a href="mailto:hello@dapursehat.com" className="flex items-center space-x-3 text-earth-300 hover:text-white transition-colors group">
                  <Mail className="text-primary-400 group-hover:text-primary-300 transition-colors" size={18} />
                  <span className="text-sm">hello@dapursehat.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16 pt-8 border-t border-earth-800 text-center flex flex-col md:flex-row justify-between items-center text-sm text-earth-400">
          <p>&copy; {new Date().getFullYear()} DapurSehat. Hak Cipta Dilindungi.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
            <span>&bull;</span>
            <a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
