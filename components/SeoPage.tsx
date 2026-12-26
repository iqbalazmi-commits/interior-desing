
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";

export type SeoSection={heading:string;paragraphs:string[]};
export type SeoPageData={eyebrow:string;h1:string;intro:string;sections:SeoSection[];faqs:{q:string;a:string}[];related:{label:string;href:string}[];schemaName:string;url:string};

export default function SeoPage({data}:{data:SeoPageData}){
 const schema={"@context":"https://schema.org","@type":"Service",name:data.schemaName,url:data.url,provider:{"@type":"LocalBusiness",name:"SpaceDesigning Limited",url:"https://www.spacedesigning.co.uk",telephone:"+44 7741 856782",address:{"@type":"PostalAddress",streetAddress:"Unit 19, 1-13 Adler Street",addressLocality:"London",postalCode:"E1 1EG",addressCountry:"GB"}},areaServed:["London","Manchester","Birmingham","Leeds","Liverpool","Bristol","Edinburgh","Glasgow","Cardiff","Sheffield","Newcastle","Nottingham"].map(name=>({"@type":"City",name}))};
 const faqSchema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:data.faqs.map(f=>({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))};
 return (<>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}} />
  <section className="relative bg-obsidian pt-40 pb-24"><div className="container-lux"><Reveal>
   <p className="eyebrow mb-6">{data.eyebrow}</p>
   <h1 className="max-w-4xl font-serif text-5xl md:text-7xl leading-[1.02] text-ivory">{data.h1}</h1>
   <p className="mt-8 max-w-2xl text-sm md:text-base leading-relaxed text-smoke">{data.intro}</p>
   <div className="mt-10 flex flex-wrap gap-5"><Magnetic><Link href="/contact" data-cursor-hover className="inline-flex items-center gap-3 gold-gradient px-9 py-4 text-xs uppercase tracking-[0.22em] text-obsidian">Book a Consultation <ArrowRight size={15}/></Link></Magnetic>
   <Link href="/portfolio" className="inline-flex items-center gap-3 border border-white/20 px-9 py-4 text-xs uppercase tracking-[0.22em] text-ivory">View Portfolio</Link></div>
  </Reveal></div></section>
  {data.sections.map((s,i)=>(<section key={s.heading} className={i%2?"bg-graphite py-20 md:py-28":"bg-obsidian py-20 md:py-28"}><div className="container-lux max-w-4xl"><Reveal>
   <h2 className="font-serif text-4xl md:text-5xl text-ivory mb-8">{s.heading}</h2>
   {s.paragraphs.map(p=><p key={p.slice(0,40)} className="mb-6 text-sm md:text-base leading-relaxed text-smoke">{p}</p>)}
  </Reveal></div></section>))}
  <section className="bg-graphite py-20 md:py-28"><div className="container-lux max-w-4xl"><Reveal>
   <p className="eyebrow mb-4">Areas We Serve</p><h2 className="font-serif text-4xl md:text-5xl text-ivory mb-8">Working Across Major UK Cities</h2>
   <p className="mb-6 text-sm md:text-base leading-relaxed text-smoke">Based in London, SpaceDesigning works on residential and commercial interior projects across the United Kingdom, including Manchester, Birmingham, Leeds, Liverpool, Bristol, Edinburgh, Glasgow, Cardiff, Sheffield, Newcastle and Nottingham. For projects outside London we agree site visits, design reviews and installation coordination in advance, so clients in every major UK city receive the same considered, end-to-end service.</p>
  </Reveal></div></section>
  <section className="bg-obsidian py-20 md:py-28"><div className="container-lux max-w-4xl"><Reveal>
   <p className="eyebrow mb-4">Questions</p><h2 className="font-serif text-4xl md:text-5xl text-ivory mb-10">Frequently Asked Questions</h2>
   {data.faqs.map(f=>(<div key={f.q} className="border-t border-white/[0.08] py-7"><h3 className="font-serif text-xl text-ivory mb-3">{f.q}</h3><p className="text-sm leading-relaxed text-smoke">{f.a}</p></div>))}
  </Reveal></div></section>
  <section className="bg-graphite py-20"><div className="container-lux"><Reveal>
   <h2 className="font-serif text-3xl md:text-4xl text-ivory mb-8">Explore Related Services</h2>
   <div className="flex flex-wrap gap-4">{data.related.map(r=><Link key={r.href} href={r.href} className="border border-white/15 px-6 py-3 text-xs uppercase tracking-[0.18em] text-ivory hover:border-gold hover:text-gold">{r.label}</Link>)}
   <Link href="/services" className="border border-white/15 px-6 py-3 text-xs uppercase tracking-[0.18em] text-ivory">All Services</Link>
   <Link href="/contact" className="gold-gradient px-6 py-3 text-xs uppercase tracking-[0.18em] text-obsidian">Contact Us</Link></div>
  </Reveal></div></section>
 </>);
}
