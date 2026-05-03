import { Link } from "react-router-dom";
import { ArrowUpRight, Play, Calendar, MapPin } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Marquee } from "@/components/Marquee";
import { SectionHeading } from "@/components/SectionHeading";
import heroCrowd from "@/assets/hero-crowd.jpg";
import beachClub from "@/assets/beach-club.jpg";
import jungleStage from "@/assets/jungle-stage.jpg";
import drummer from "@/assets/drummer.jpg";
import vocalist from "@/assets/vocalist.jpg";
import saxophonist from "@/assets/saxophonist.jpg";
import crowd from "@/assets/crowd.jpg";

const services = [
  { num: "01", title: "Live Events", body: "We produce premium live music events featuring Bali's top musicians and international talent." },
  { num: "02", title: "Talent Booking", body: "World-class bands, singers, DJs, session musicians and full entertainment line-ups." },
  { num: "03", title: "Venue Partnerships", body: "We help venues create consistent, high-quality live music nights that build loyal crowds." },
  { num: "04", title: "Brand Sponsorships", body: "We connect brands with Bali's most engaged live music and lifestyle audience." },
];

const events = [
  { date: "12 JUN", title: "Sunset Sessions Vol. 14", venue: "La Brisa, Canggu", lineup: "Pete Ray Biggin · Maya Hart · The Saltwater Band" },
  { date: "21 JUN", title: "Jungle Live", venue: "Akasha, Ubud", lineup: "Sundara Collective · Riff Lions · Tama Waipara" },
  { date: "04 JUL", title: "Sessions x Potato Head", venue: "Beach Club, Seminyak", lineup: "Pete Ray Biggin Trio · Special Guests" },
];

