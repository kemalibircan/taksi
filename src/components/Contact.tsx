"use client";
import { Phone, Mail, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="iletisim" className="py-24 bg-white relative">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary-dark font-semibold text-sm mb-6">
              İletişim
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-6 tracking-tight">
              Bizimle İletişime <span className="text-primary-dark">Geçin</span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-10">
              Taksi çağırmak, rezervasyon yapmak veya kurumsal anlaşmalar için bize 7/24 ulaşabilirsiniz.
            </p>

            <div className="space-y-6 mb-12">
              <a href="tel:+905555555555" className="flex items-center gap-5 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-dark transition-colors">
                  <Phone className="w-6 h-6 text-primary-dark group-hover:text-dark" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500 mb-1">Hemen Ara</p>
                  <p className="text-xl font-bold text-dark">0555 555 55 55</p>
                </div>
              </a>

              <a href="mailto:iletisim@osmanbeytaksi.com" className="flex items-center gap-5 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-dark transition-colors">
                  <Mail className="w-6 h-6 text-slate-600 group-hover:text-dark" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500 mb-1">E-posta</p>
                  <p className="text-lg font-bold text-dark">iletisim@osmanbeytaksi.com</p>
                </div>
              </a>

              <div className="flex items-center gap-5 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-dark transition-colors">
                  <MapPin className="w-6 h-6 text-slate-600 group-hover:text-dark" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500 mb-1">Adres</p>
                  <p className="text-lg font-bold text-dark">Halaskargazi Cd. Osmanbey / Şişli</p>
                </div>
              </div>
            </div>
            
            {/* Map Placeholder */}
            <div className="w-full h-64 bg-slate-200 rounded-3xl overflow-hidden relative">
              {/* Dummy Map Visual */}
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop" 
                alt="Map Placeholder" 
                className="w-full h-full object-cover grayscale opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent flex items-end p-6">
                <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg font-semibold text-sm">
                  📍 Osmanbey Merkez
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.05)] border border-slate-100 h-fit">
            <h3 className="text-2xl font-bold text-dark mb-2">Mesaj Gönderin</h3>
            <p className="text-slate-500 mb-8">Kurumsal transfer, özel istek veya geri bildirimleriniz için formu kullanabilirsiniz.</p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-700">Ad Soyad</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-slate-50 focus:bg-white"
                    placeholder="Adınız Soyadınız"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-semibold text-slate-700">Telefon</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-slate-50 focus:bg-white"
                    placeholder="05XX XXX XX XX"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-semibold text-slate-700">Konu</label>
                <select 
                  id="subject" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-slate-50 focus:bg-white appearance-none"
                >
                  <option value="">Seçiniz...</option>
                  <option value="corporate">Kurumsal Anlaşma</option>
                  <option value="airport">Havalimanı Transferi</option>
                  <option value="feedback">Geri Bildirim / Şikayet</option>
                  <option value="other">Diğer</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-slate-700">Mesajınız</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-slate-50 focus:bg-white resize-none"
                  placeholder="Size nasıl yardımcı olabiliriz?"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-dark text-white px-8 py-4 rounded-xl font-bold hover:bg-primary hover:text-dark transition-all duration-300 shadow-md group"
              >
                <span>Mesajı Gönder</span>
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
