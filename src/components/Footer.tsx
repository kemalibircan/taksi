import Link from "next/link";
import { Phone, MapPin, Mail, CarFront, Globe, MessageSquare, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-slate-300 py-16 border-t border-slate-800">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group inline-flex">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center transform group-hover:-rotate-12 transition-transform duration-300">
                <CarFront className="w-6 h-6 text-dark" />
              </div>
              <div className="flex flex-col text-white">
                <span className="font-bold text-xl leading-none tracking-tight">OSMANBEY</span>
                <span className="text-xs font-semibold tracking-widest text-primary">TAKSİ</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed">
              Osmanbey ve çevresinde 7/24 güvenli, hızlı ve konforlu ulaşım sağlıyor, şehrin ritmine ayak uyduruyoruz.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-dark transition-colors">
                <MessageSquare className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-dark transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-dark transition-colors">
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold text-lg">Hızlı Menü</h3>
            <ul className="space-y-3">
              <li><Link href="#hakkimizda" className="hover:text-primary transition-colors">Hakkımızda</Link></li>
              <li><Link href="#hizmetler" className="hover:text-primary transition-colors">Hizmetlerimiz</Link></li>
              <li><Link href="#nasil-calisir" className="hover:text-primary transition-colors">Nasıl Çalışır?</Link></li>
              <li><Link href="#sss" className="hover:text-primary transition-colors">S.S.S.</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold text-lg">Hizmet Alanları</h3>
            <ul className="space-y-3">
              <li>Şehir İçi Ulaşım</li>
              <li>Havalimanı Transferi</li>
              <li>VIP Transfer</li>
              <li>Kurumsal Ulaşım</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold text-lg">İletişim</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm">Halaskargazi Cd., Osmanbey / Şişli, İstanbul</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <a href="tel:+905555555555" className="text-sm hover:text-primary transition-colors">0555 555 55 55</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <a href="mailto:iletisim@osmanbeytaksi.com" className="text-sm hover:text-primary transition-colors">iletisim@osmanbeytaksi.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Osmanbey Taksi. Tüm hakları saklıdır.</p>
          <p>
            Designed & Developed by <a href="#" className="text-white font-medium hover:text-primary transition-colors">GlobalDijital</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
