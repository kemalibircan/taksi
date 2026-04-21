import { PhoneCall, MapPin, CarFront, CheckCircle2 } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <PhoneCall className="w-8 h-8 text-dark" />,
      title: "Bize Ulaşın",
      desc: "Telefonla arayarak veya WhatsApp üzerinden bize anında ulaşın."
    },
    {
      icon: <MapPin className="w-8 h-8 text-dark" />,
      title: "Konum Paylaşın",
      desc: "Tam konumunuzu iletin, size en yakın boş aracımızı tespit edelim."
    },
    {
      icon: <CarFront className="w-8 h-8 text-dark" />,
      title: "Taksi Yönlendirme",
      desc: "Araç plakasını ve tahmini varış süresini size hemen bildirelim."
    },
    {
      icon: <CheckCircle2 className="w-8 h-8 text-dark" />,
      title: "Güvenli Yolculuk",
      desc: "Trafiksiz rotalardan, güvenli ve konforlu bir şekilde hedefe ulaşın."
    }
  ];

  return (
    <section id="nasil-calisir" className="py-24 bg-slate-50">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 font-semibold text-sm mb-4 shadow-sm">
            Çalışma Süreci
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-6 tracking-tight">
            Sadece 4 Adımda <span className="text-primary-dark">Taksi Çağırın</span>
          </h2>
          <p className="text-slate-600 text-lg">
            Karmaşık uygulamalara ve uzun bekleme sürelerine son. Geleneksel taksi güvenini, modern hızla birleştirdik.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-[45px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-3xl bg-white shadow-xl shadow-slate-200 border border-slate-100 flex items-center justify-center mb-6 relative group-hover:-translate-y-2 transition-transform duration-300">
                  <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-xl group-hover:bg-primary/40 transition-colors opacity-0 group-hover:opacity-100" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-dark text-white rounded-full flex items-center justify-center font-bold text-sm border-4 border-slate-50">
                    {idx + 1}
                  </div>
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{step.title}</h3>
                <p className="text-slate-600 px-2">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
