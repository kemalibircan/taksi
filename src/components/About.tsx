import { ShieldCheck, Clock, Map, Star } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: <Clock className="w-6 h-6 text-primary" />,
      title: "7/24 Kesintisiz",
      desc: "Gecenin bir yarısı veya sabahın erken saatleri fark etmez, her an hizmetinizdeyiz."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: "Güvenli Yolculuk",
      desc: "Deneyimli şoför kadromuz ve düzenli bakımları yapılan araçlarımızla güvendesiniz."
    },
    {
      icon: <Map className="w-6 h-6 text-primary" />,
      title: "Bölge Uzmanlığı",
      desc: "Osmanbey, Nişantaşı, Şişli trafiğini ve alternatif yolları çok iyi biliyoruz."
    }
  ];

  return (
    <section id="hakkimizda" className="py-24 bg-light">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-slate-800 font-semibold text-sm mb-6 shadow-sm border border-slate-100">
              <Star className="w-4 h-4 text-primary fill-primary" />
              <span>Hakkımızda</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-6 tracking-tight leading-tight">
              Osmanbey'in En Köklü <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-dark to-yellow-600">Taksi Durağı</span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Yılların getirdiği tecrübe ile Osmanbey ve çevre bölgelerde en hızlı, güvenilir ve konforlu ulaşım hizmetini sunuyoruz. Amacımız sadece sizi bir yerden diğerine götürmek değil, bu süreci en kaliteli şekilde deneyimlemenizi sağlamaktır. 
              <br/><br/>
              Güler yüzlü hizmet anlayışımız ve müşteri memnuniyeti odaklı vizyonumuzla, kurumsal firmalardan otellere ve bireysel yolculara kadar geniş bir yelpazeye hitap ediyoruz.
            </p>
            
            <div className="flex items-center gap-4 mb-10">
              <div className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                <div className="text-4xl font-black text-primary">15+</div>
                <div className="text-sm font-semibold text-slate-500 leading-snug">Yıllık<br/>Deneyim</div>
              </div>
              <div className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                <div className="text-4xl font-black text-primary">24/7</div>
                <div className="text-sm font-semibold text-slate-500 leading-snug">Aktif<br/>Hizmet</div>
              </div>
            </div>
            
            <a 
              href="#hizmetler" 
              className="inline-flex items-center justify-center gap-2 bg-dark text-white px-8 py-4 rounded-full font-semibold hover:bg-slate-800 transition-all duration-300 shadow-md"
            >
              Hizmetlerimizi İnceleyin
            </a>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:grid-cols-1 xl:grid-cols-2 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
            {cards.map((card, idx) => (
              <div 
                key={idx} 
                className={`bg-white border border-slate-100 rounded-3xl p-8 hover:shadow-xl hover:border-primary/30 transition-all duration-500 group ${idx === 2 ? 'sm:col-span-2 lg:col-span-1 xl:col-span-2' : ''}`}
              >
                <div className="w-14 h-14 bg-slate-50 group-hover:bg-primary/10 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{card.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
