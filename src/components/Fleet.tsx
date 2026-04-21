import { CarFront, ChevronRight } from "lucide-react";

export default function Fleet() {
  const fleet = [
    {
      type: "Standart Sedan",
      model: "Renault Megane / Egea",
      desc: "Günlük şehir içi hızlı ulaşımlarınız için ideal, geniş bagajlı ve klimalı standart sedan araçlarımız.",
      carImg: "https://images.pexels.com/photos/13781029/pexels-photo-13781029.jpeg?auto=compress&cs=tinysrgb&w=800",
      driver: {
        name: "Mehmet K.",
        experience: "8 Yıllık Şoför",
        img: "https://i.pravatar.cc/150?img=11"
      },
      tags: ["Klima", "Geniş Bagaj", "Şehir İçi"]
    },
    {
      type: "Konfor D Segment",
      model: "Skoda Superb / Passat",
      desc: "Uzun mesafe ve konfor odaklı yolculuklar için ekstra bacak mesafesi sunan D segment araçlar.",
      carImg: "https://images.pexels.com/photos/31034504/pexels-photo-31034504.jpeg?auto=compress&cs=tinysrgb&w=800",
      driver: {
        name: "Serkan D.",
        experience: "10 Yıllık Şoför",
        img: "https://i.pravatar.cc/150?img=33"
      },
      tags: ["Ekstra Konfor", "D Segment", "Uzun Yol"]
    },
    {
      type: "Geniş Hacimli",
      model: "Fiat Doblo / Ford Tourneo",
      desc: "Ailenizle, tekerlekli sandalyenizle veya kalabalık bagajlarınızla yapacağınız rahat yolculuklar için.",
      carImg: "https://images.pexels.com/photos/31335088/pexels-photo-31335088.jpeg?auto=compress&cs=tinysrgb&w=800",
      driver: {
        name: "Ali Rıza Y.",
        experience: "12 Yıllık Şoför",
        img: "https://i.pravatar.cc/150?img=12"
      },
      tags: ["Geniş Hacim", "Aile Boyu", "Havalimanı"]
    },
    {
      type: "VIP Premium",
      model: "Mercedes Vito",
      desc: "Özel misafirleriniz, turist gruplarınız veya lüks ulaşım arayışlarınız için özel VIP transfer.",
      carImg: "https://images.pexels.com/photos/7385388/pexels-photo-7385388.jpeg?auto=compress&cs=tinysrgb&w=800", 
      driver: {
        name: "Kemal T.",
        experience: "15 Yıllık Şoför",
        img: "https://i.pravatar.cc/150?img=14"
      },
      tags: ["VIP", "Deri Koltuk", "Kurumsal"]
    },
    {
      type: "SUV Premium",
      model: "Peugeot 3008 / Nissan",
      desc: "Yerden yüksek modern SUV konforu. Güvenli ve ferah taşıma seçeneklerimizden birisi.",
      carImg: "https://images.pexels.com/photos/27100698/pexels-photo-27100698.jpeg?auto=compress&cs=tinysrgb&w=800",
      driver: {
        name: "Hasan Ç.",
        experience: "7 Yıllık Şoför",
        img: "https://i.pravatar.cc/150?img=60"
      },
      tags: ["Modern", "Ferah", "Yüksek"]
    }
  ];

  return (
    <section id="araclarimiz" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary-dark font-semibold text-sm mb-4">
              <CarFront className="w-4 h-4" />
              <span>Araç Filomuz</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark tracking-tight">
              Güvenilir Sürücüler, <br className="hidden sm:block" />
              <span className="text-primary-dark">Konforlu Araçlar</span>
            </h2>
          </div>
          <p className="text-slate-600 text-base md:text-lg max-w-md">
            İhtiyacınıza uygun çeşitli sedan, ticari doblo ve VIP araçlarımızla her zaman hizmetinizdeyiz. 
          </p>
        </div>

        {/* Horizontal Carousel */}
        <div className="relative group">
          <div className="flex overflow-x-auto gap-6 sm:gap-8 pb-10 pt-4 snap-x snap-mandatory scroll-smooth no-scrollbar">
            
            {fleet.map((vehicle, idx) => (
              <div key={idx} className="min-w-[320px] md:min-w-[380px] lg:min-w-[400px] snap-center bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.12)] transition-all duration-300 flex flex-col shrink-0">
                
                {/* Car Image */}
                <div className="relative h-56 md:h-64 overflow-hidden group/img">
                  <div className="absolute inset-0 bg-dark/20 group-hover/img:bg-transparent transition-colors duration-300 z-10" />
                  <img 
                    src={vehicle.carImg} 
                    alt={vehicle.model} 
                    className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 z-20 bg-dark/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-white/10 shadow-lg">
                    {vehicle.type}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-dark mb-3">{vehicle.model}</h3>
                  <p className="text-slate-500 text-sm mb-6 flex-1 leading-relaxed">{vehicle.desc}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {vehicle.tags.map((tag, i) => (
                      <span key={i} className="text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Driver */}
                  <div className="flex items-center gap-4 pt-6 border-t border-slate-100 mt-auto">
                    <div className="relative shrink-0">
                      <img src={vehicle.driver.img} alt={vehicle.driver.name} className="w-12 h-12 rounded-full border-2 border-primary object-cover shadow-sm" />
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-bold text-dark text-sm">{vehicle.driver.name}</h4>
                      <p className="text-xs font-medium text-slate-500 flex items-center gap-1">
                        Sürücü ({vehicle.driver.experience})
                      </p>
                    </div>
                  </div>
                  
                </div>
              </div>
            ))}
            
            {/* Carousel Hint */}
            <div className="min-w-[100px] shrink-0 flex items-center justify-center opacity-50 text-slate-400">
              <div className="flex flex-col items-center gap-2">
                <ChevronRight className="w-8 h-8 animate-pulse" />
                <span className="text-sm font-medium">Kaydırın</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