const Index = () => {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroCrowd} alt="Bali Live Sessions main stage with electric green lights" className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background" />
          <div className="absolute inset-0" style={{ background: "var(--gradient-radial)" }} />
        </div>

        {/* Top tag */}
        <div className="absolute top-32 left-0 right-0 container-x flex justify-between items-start text-foreground/70 text-xs uppercase tracking-[0.25em] reveal">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-primary pulse-dot" />
            Now Booking · 2026 Season
          </div>
          <div className="hidden md:block text-right">
            EST. 2023<br/>
            <span className="text-foreground/40">Bali, Indonesia · 8°S 115°E</span>
          </div>
        </div>

        <div className="relative container-x pb-24 lg:pb-32">
          <p className="eyebrow text-primary mb-8 reveal">— A Live Music Movement</p>
          <h1 className="display text-[14vw] md:text-[11vw] lg:text-[9.5vw] leading-[0.82] reveal reveal-delay-1">
            Bali's <br />
            <span className="text-primary">Premier</span> <br />
            Live Music<br/>
            Brand.
          </h1>

          <div className="mt-12 grid lg:grid-cols-2 gap-10 items-end">
            <p className="max-w-xl text-foreground/70 text-lg leading-relaxed reveal reveal-delay-2">
              World-class musicians, unforgettable events, and premium live music
              experiences across Bali — built by artists, for the island.
            </p>
            <div className="flex flex-wrap gap-3 lg:justify-end reveal reveal-delay-3">
              <Link to="/contact" className="btn-primary">Book Live Music <ArrowUpRight size={16}/></Link>
              <Link to="/partners" className="btn-ghost">Partner With Us</Link>
              <Link to="/events" className="btn-ghost">View Events</Link>
            </div>
          </div>
        </div>

        {/* scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-foreground/40 text-[10px] uppercase tracking-[0.3em] flex flex-col items-center gap-2">
          Scroll
          <span className="w-px h-10 bg-foreground/30" />
        </div>
      </section>

      <Marquee items={["Live Music", "★", "Premium Events", "★", "Bali", "★", "World-Class Talent", "★", "Sessions", "★"]} />

      {/* ABOUT */}
      <section className="section-y container-x">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="About"
              title={<>Redefining <br/>live music <br/><span className="text-primary">in Bali.</span></>}
            />
          </div>
          <div className="lg:col-span-7 space-y-8 text-foreground/75 text-lg leading-relaxed">
            <p className="text-2xl md:text-3xl text-foreground leading-snug font-light">
              Bali Live Sessions was created to bring world-class live music
              culture to the island.
            </p>
            <p>
              Founded by Fudge Jarcheh and Pete Ray Biggin, the brand connects
              Bali's best musicians, singers, venues, sponsors, and music lovers
              through unforgettable live experiences.
            </p>
            <p>
              From intimate boutique sessions to large-scale venue takeovers,
              Bali Live Sessions is building the future of live music on the island.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-border">
              {[
                { k: "120+", v: "Events Produced" },
                { k: "45", v: "Resident Artists" },
                { k: "18", v: "Venue Partners" },
              ].map((s) => (
                <div key={s.k}>
                  <div className="display text-4xl md:text-5xl text-primary">{s.k}</div>
                  <div className="text-xs uppercase tracking-widest text-foreground/50 mt-2">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="section-y bg-surface relative overflow-hidden">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
            <SectionHeading eyebrow="What We Do" title={<>Four Pillars. <br/>One Movement.</>} />
            <Link to="/agency" className="btn-ghost self-start">Full Services <ArrowUpRight size={16}/></Link>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-border">
            {services.map((s) => (
              <div key={s.num} className="group bg-background p-10 md:p-14 hover:bg-surface-elevated transition-colors duration-500 cursor-pointer">
                <div className="flex justify-between items-start mb-12">
                  <span className="condensed text-2xl text-primary">{s.num}</span>
                  <ArrowUpRight className="text-foreground/40 group-hover:text-primary group-hover:rotate-45 transition-all duration-500" size={28} />
                </div>
                <h3 className="display text-4xl md:text-5xl mb-6 group-hover:text-primary transition-colors duration-500">{s.title}</h3>
                <p className="text-foreground/60 leading-relaxed max-w-md">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CINEMATIC IMAGE BREAK */}
      <section className="relative h-[80vh] overflow-hidden hover-zoom">
        <img src={beachClub} alt="Live band performing at a luxury Bali beach club at dusk" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container-x pb-20">
          <p className="eyebrow text-primary mb-4">Live · Loud · Local</p>
          <h2 className="display text-5xl md:text-7xl lg:text-9xl max-w-5xl">
            Built by artists. <br/><span className="text-primary">For the island.</span>
          </h2>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="section-y container-x">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <SectionHeading eyebrow="Upcoming" title={<>Experience <br/>Bali Live Sessions.</>} />
          <Link to="/events" className="btn-ghost self-start">All Events <ArrowUpRight size={16}/></Link>
        </div>

        <div className="border-t border-border">
          {events.map((e, i) => (
            <Link
              to="/events"
              key={i}
              className="group grid grid-cols-12 gap-6 py-8 md:py-10 border-b border-border items-center hover:px-6 transition-all duration-500"
            >
              <div className="col-span-12 md:col-span-2 condensed text-3xl md:text-4xl text-primary">{e.date}</div>
              <div className="col-span-12 md:col-span-5">
                <h3 className="display text-2xl md:text-4xl group-hover:text-primary transition-colors">{e.title}</h3>
              </div>
              <div className="col-span-7 md:col-span-3 text-foreground/60 text-sm flex items-center gap-2">
                <MapPin size={14}/> {e.venue}
              </div>
              <div className="col-span-5 md:col-span-2 flex justify-end">
                <ArrowUpRight className="text-foreground/40 group-hover:text-primary group-hover:rotate-45 transition-all duration-500" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link to="/contact" className="btn-primary">Join The Guest List <ArrowUpRight size={16}/></Link>
        </div>
      </section>

      {/* TALENT TEASER */}
      <section className="section-y bg-surface">
        <div className="container-x mb-16">
          <SectionHeading eyebrow="The Talent" title={<>Curated by <br/>world-class <br/><span className="text-primary">musicians.</span></>} />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
          {[
            { img: drummer, name: "Pete Ray Biggin", role: "Drums · Music Director" },
            { img: vocalist, name: "Maya Hart", role: "Lead Vocals" },
            { img: saxophonist, name: "Kojo Asante", role: "Saxophone" },
            { img: crowd, name: "The Sessions Band", role: "House Collective" },
          ].map((p, i) => (
            <div key={i} className="group relative aspect-[3/4] overflow-hidden bg-background hover-zoom">
              <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h4 className="condensed text-2xl">{p.name}</h4>
                <p className="text-xs uppercase tracking-widest text-primary mt-1">{p.role}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="container-x mt-12 flex justify-center">
          <Link to="/talent" className="btn-ghost">Meet the artists <ArrowUpRight size={16}/></Link>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="relative h-[70vh] overflow-hidden">
        <img src={jungleStage} alt="Aerial view of jungle stage at night" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-background/60" />
        <div className="relative h-full container-x flex flex-col justify-center items-center text-center">
          <p className="eyebrow text-primary mb-6">Let's Create Something Live</p>
          <h2 className="display text-5xl md:text-7xl lg:text-9xl max-w-5xl">
            The Sound of Bali. <br/><span className="text-primary">Live.</span>
          </h2>
          <div className="mt-12 flex flex-wrap gap-3 justify-center">
            <Link to="/contact" className="btn-primary">Book Bali Live Sessions <ArrowUpRight size={16}/></Link>
            <Link to="/partners" className="btn-ghost">Become a Partner</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Index;
