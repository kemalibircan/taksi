import { Phone, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[100vh] flex items-center pt-20 overflow-hidden bg-dark">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-dark/95 via-dark/80 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1624323914556-34dfec5ea670?q=80&w=2000&auto=format&fit=crop" 
          alt="Istanbul Taxi" 
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pb-12 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-primary font-semibold text-sm mb-6 shadow-lg shadow-black/20">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>Osmanbey'de Hızlı ve Güvenilir Taksi Hizmeti</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.1] tracking-tight mb-6">
              Şehrin Temposuna Uygun <br className="hidden sm:block" />
              <span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dark">Ulaşım Çözümü</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-xl leading-relaxed font-medium">
              7/24 kesintisiz, dakik, güvenli ve profesyonel hizmet. Osmanbey, Şişli ve çevresinden dilediğiniz yere konforlu yolculuk.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a 
                href="tel:+905555555555" 
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-primary text-dark px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-dark transition-all duration-300 shadow-[0_0_40px_rgba(250,204,21,0.3)] hover:shadow-[0_0_60px_rgba(250,204,21,0.5)] group transform hover:-translate-y-1"
              >
                <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>Hemen Ara</span>
              </a>
              
              <a 
                href="https://wa.me/905555555555" 
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-300 group"
              >
                <MessageCircle className="w-5 h-5 text-[#25D366] group-hover:scale-110 transition-transform" />
                <span>WhatsApp</span>
              </a>
            </div>
            
            <div className="mt-16 flex flex-col sm:flex-row items-start sm:items-center gap-6 text-white/80">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <img src="https://i.pravatar.cc/100?img=1" className="w-10 h-10 rounded-full border-2 border-dark" alt="User" />
                  <img src="https://i.pravatar.cc/100?img=2" className="w-10 h-10 rounded-full border-2 border-dark" alt="User" />
                  <img src="https://i.pravatar.cc/100?img=3" className="w-10 h-10 rounded-full border-2 border-dark" alt="User" />
                  <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-dark flex items-center justify-center text-xs font-bold text-white">+</div>
                </div>
                <span className="text-sm font-medium ml-2 text-slate-300 flex flex-col">
                  <span className="text-white font-bold text-base">1000+</span> 
                  Mutlu Müşteri
                </span>
              </div>
            </div>
          </div>

          {/* Right Map */}
          <div className="hidden lg:block w-full h-[450px] rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(250,204,21,0.15)] border border-white/10 transform hover:scale-[1.02] transition-transform duration-500 bg-slate-800">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12036.046083113978!2d28.98341675!3d41.0469037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab7650656bd63%3A0x8ca058b28c20b6c3!2sOsmanbey%2C%20%C5%9Ei%C5%9Fli%2F%C4%B0stanbul!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen={true} 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
             ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
