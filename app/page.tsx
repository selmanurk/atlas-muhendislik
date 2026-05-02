import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/site/contact-form";

const HERO_IMG =
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=2400&q=80";
const QUOTE_IMG =
  "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2400&q=80";
const ABOUT_IMG =
  "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=2400&q=80";
const CONTACT_IMG =
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2400&q=80";

const stats = [
  { value: "22", label: "YIL TECRÜBE", suffix: "" },
  { value: "380", label: "TAMAMLANAN PROJE", suffix: "+" },
  { value: "18", label: "MÜHENDİS KADROSU", suffix: "" },
  { value: "14", label: "İL · TÜRKİYE GENELİ", suffix: "" },
];

const services = [
  {
    code: "01",
    title: "Yapısal Tasarım",
    body: "Betonarme, çelik ve prefabrik yapı tasarımı; ön projeden uygulama detayına.",
    spec: "RC · Steel · Pre-cast",
  },
  {
    code: "02",
    title: "Statik Analiz & Hesap",
    body: "Sonlu elemanlar (FEM) analizi, ETABS / SAP2000 modellemesi; lineer ve nonlineer çözümler.",
    spec: "ETABS · SAP2000 · FEM",
  },
  {
    code: "03",
    title: "Sismik Değerlendirme",
    body: "Mevcut binaların deprem performans analizi; TBDY 2018 kapsamında raporlama.",
    spec: "TBDY 2018 · DBYBHY",
  },
  {
    code: "04",
    title: "Güçlendirme Projeleri",
    body: "Yıkmadan güçlendirme: FRP sargı, mantolama, temel takviyesi, çelik kuşaklar.",
    spec: "FRP · Jacketing · Micropile",
  },
  {
    code: "05",
    title: "Restorasyon & Korunan Yapılar",
    body: "Tarihi yapılarda yapısal koruma, onarım, taşıyıcı sistem rölevesi ve restitüsyon.",
    spec: "Heritage · Restoration",
  },
  {
    code: "06",
    title: "Proje Yönetimi & Saha Kontrolü",
    body: "Şantiye denetimi, hakediş takibi, kalite kontrol ve teknik müşavirlik.",
    spec: "QC · Site Supervision",
  },
];

const team = [
  {
    initials: "OA",
    no: "01",
    name: "İnş. Yük. Müh. Onur Atlas",
    role: "Kurucu Ortak · CEO",
    bio: "İTÜ İnşaat Yük. Lisans, MIT M.Eng. (Yapı Mühendisliği). 22 yıl yapısal tasarım ve sismik değerlendirme deneyimi. Atlas Yapı Mühendisliği'ni 2003'te kurdu.",
    stats: [
      ["DENEYİM", "22 YIL"],
      ["UZMANLIK", "BETONARME / ÇELİK"],
      ["ODA SİCİL", "İMO 31•••"],
    ],
  },
  {
    initials: "BŞ",
    no: "02",
    name: "İnş. Yük. Müh. Berra Şahin",
    role: "Kıdemli Tasarım Müdürü",
    bio: "İTÜ İnşaat Yük. Lisans. Çelik yapılar ve uzun açıklıklı sistemler uzmanı. AISC tasarım standartlarında 14 yıl deneyim.",
    stats: [
      ["DENEYİM", "14 YIL"],
      ["UZMANLIK", "ÇELİK YAPILAR"],
      ["STANDART", "AISC · EC3"],
    ],
  },
  {
    initials: "KY",
    no: "03",
    name: "İnş. Yük. Müh. Kerem Yıldız",
    role: "Sismik & Güçlendirme Müdürü",
    bio: "Boğaziçi Üniversitesi Yük. Lisans. TBDY 2018 sertifikalı uzman. 12 yıl sismik performans analizi ve güçlendirme proje yönetimi.",
    stats: [
      ["DENEYİM", "12 YIL"],
      ["UZMANLIK", "SİSMİK / FRP"],
      ["SERTİFİKA", "TBDY UZMAN"],
    ],
  },
];

const currentlyBuilding = [
  "MASLAK OFFICE TOWER · 27 KAT",
  "BEYLİKDÜZÜ KONUT KAMPÜSÜ · 6 BLOK",
  "BURSA ENDÜSTRİYEL TESİS · 38.000 M²",
  "KADIKÖY TARİHİ YAPI · RESTORASYON",
  "İZMİR LİMAN TERMİNALİ · ÇELİK",
  "ANKARA HASTANE · GÜÇLENDİRME",
];

export default function Home() {
  return (
    <div className="flex min-h-full w-full flex-1 flex-col bg-background text-foreground">
      <SiteHeader />
      <Hero />
      <StatsBand />
      <Services />
      <QuoteBreak />
      <About />
      <Team />
      <Contact />
      <SiteFooter />
    </div>
  );
}

