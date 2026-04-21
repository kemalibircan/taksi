import { CarFront, Plane, Building2, Star, Briefcase, MapPin } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <CarFront className="w-8 h-8 text-primary" />,
      title: "Şehir İçi Ulaşım",
      desc: "Osmanbey, Şişli, Nişantaşı be Beşiktaş bölgeleri başta olmak üzere İstanbul'un her noktasına hızlı taksi.",
    },
    {
      icon: <Plane className="w-8 h-8 text-primary" />,
      title: "Havalimanı Transferi",
      desc: "İstanbul Havalimanı (IST) ve Sabiha Gökçen (SAW) uçuşlarınız için zamanında ve valiz destekli VIP transfer.",
    },
    {
      icon: <Building2 className="w-8 h-8 text-primary" />,
      title: "Otel ve İşletme Destek",
      desc: "Bölgedeki otellerin misafirleri veya işletmelerin özel müşterileri için tahsis edilmiş konforlu araçlar.",
    },
    {
      icon: <Briefcase className="w-8 h-8 text-primary" />,
      title: "Kurumsal Çözümler",
      desc: "Şirket çalışanlarınızın günlük veya etkinlik ulaşım süreçlerini profesyonel olarak yönetiyoruz.",
    },
    {
      icon: <Star className="w-8 h-8 text-primary" />,
      title: "VIP Ulaşım",
      desc: "Özel misafirleriniz için standart dışı, daha konforlu ve geniş hacimli araçlarla hizmet.",
    },
    {
      icon: <MapPin className="w-8 h-8 text-primary" />,
      title: "Noktadan Noktaya",
      desc: "Dilediğiniz konumdan sizi alıp gitmek istediğiniz yere doğrudan, trafiğe takılmadan ulaştırıyoruz.",
    }
  ];

  return (
    <section id="hizmetler" className="py-24 bg-white relative">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary-dark font-semibold text-sm mb-4">
            Hizmetlerimiz
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-6 tracking-tight">
            Size Özel <span className="text-primary-dark">Ulaşım</span> Çözümleri
          </h2>
          <p className="text-slate-600 text-lg">
            Sadece bir taksi durağı değil, şehrin her noktasında güvenle seyahat etmenizi sağlayan ulaşım partneriniziz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_2px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-slate-50 group-hover:bg-primary/10 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-dark mb-3 group-hover:text-primary-dark transition-colors">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
