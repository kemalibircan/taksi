import { ThumbsUp, Shield, Zap, HeartHandshake } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      title: "Hızlı Ulaşım",
      description: "Çağrınızdan dakikalar sonra aracınız kapınızda olur. Bekleme süresini minimuma indiriyoruz.",
      icon: <Zap className="w-6 h-6 text-white" />
    },
    {
      title: "Deneyimli Sürücüler",
      description: "Tüm sürücülerimiz eğitimli, bölgeyi iyi bilen, profesyonel ve saygılı kişilerden oluşur.",
      icon: <Shield className="w-6 h-6 text-white" />
    },
    {
      title: "Müşteri Memnuniyeti",
      description: "Her yolculuğunuzun mükemmel geçmesi bizim önceliğimizdir.",
      icon: <HeartHandshake className="w-6 h-6 text-white" />
    },
    {
      title: "Güvenli Araçlar",
      description: "Tamamı klimalı, temiz ve periyodik bakımları yapılmış araçlarla seyahat edersiniz.",
      icon: <ThumbsUp className="w-6 h-6 text-white" />
    }
  ];

  return (
    <section className="py-24 bg-dark overflow-hidden relative">
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 bg-primary rounded-full blur-[120px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 bg-blue-500 rounded-full blur-[120px] opacity-10 pointer-events-none" />
      
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-primary font-semibold text-sm mb-6">
              Neden Biz?
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
              Ayrıcalıklı Bir Yolculuk <br/>
              <span className="text-primary">Deneyimi Yaşayın</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-lg">
              Osmanbey Taksi olarak sadece bir yerden bir yere gitmenizi değil, bu yolculukta kendinizi özel ve güvende hissetmenizi sağlıyoruz.
            </p>
            
            <a 
              href="tel:+905555555555" 
              className="inline-flex items-center justify-center gap-2 bg-primary text-dark px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-dark transition-all duration-300 shadow-lg shadow-primary/20"
            >
              Hemen Taksi Çağır
            </a>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors duration-300 backdrop-blur-sm">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-dark to-yellow-600 flex items-center justify-center mb-4 shadow-lg">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
