import Image from "next/image";
import { ContactForm } from "@/components/site/contact-form";

const UNSPLASH = (id: string, w = 2400, q = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const services = [
  {
    n: "01",
    title: "Yapısal Tasarım",
    body: "Betonarme, çelik ve prefabrik yapı tasarımı.",
    photo: "1497366754035-f200968a6e72",
  },
  {
    n: "02",
    title: "Statik Analiz & Hesap",
    body: "Sonlu elemanlar (FEM) analizi, ETABS / SAP2000.",
    photo: "1486406146926-c627a92ad1ab",
  },
  {
    n: "03",
    title: "Sismik Değerlendirme",
    body: "Mevcut binaların deprem performans analizi (TBDY 2018).",
    photo: "1496564203457-11bb12075d90",
  },
  {
    n: "04",
    title: "Güçlendirme Projeleri",
    body: "Yıkmadan güçlendirme: FRP, mantolama, temel takviyesi.",
    photo: "1518005020951-eccb494ad742",
  },
  {
    n: "05",
    title: "Restorasyon & Korunan Yapılar",
    body: "Tarihi yapılarda yapısal koruma ve onarım.",
    photo: "1487958449943-2429e8be8625",
  },
  {
    n: "06",
    title: "Proje Yönetimi & Saha Kontrolü",
    body: "Şantiye denetimi, hakediş, kalite kontrol.",
    photo: "1497366216548-37526070297c",
  },
];

const stats = [
  { num: "22", label: "Yıl Tecrübe" },
  { num: "380+", label: "Tamamlanan Proje" },
  { num: "18", label: "Mühendis" },
  { num: "14", label: "İl" },
];

const team = [
  {
    initials: "OA",
    name: "İnş. Yük. Müh. Onur Atlas",
    role: "Kurucu Ortak",
    bio: "İTÜ Yük. Lisans, MIT M.Eng. 22 yıl tecrübe.",
  },
  {
    initials: "BŞ",
    name: "İnş. Yük. Müh. Berra Şahin",
    role: "Kıdemli Tasarım Müdürü",
    bio: "Çelik yapılar uzmanı. 14 yıl tecrübe.",
  },
  {
    initials: "KY",
    name: "İnş. Yük. Müh. Kerem Yıldız",
    role: "Sismik & Güçlendirme Müdürü",
    bio: "TBDY uzmanı. 12 yıl tecrübe.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-background text-foreground">
      <SiteHeader />
      <main className="flex flex-col">
        <Hero />
        <StatsStrip />
        <Practice />
        <QuoteBreak />
        <About />
        <Team />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ============================================================
 * Header
 * ============================================================ */
function SiteHeader() {
  return (
    <header className="absolute top-0 left-0 right-0 z-30 px-6 md:px-10 lg:px-16 py-6 md:py-8">
      <div className="flex items-center justify-between text-white mix-blend-difference">
        <a href="#" className="flex items-baseline gap-3">
          <span className="font-display text-2xl md:text-3xl tracking-tight">
            Atlas
          </span>
          <span className="kicker hidden sm:inline" style={{ color: "currentColor", opacity: 0.7 }}>
            Yapı Mühendisliği A.Ş.
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em]">
          <a href="#hizmetler" className="hover:opacity-60 transition-opacity">
            Hizmetler
          </a>
          <a href="#hakkimizda" className="hover:opacity-60 transition-opacity">
            Hakkımızda
          </a>
          <a href="#ekip" className="hover:opacity-60 transition-opacity">
            Ekip
          </a>
          <a href="#iletisim" className="hover:opacity-60 transition-opacity">
            İletişim
          </a>
        </nav>
        <a
          href="tel:+902123861702"
          className="hidden md:inline text-xs uppercase tracking-[0.18em] hover:opacity-60 transition-opacity"
        >
          +90 (212) 386 17 02
        </a>
      </div>
    </header>
  );
}

/* ============================================================
 * Hero — full-bleed photo, italic serif headline bottom-left
 * ============================================================ */
function Hero() {
  return (
    <section className="relative w-full h-[100svh] min-h-[640px] overflow-hidden">
      <Image
        src={UNSPLASH("1486325212027-8081e485255e")}
        alt="Mimari detay — gökdelen perspektifi"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Subtle bottom darken for legibility */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/70"
      />

      {/* Editorial masthead top-left */}
      <div className="absolute top-24 md:top-28 left-6 md:left-10 lg:left-16 text-white z-20">
        <div className="kicker !text-white/80">
          Vol. 22 · 2003 — 2026
        </div>
        <div className="mt-2 text-xs uppercase tracking-[0.18em] text-white/70">
          İstanbul · Maslak
        </div>
      </div>

      {/* Bottom-left headline */}
      <div className="absolute bottom-0 left-0 right-0 px-6 md:px-10 lg:px-16 pb-12 md:pb-16 lg:pb-20 text-white z-20">
        <div className="max-w-5xl">
          <p className="kicker !text-white/80 mb-6">
            Atlas Yapı Mühendisliği — Tagline
          </p>
          <h1 className="font-display text-[2.6rem] sm:text-6xl md:text-7xl lg:text-[6.5rem] leading-[1.02] tracking-tight">
            Yapısal güvenliği,
            <br />
            <span className="italic text-white">mühendislik</span>{" "}
            <span className="italic" style={{ color: "oklch(0.78 0.12 35)" }}>
              titizliğiyle
            </span>
            .
          </h1>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
            <a
              href="#hizmetler"
              className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.18em] border-b border-white/60 pb-1 hover:border-white transition-colors self-start"
            >
              Çalışmalarımız
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="tel:+902123861702"
              className="text-sm uppercase tracking-[0.18em] text-white/80 hover:text-white transition-colors"
            >
              +90 (212) 386 17 02
            </a>
          </div>
        </div>
      </div>

      {/* Right-edge running caption */}
      <div className="hidden lg:flex absolute right-10 bottom-16 text-white/60 z-20 text-[10px] uppercase tracking-[0.3em] [writing-mode:vertical-rl] rotate-180">
        Fotoğraf · Mimari Çalışma — 01
      </div>
    </section>
  );
}

/* ============================================================
 * Stats — light hairline-bordered, large serif numbers
 * ============================================================ */
function StatsStrip() {
  return (
    <section className="px-6 md:px-10 lg:px-16 py-20 md:py-28 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-baseline justify-between mb-12 gap-6">
          <p className="kicker">No. 01 — Atlas, Sayılarla</p>
          <span className="hidden md:block flex-1 h-px bg-border mx-8" />
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            2026
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-background px-6 md:px-8 py-10 md:py-14 flex flex-col gap-4"
            >
              <span className="serif-num font-display text-6xl md:text-7xl lg:text-8xl leading-none text-foreground">
                {s.num}
              </span>
              <span className="kicker">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 * Practice — 3-col grid, thumb + number + title + body + link
 * ============================================================ */
function Practice() {
  return (
    <section
      id="hizmetler"
      className="px-6 md:px-10 lg:px-16 py-24 md:py-32 border-b border-border"
    >
      <div className="max-w-7xl mx-auto">
        <header className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-16 md:mb-24">
          <div className="md:col-span-3">
            <p className="kicker mb-4">No. 02</p>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Hizmet Alanları
            </p>
          </div>
          <div className="md:col-span-9">
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight max-w-4xl">
              Tasarımdan saha denetimine,{" "}
              <span className="italic" style={{ color: "var(--primary)" }}>
                bütüncül
              </span>{" "}
              bir mühendislik pratiği.
            </h2>
            <div className="mt-8 h-px w-24 bg-[var(--primary)]" />
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {services.map((s) => (
            <article key={s.n} className="flex flex-col">
              <div className="relative w-full aspect-[4/3] overflow-hidden mb-6 bg-muted">
                <Image
                  src={UNSPLASH(s.photo, 800, 75)}
                  alt={s.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="flex items-baseline gap-4 mb-3">
                <span className="serif-num font-display text-3xl text-muted-foreground/70">
                  {s.n}
                </span>
                <span className="flex-1 h-px bg-border" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl leading-tight tracking-tight mb-3">
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground mb-6">
                {s.body}
              </p>
              <a
                href="#iletisim"
                className="group mt-auto inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-foreground self-start border-b border-foreground/20 pb-1 hover:border-foreground transition-colors"
              >
                İncele
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 * Quote break — full-width photo + magazine-style pull quote
 * ============================================================ */
function QuoteBreak() {
  return (
    <section className="relative w-full">
      <div className="relative w-full h-[70svh] min-h-[480px] md:min-h-[640px] overflow-hidden">
        <Image
          src={UNSPLASH("1487958449943-2429e8be8625")}
          alt="Mimari yapı — atmosferik"
          fill
          sizes="100vw"
          className="object-cover"
          style={{ filter: "saturate(0.6)" }}
        />
        <div aria-hidden className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 flex items-center px-6 md:px-10 lg:px-16">
          <div className="max-w-5xl">
            <p
              className="kicker mb-8"
              style={{ color: "oklch(0.78 0.12 35)" }}
            >
              Kurucunun sözünden
            </p>
            <blockquote className="font-display italic text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight">
              "Bir yapı; içinde yaşayanın hayatına atılmış imzadır.{" "}
              <span style={{ color: "oklch(0.82 0.10 35)" }}>
                Biz o imzayı kırmadan koruruz.
              </span>
              "
            </blockquote>
            <footer className="mt-10 flex items-center gap-4 text-white/80">
              <span className="h-px w-12 bg-white/40" />
              <cite className="not-italic text-xs uppercase tracking-[0.22em]">
                Onur Atlas — Kurucu Ortak
              </cite>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 * About
 * ============================================================ */
function About() {
  return (
    <section
      id="hakkimizda"
      className="px-6 md:px-10 lg:px-16 py-24 md:py-32 border-b border-border"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
        <div className="md:col-span-4">
          <p className="kicker mb-4">No. 03</p>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-12">
            Hakkımızda
          </p>
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
            <Image
              src={UNSPLASH("1429497419816-9ca5cfb4571a")}
              alt="Bina dış cephe"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-8 md:pl-8 lg:pl-16">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight">
            2003'ten beri,{" "}
            <span className="italic" style={{ color: "var(--primary)" }}>
              titiz
            </span>{" "}
            bir mühendislik pratiği.
          </h2>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8 text-base leading-relaxed text-foreground/85 max-w-3xl">
            <p>
              Atlas Yapı Mühendisliği A.Ş., İstanbul Maslak'ta kurulu kurumsal
              bir yapı mühendisliği firmasıdır. 22 yıllık birikimimizle,
              betonarme ve çelik yapıların tasarımından sismik
              değerlendirmesine, güçlendirmeden tarihi yapı korumasına dek
              uzanan bütüncül bir hizmet sunuyoruz.
            </p>
            <p>
              Türkiye'nin 14 ilinde 380'i aşkın projeyi, akademik temelli bir
              yaklaşım ve titiz saha denetimiyle hayata geçirdik. Her proje
              için TBDY 2018 ve uluslararası standartlara dayalı bağımsız bir
              değerlendirme yürütüyoruz.
            </p>
          </div>

          <dl className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8 max-w-3xl border-t border-border pt-10">
            <Meta label="Kuruluş" value="2003" />
            <Meta label="Merkez" value="Maslak / İstanbul" />
            <Meta label="Yetki" value="TBDY 2018" />
            <Meta label="Standartlar" value="Eurocode" />
          </dl>
        </div>
      </div>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="kicker mb-2">{label}</dt>
      <dd className="font-display text-xl md:text-2xl tracking-tight">{value}</dd>
    </div>
  );
}

/* ============================================================
 * Team — editorial monogram blocks (NO AI portraits)
 * ============================================================ */
function Team() {
  return (
    <section
      id="ekip"
      className="px-6 md:px-10 lg:px-16 py-24 md:py-32 border-b border-border"
    >
      <div className="max-w-7xl mx-auto">
        <header className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-16 md:mb-24">
          <div className="md:col-span-3">
            <p className="kicker mb-4">No. 04</p>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Ekip
            </p>
          </div>
          <div className="md:col-span-9">
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight max-w-3xl">
              <span className="italic">Disiplinlerarası</span> bir mühendislik
              kadrosu.
            </h2>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-16">
          {team.map((m, i) => (
            <article key={m.initials} className="flex flex-col">
              <MonogramBlock initials={m.initials} index={i} />
              <h3 className="mt-6 font-display text-2xl md:text-3xl leading-tight tracking-tight">
                {m.name}
              </h3>
              <p
                className="mt-2 font-display italic text-base"
                style={{ color: "var(--primary)" }}
              >
                {m.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {m.bio}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MonogramBlock({
  initials,
  index,
}: {
  initials: string;
  index: number;
}) {
  // Use atmospheric architecture photos as concrete-texture grayscale background
  const bgPhotos = [
    "1486406146926-c627a92ad1ab",
    "1496564203457-11bb12075d90",
    "1487958449943-2429e8be8625",
  ];
  const photo = bgPhotos[index % bgPhotos.length];
  return (
    <div className="relative w-full aspect-[4/5] overflow-hidden bg-muted">
      <Image
        src={UNSPLASH(photo, 800, 70)}
        alt=""
        aria-hidden
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover grayscale opacity-60"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(20,18,16,0.45) 0%, rgba(20,18,16,0.65) 100%)",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display italic text-white text-[7rem] sm:text-[9rem] md:text-[10rem] leading-none tracking-tighter">
          {initials}
        </span>
      </div>
      <div className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.22em] text-white/70">
        — Atlas {String(index + 1).padStart(2, "0")}
      </div>
    </div>
  );
}

/* ============================================================
 * Contact — split: photo left, form right
 * ============================================================ */
function Contact() {
  return (
    <section id="iletisim" className="w-full border-b border-border">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left: full photo */}
        <div className="relative min-h-[480px] lg:min-h-[920px] order-2 lg:order-1">
          <Image
            src={UNSPLASH("1497366811353-6870744d04b2")}
            alt="Atlas Yapı ofisi"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/50"
          />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <p className="kicker !text-white/80 mb-3">Maslak / Sarıyer</p>
            <p className="font-display text-2xl md:text-3xl italic leading-tight">
              "Bir proje, ilk imzadan teslime kadar aynı titizlikle taşınmalıdır."
            </p>
          </div>
        </div>

        {/* Right: form on warm-white */}
        <div className="bg-background px-6 md:px-10 lg:px-16 py-20 md:py-28 order-1 lg:order-2 flex flex-col">
          <div className="flex items-baseline justify-between mb-10">
            <p className="kicker">No. 05 — İletişim</p>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              2026
            </p>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight mb-6">
            Projenizi <span className="italic">birlikte</span> okuyalım.
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground max-w-lg mb-12">
            Ön değerlendirme görüşmemiz ücretsizdir. Aşağıdaki formu
            doldurun; ilgili müdürlüğümüz bir iş günü içinde size dönsün.
          </p>

          <ContactForm />

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 border-t border-border pt-10 max-w-2xl">
            <ContactBlock
              label="Adres"
              lines={[
                "Maslak Mah. Bilim Sok. No: 5",
                "K:8, Sarıyer / İstanbul",
              ]}
            />
            <ContactBlock
              label="Telefon"
              lines={["+90 (212) 386 17 02"]}
              href="tel:+902123861702"
            />
            <ContactBlock
              label="E-posta"
              lines={["iletisim@atlasyapi.com.tr"]}
              href="mailto:iletisim@atlasyapi.com.tr"
            />
            <ContactBlock
              label="Çalışma Saatleri"
              lines={["Pzt – Cuma", "08:30 – 18:30"]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactBlock({
  label,
  lines,
  href,
}: {
  label: string;
  lines: string[];
  href?: string;
}) {
  const content = (
    <>
      <dt className="kicker mb-3">{label}</dt>
      <dd className="font-display text-lg md:text-xl leading-snug tracking-tight">
        {lines.map((l, i) => (
          <span key={i} className="block">
            {l}
          </span>
        ))}
      </dd>
    </>
  );
  if (href) {
    return (
      <a
        href={href}
        className="block hover:text-[var(--primary)] transition-colors"
      >
        {content}
      </a>
    );
  }
  return <div>{content}</div>;
}

/* ============================================================
 * Footer
 * ============================================================ */
function SiteFooter() {
  return (
    <footer className="px-6 md:px-10 lg:px-16 py-12 md:py-16 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div>
          <p className="font-display text-3xl md:text-4xl tracking-tight">
            Atlas <span className="italic">Yapı</span>
          </p>
          <p className="kicker mt-3">
            Mühendislik A.Ş. — Vol. 22 · 2003–2026
          </p>
        </div>
        <div className="flex flex-col md:items-end gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <p>© 2026 Atlas Yapı Mühendisliği A.Ş.</p>
          <p>İstanbul — Türkiye</p>
        </div>
      </div>
    </footer>
  );
}
