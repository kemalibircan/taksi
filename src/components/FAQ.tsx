"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "7/24 açık mısınız?",
      a: "Evet, Osmanbey Taksi olarak yılın 365 günü, günün 24 saati kesintisiz hizmet vermekteyiz. Gecenin bir yarısı da olsa bize rahatça ulaşabilirsiniz."
    },
    {
      q: "Havalimanı transferiniz var mı?",
      a: "Kesinlikle. İstanbul Havalimanı ve Sabiha Gökçen Havalimanı'na günün her saati güvenli ve bagaj destekli transfer hizmetimiz bulunmaktadır."
    },
    {
      q: "Kurumsal müşterilere hizmet veriyor musunuz?",
      a: "Evet, çevremizdeki oteller, holdingler ve kurumsal firmalara özel faturalı ve periyodik ulaşım çözümleri sunuyoruz."
    },
    {
      q: "WhatsApp üzerinden çağırabiliyor muyuz?",
      a: "Evet, çağrı merkezimiz haricinde WhatsApp üzerinden de konum paylaşarak hızlıca taksi talebinde bulunabilirsiniz."
    },
    {
      q: "Osmanbey dışına hizmet veriyor musunuz?",
      a: "Durağımız Osmanbey merkezli olsa da İstanbul'un her noktasına yolcu götürüyor ve müsaitliğe göre sizi farklı ilçelerden de alabiliyoruz."
    }
  ];

  return (
    <section id="sss" className="py-24 bg-slate-50">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 font-semibold text-sm mb-4 shadow-sm">
            Sıkça Sorulan Sorular
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4 tracking-tight">
            Aklınıza Takılanlar
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={cn(
                "bg-white border rounded-2xl overflow-hidden transition-all duration-300",
                openIndex === idx ? "border-primary/50 shadow-md" : "border-slate-200 hover:border-primary/30"
              )}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="font-bold text-dark pr-8">{faq.q}</span>
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center bg-slate-50 transition-transform duration-300 shrink-0",
                  openIndex === idx ? "rotate-180 bg-primary/10 text-primary-dark" : "text-slate-400"
                )}>
                  <ChevronDown className="w-5 h-5" />
                </div>
              </button>
              
              <div 
                className={cn(
                  "overflow-hidden transition-all duration-300 ease-in-out",
                  openIndex === idx ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <div className="p-6 pt-0 text-slate-600 leading-relaxed">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