/* ---------- HEADER ---------- */
function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          className="flex items-baseline gap-2 font-mono text-[0.72rem] uppercase tracking-[0.22em]"
        >
          <span className="text-primary">▮</span>
          <span className="text-foreground">ATLAS</span>
          <span className="hidden text-muted-foreground sm:inline">
            / YAPI MÜHENDİSLİĞİ A.Ş.
          </span>
        </Link>
        <nav className="hidden items-center gap-8 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground md:flex">
          <a href="#hizmetler" className="transition-colors hover:text-foreground">
            01 · Hizmetler
          </a>
          <a href="#kurum" className="transition-colors hover:text-foreground">
            02 · Kurum
          </a>
          <a href="#ekip" className="transition-colors hover:text-foreground">
            03 · Ekip
          </a>
          <a href="#iletisim" className="transition-colors hover:text-foreground">
            04 · İletişim
          </a>
        </nav>
        <a
          href="#iletisim"
          className="hidden h-9 items-center justify-center border border-primary bg-primary px-4 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-primary/90 sm:inline-flex"
        >
          Brifi gönder →
        </a>
      </div>
    </header>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <div className="absolute inset-0 -z-10">
        <Image
          src={HERO_IMG}
          alt="Maslak siluetinde yüksek katlı bir yapı"
          fill
          priority
          sizes="100vw"
          className="object-cover [filter:grayscale(100%)_contrast(1.05)]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
      </div>

      {/* Hairline grid overlay */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18]">
        <div className="mx-auto grid h-full max-w-[1400px] grid-cols-12 px-6 md:px-10">
          {Array.from({ length: 11 }).map((_, i) => (
            <div key={i} className="border-l border-border" />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-6 pt-24 pb-12 md:px-10 md:pt-32 md:pb-20">
        <div className="flex flex-col gap-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="text-primary">▮</span>
            <span>Atlas Yapı Mühendisliği A.Ş. · Est. 2003</span>
          </div>
          <div className="text-muted-foreground/70">
            41.1086° N · 29.0223° E — MASLAK / İSTANBUL
          </div>
        </div>

        <h1 className="mt-10 max-w-5xl text-5xl font-semibold leading-[0.95] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          Yapısal güvenliği,
          <br />
          mühendislik
          <br />
          <span className="text-primary">titizliğiyle</span>.
        </h1>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6 md:col-start-1">
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Müteahhit firmalar, gayrimenkul geliştiricileri ve kamu projeleri
              için yapısal tasarım, statik analiz, sismik değerlendirme ve
              güçlendirme. 2003'ten bu yana 380+ projeyi hesabıyla, çiziminin
              son satırına kadar imzaladık.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#iletisim"
                className="inline-flex h-12 items-center justify-center border border-primary bg-primary px-6 font-mono text-[0.72rem] uppercase tracking-[0.22em] text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Proje brifi gönder →
              </a>
              <a
                href="#hizmetler"
                className="inline-flex h-12 items-center justify-center border border-border bg-transparent px-6 font-mono text-[0.72rem] uppercase tracking-[0.22em] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Uzmanlık alanları
              </a>
            </div>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <div className="border-t border-border pt-6">
              <div className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
                Sertifikasyon · Standart
              </div>
              <ul className="mt-4 space-y-3 font-mono text-[0.78rem] uppercase tracking-[0.14em] text-foreground/85">
                <li className="flex justify-between border-b border-border pb-3">
                  <span>TBDY 2018</span>
                  <span className="text-muted-foreground">UZMAN</span>
                </li>
                <li className="flex justify-between border-b border-border pb-3">
                  <span>EUROCODE 2 / 3 / 8</span>
                  <span className="text-muted-foreground">REFERENCE</span>
                </li>
                <li className="flex justify-between border-b border-border pb-3">
                  <span>ISO 9001 : 2015</span>
                  <span className="text-muted-foreground">CERT</span>
                </li>
                <li className="flex justify-between">
                  <span>İMO ÜYE FİRMA</span>
                  <span className="text-muted-foreground">2003</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* "Currently building" marquee */}
      <div className="border-t border-border bg-background/70">
        <div className="mx-auto flex max-w-[1400px] items-center gap-6 px-6 py-3 md:px-10">
          <span className="shrink-0 border border-primary px-2 py-1 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-primary">
            ● CURRENTLY BUILDING
          </span>
          <div className="relative flex-1 overflow-hidden">
            <div className="marquee-track flex w-max gap-10 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
              {[...currentlyBuilding, ...currentlyBuilding].map((item, i) => (
                <span key={i} className="flex items-center gap-10 whitespace-nowrap">
                  <span className="text-foreground/90">{item}</span>
                  <span className="text-primary">/</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- STATS BAND ---------- */
function StatsBand() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`border-border px-6 py-10 md:px-10 md:py-14 ${
              i < stats.length - 1 ? "border-b md:border-b-0 md:border-r" : ""
            } ${i < 2 ? "border-b md:border-b-0" : ""}`}
          >
            <div className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-primary">
              {String(i + 1).padStart(2, "0")} / 04
            </div>
            <div className="mt-4 flex items-baseline gap-1 text-5xl font-semibold tracking-tight text-foreground md:text-6xl">
              {s.value}
              <span className="text-primary">{s.suffix}</span>
            </div>
            <div className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- SERVICES ---------- */
function Services() {
  return (
    <section
      id="hizmetler"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-primary">
              02 / 06 — UZMANLIK
            </div>
            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">
              Yapısal mühendisliğin
              <br />
              <span className="text-muted-foreground">tüm dikey hattı.</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Ön projeden saha tesliminin son gününe kadar sorumluluk
              alıyoruz. Her hizmet kalemi, kendi ekibinin disiplini altında
              yürütülür.
            </p>
          </div>

          <div className="md:col-span-8">
            <div className="border-t border-border">
              {services.map((svc) => (
                <article
                  key={svc.code}
                  className="group grid grid-cols-12 items-start gap-4 border-b border-border py-7 transition-colors hover:bg-muted/40 md:gap-6 md:py-9"
                >
                  <div className="col-span-2 font-mono text-[0.72rem] uppercase tracking-[0.22em] text-primary md:col-span-1">
                    {svc.code}
                  </div>
                  <div className="col-span-10 md:col-span-7">
                    <h3 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-[0.95rem]">
                      {svc.body}
                    </p>
                  </div>
                  <div className="col-span-10 col-start-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground md:col-span-3 md:col-start-auto md:text-right">
                    {svc.spec}
                  </div>
                  <div className="col-span-12 hidden text-right text-primary transition-transform group-hover:translate-x-1 md:col-span-1 md:block">
                    →
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- QUOTE BREAK ---------- */
function QuoteBreak() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <div className="absolute inset-0 -z-10">
        <Image
          src={QUOTE_IMG}
          alt="Mimari hat detayı"
          fill
          sizes="100vw"
          className="object-cover [filter:grayscale(100%)_contrast(1.05)]"
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-background/80" />
      </div>

      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-36">
        <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-primary">
          03 / 06 — KURUCU SÖZÜ
        </div>
        <blockquote className="mt-8 max-w-4xl text-3xl font-medium leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
          <span className="text-primary">"</span>
          Bir yapı; içinde yaşayanın hayatına atılmış imzadır. Biz o imzayı
          kırmadan koruruz.
          <span className="text-primary">"</span>
        </blockquote>
        <div className="mt-10 flex items-center gap-6 border-t border-border pt-6">
          <div className="flex h-12 w-12 items-center justify-center border border-primary font-mono text-sm text-primary">
            OA
          </div>
          <div>
            <div className="text-sm font-semibold tracking-tight text-foreground">
              İnş. Yük. Müh. Onur Atlas
            </div>
            <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
              Kurucu Ortak · ATLAS YAPI
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  return (
    <section id="kurum" className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 md:grid-cols-2">
        <div className="relative min-h-[420px] border-b border-border md:border-b-0 md:border-r">
          <Image
            src={ABOUT_IMG}
            alt="Atlas Yapı ofis ve teknik bina detayı"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover [filter:grayscale(100%)_contrast(1.05)]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-background/30" />
          <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-8 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-foreground/85">
            <div>MASLAK · İSTANBUL</div>
            <div className="text-primary">EST. 2003</div>
          </div>
        </div>

        <div className="px-6 py-16 md:px-12 md:py-24">
          <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-primary">
            04 / 06 — KURUM
          </div>
          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            Hesap, çizim ve sahanın
            <br />
            <span className="text-muted-foreground">aynı dilde konuşması.</span>
          </h2>
          <p className="mt-6 max-w-prose text-sm leading-relaxed text-muted-foreground md:text-base">
            Atlas Yapı Mühendisliği, 2003 yılında İstanbul Maslak'ta kuruldu.
            Müteahhit firmalar, gayrimenkul geliştiricileri ve kamu projeleri
            için yapısal tasarım, sismik analiz ve güçlendirme hizmetleri
            yürütüyoruz. Ofis kadromuzda 18 mühendis, sahada düzenli olarak 14
            ilde projemiz bulunuyor.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-8">
            {[
              ["KURULUŞ", "2003"],
              ["MERKEZ", "MASLAK / İST"],
              ["YASAL FORM", "ANONİM ŞİRKET"],
              ["ÜYE", "İMO · TMMOB"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex flex-col gap-1 border-l border-border pl-4"
              >
                <dt className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
                  {k}
                </dt>
                <dd className="font-mono text-sm uppercase tracking-[0.12em] text-foreground">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------- TEAM ---------- */
function Team() {
  return (
    <section id="ekip" className="border-b border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-primary">
              05 / 06 — EKİP
            </div>
            <h2 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              İmzalanmış her hesabın arkasında bir mühendis var.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Liderlik kadromuz; tasarım, sismik ve saha disiplinlerini ayrı
            sorumluluk hatları olarak yürütür.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px bg-border md:grid-cols-3">
          {team.map((m) => (
            <article
              key={m.no}
              className="flex flex-col bg-background"
            >
              {/* Monogram tile */}
              <div className="relative flex h-72 items-center justify-center overflow-hidden border-b border-border bg-gradient-to-br from-card via-background to-muted">
                <div className="pointer-events-none absolute inset-0 opacity-30">
                  <div className="grid h-full grid-cols-6">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="border-l border-border" />
                    ))}
                  </div>
                </div>
                <span className="font-sans text-[10rem] font-semibold leading-none tracking-tighter text-primary/85">
                  {m.initials}
                </span>
                <div className="absolute left-5 top-5 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
                  Project № {m.no}/03
                </div>
                <div className="absolute right-5 top-5 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-foreground/85">
                  ATLAS
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-border pt-3 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-muted-foreground">
                  <span>MONOGRAM</span>
                  <span className="text-primary">▮</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {m.name}
                  </h3>
                  <div className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-primary">
                    {m.role}
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {m.bio}
                </p>

                <dl className="mt-2 grid grid-cols-3 gap-3 border-t border-border pt-4">
                  {m.stats.map(([k, v]) => (
                    <div key={k} className="flex flex-col gap-1">
                      <dt className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground">
                        {k}
                      </dt>
                      <dd className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-foreground">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CONTACT ---------- */
function Contact() {
  return (
    <section id="iletisim" className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 lg:grid-cols-2">
        {/* LEFT — photo + contact info */}
        <div className="relative isolate overflow-hidden border-b border-border lg:border-b-0 lg:border-r">
          <div className="absolute inset-0 -z-10">
            <Image
              src={CONTACT_IMG}
              alt="Atlas Yapı Maslak ofisinden bir kesit"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover [filter:grayscale(100%)_contrast(1.05)]"
            />
            <div className="absolute inset-0 bg-background/80" />
          </div>

          <div className="flex h-full flex-col justify-between gap-12 px-6 py-16 md:px-12 md:py-20">
            <div>
              <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-primary">
                06 / 06 — İLETİŞİM
              </div>
              <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                Mühendislik ofisimiz
                <br />
                <span className="text-muted-foreground">Maslak'ta açık.</span>
              </h2>
            </div>

            <dl className="grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-2">
              <ContactRow
                k="Adres"
                v={
                  <>
                    Maslak Mah. Bilim Sok.
                    <br />
                    No: 5 K:8, Sarıyer / İstanbul
                  </>
                }
              />
              <ContactRow k="Telefon" v="+90 (212) 386 17 02" />
              <ContactRow k="E-posta" v="iletisim@atlasyapi.com.tr" />
              <ContactRow k="Mesai" v="Pzt — Cuma · 08:30 → 18:30" />
              <ContactRow k="Koordinat" v="41.1086° N · 29.0223° E" />
              <ContactRow k="Sektör Kayıt" v="İMO · TMMOB · ANONİM ŞİRKET" />
            </dl>
          </div>
        </div>

        {/* RIGHT — form */}
        <div className="bg-background px-6 py-16 md:px-12 md:py-20">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function ContactRow({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border-l border-border pl-4">
      <dt className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
        {k}
      </dt>
      <dd className="font-mono text-sm leading-relaxed text-foreground">
        {v}
      </dd>
    </div>
  );
}

/* ---------- FOOTER ---------- */
function SiteFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-[1400px] px-6 py-10 md:px-10">
        <div className="flex flex-col gap-6 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-baseline gap-2 font-mono text-[0.7rem] uppercase tracking-[0.22em]">
            <span className="text-primary">▮</span>
            <span className="text-foreground">ATLAS YAPI MÜHENDİSLİĞİ A.Ş.</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
            <span>© {new Date().getFullYear()} · TÜM HAKLARI SAKLIDIR</span>
            <span>İMO · TMMOB</span>
            <span>BUILD 2026.04 / V.A — INDUSTRIAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
