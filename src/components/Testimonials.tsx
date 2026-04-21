import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Ahmet Yılmaz",
      role: "Bireysel Müşteri",
      text: "Osmanbey'de oturduğum için sık sık taksi kullanıyorum. Uygulamalarda taksi bulamadığım anlarda bile telefonla aradığımda en fazla 3 dakikada kapımdalar. Gerçekten harika bir hizmet.",
      rating: 5,
    },
    {
      name: "Elif Demir",
      role: "Kurumsal Danışman",
      text: "Şirket toplantılarıma yetişmek için sürekli tercih ediyorum. Araçlar tertemiz, şoförler çok saygılı ve İstanbul trafiğinde alternatif yolları çok iyi biliyorlar.",
      rating: 5,
    },
    {
      name: "Caner Aydın",
      role: "Turizm Acentesi Yöneticisi",
      text: "Otelimizdeki turist misafirlerimiz için havalimanı transferlerini her zaman bu durakla gerçekleştiriyoruz. Bugüne kadar tek bir şikayet bile almadık. Güvenebileceğiniz tek adres.",
      rating: 5,
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary-dark font-semibold text-sm mb-4">
            Müşteri Yorumları
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-6 tracking-tight">
            Yolcularımızın <span className="text-primary-dark">Gözünden</span> Biz
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div 
              key={idx} 
              className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 relative"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-slate-200/50" />
              <div className="flex items-center gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed mb-8 relative z-10 font-medium">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center font-bold text-slate-600 text-lg">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-dark">{review.name}</h4>
                  <p className="text-sm text-slate-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
