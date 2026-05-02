import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Clock,
  Compass,
  Hammer,
  Landmark,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  SquareStack,
  Waves,
} from "lucide-react";

import { ContactForm } from "@/components/site/contact-form";

const stats = [
  { label: "Yıl tecrübe", value: "22" },
  { label: "Tamamlanan proje", value: "380+" },
  { label: "Mühendis", value: "18" },
  { label: "Faaliyet ili", value: "14" },
];

const services = [
  {
    no: "01",
    icon: SquareStack,
    title: "Yapısal Tasarım",
    description: "Betonarme, çelik ve prefabrik yapı tasarımı.",
    span: "lg:col-span-3",
    feature: true,
  },
  {
    no: "02",
    icon: Compass,
    title: "Statik Analiz & Hesap",
    description: "Sonlu elemanlar (FEM), ETABS / SAP2000.",
    span: "lg:col-span-3",
    feature: true,
  },
  {
    no: "03",
    icon: Waves,
    title: "Sismik Değerlendirme",
    description:
      "Mevcut binaların deprem performans analizi (TBDY 2018).",
    span: "lg:col-span-2",
    feature: false,
  },
  {
    no: "04",
    icon: ShieldCheck,
    title: "Güçlendirme Projeleri",
    description: "FRP, mantolama, temel takviyesi.",
    span: "lg:col-span-2",
    feature: false,
  },
  {
    no: "05",
    icon: Landmark,
    title: "Restorasyon & Korunan Yapılar",
    description: "Tarihi yapılarda yapısal koruma.",
    span: "lg:col-span-2",
    feature: false,
  },
  {
    no: "06",
    icon: Hammer,
    title: "Proje Yönetimi & Saha Kontrolü",
    description: "Şantiye denetimi, hakediş, kalite kontrol.",
    span: "lg:col-span-3",
    feature: false,
  },
];

const team = [
  {
    initials: "OA",
    name: "Onur Atlas",
    title: "İnş. Yük. Müh. — Kurucu Ortak",
    bio: "İTÜ Yük. Lisans, MIT M.Eng. Yüksek katlı yapılar ve sismik tasarım üzerine 22 yıl saha tecrübesi.",
    meta: ["İTÜ · MIT", "22 yıl", "Kurucu"],
  },
  {
    initials: "BŞ",
    name: "Berra Şahin",
    title: "Kıdemli Tasarım Müdürü",
    bio: "Çelik yapılar, endüstriyel tesis tasarımı ve geniş açıklıklı yapılarda 14 yıllık uzmanlık.",
    meta: ["Çelik yapılar", "14 yıl", "Tasarım"],
  },
  {
    initials: "KY",
    name: "Kerem Yıldız",
    title: "Sismik & Güçlendirme Müdürü",
    bio: "TBDY 2018 değerlendirme süreçleri, performans bazlı tasarım ve güçlendirme uygulamalarında uzman.",
    meta: ["TBDY 2018", "12 yıl", "Sismik"],
  },
];

const sectors = [
  "Yüksek katlı ofis",
  "Endüstriyel tesis",
  "Hastane",
  "Eğitim yapıları",
  "Konut kompleksi",
  "Tarihi yapı",
  "Altyapı",
  "Veri merkezi",
];

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background text-foreground">
      {/* ─────────────────  NAV  ───────────────── */}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 lg:px-10">
          <a href="#" className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="flex size-7 items-center justify-center rounded-md bg-foreground text-[11px] font-semibold tracking-tight text-background"
            >
              A
            </span>
            <span className="text-[15px] font-medium tracking-tight">
              Atlas Yapı
            </span>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              Mühendisliği
            </span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            <a
              href="#capabilities"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Hizmetler
            </a>
            <a
              href="#approach"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Yaklaşım
            </a>
            <a
              href="#team"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Ekip
            </a>
            <a
              href="#contact"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              İletişim
            </a>
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Brief gönder
            <ArrowRight className="size-3.5" strokeWidth={2} />
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* ─────────────────  HERO  ───────────────── */}
        <section className="relative">
          <div className="mx-auto w-full max-w-6xl px-6 pt-20 pb-14 lg:px-10 lg:pt-32 lg:pb-20">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Atlas Yapı Mühendisliği A.Ş. · İstanbul · 2003
              </span>
            </div>

            <h1 className="mt-8 max-w-4xl text-balance text-[44px] font-medium leading-[1.05] tracking-[-0.02em] sm:text-6xl lg:text-[80px] lg:leading-[0.98]">
              Yapısal{" "}
              <span className="text-primary">güvenliği</span>,
              <br className="hidden sm:block" /> mühendislik titizliğiyle.
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              22 yıldır kurumsal yatırımcılar, kamu kurumları ve mimarlık
              ofisleri için yapısal tasarım, sismik değerlendirme ve
              güçlendirme projeleri yürütüyoruz. Karar veren mühendisliğe
              odaklı, belgelenebilir bir yaklaşım.
            </p>

            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
              >
                Proje brief&apos;i başlat
                <ArrowRight className="size-4" strokeWidth={2} />
              </a>
              <a
                href="#capabilities"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                Yetkinliklerimiz
              </a>
            </div>
          </div>

          {/* narrow atmospheric strip BELOW headline */}
          <div className="mx-auto w-full max-w-6xl px-6 pb-20 lg:px-10">
            <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-muted sm:h-56 lg:h-64">
              <Image
                src="https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=2400&q=80"
                alt="Yüksek yapı detayı"
                fill
                priority
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 text-background">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
                  Levent Tower · 2023 · Statik & Sismik Tasarım
                </span>
                <ArrowUpRight
                  className="size-4 [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.4))]"
                  strokeWidth={1.8}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────  STATS  ───────────────── */}
        <section className="border-y border-border bg-secondary/40">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-2 divide-y divide-border border-x border-border bg-background lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="flex flex-col gap-2 p-8 lg:p-10"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  0{i + 1}
                </span>
                <span className="text-4xl font-medium tracking-tight text-foreground lg:text-5xl">
                  {stat.value}
                </span>
                <span className="text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ─────────────────  CAPABILITIES (BENTO)  ───────────────── */}
        <section
          id="capabilities"
          className="mx-auto w-full max-w-6xl px-6 py-24 lg:px-10 lg:py-32"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                01 — Capabilities
              </span>
              <h2 className="mt-5 text-balance text-3xl font-medium leading-[1.1] tracking-[-0.015em] sm:text-4xl lg:text-5xl">
                Hizmet kapsamı,{" "}
                <span className="text-muted-foreground">
                  fizibiliteden saha kontrolüne kadar.
                </span>
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted-foreground lg:col-span-7 lg:pt-2 lg:text-lg">
              Her proje; yatırım kararını destekleyen bir teknik kısım, izlenebilir
              hesap dosyaları ve şantiye dönüşünde uygulanabilir bir teslimat
              standardı içerir. Tasarımdan teslime tek bir mühendislik kaydı.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.no}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[0_8px_24px_-12px_rgba(15,23,42,0.12)] sm:p-7 ${service.span} ${service.feature ? "lg:min-h-[260px]" : "lg:min-h-[220px]"}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
                      <Icon className="size-5" strokeWidth={1.6} />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      {service.no}
                    </span>
                  </div>
                  <div className="mt-10">
                    <h3 className="text-lg font-medium tracking-tight text-foreground sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                  <div className="absolute right-6 bottom-6 opacity-0 transition-opacity group-hover:opacity-100">
                    <ArrowUpRight
                      className="size-4 text-primary"
                      strokeWidth={1.8}
                    />
                  </div>
                </article>
              );
            })}
          </div>

          {/* sectors strip */}
          <div className="mt-14 flex flex-col gap-4 rounded-2xl border border-dashed border-border bg-secondary/30 p-6 lg:flex-row lg:items-center lg:gap-8 lg:p-8">
            <div className="shrink-0">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Sektörler
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {sectors.map((sector) => (
                <span
                  key={sector}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────────────  PULL QUOTE  ───────────────── */}
        <section className="mx-auto w-full max-w-6xl px-6 pb-24 lg:px-10 lg:pb-32">
          <figure className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 sm:p-12 lg:p-16">
            <span
              aria-hidden
              className="absolute inset-y-6 left-0 w-[3px] rounded-r-full bg-primary"
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
              Kurucu sözü
            </span>
            <blockquote className="mt-6 text-balance text-2xl font-medium leading-[1.25] tracking-[-0.01em] text-foreground sm:text-3xl lg:text-[40px] lg:leading-[1.15]">
              “Bir yapı; içinde yaşayanın hayatına atılmış imzadır. Biz o
              imzayı{" "}
              <span className="text-primary">kırmadan koruruz</span>.”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex size-9 items-center justify-center rounded-full bg-secondary text-[11px] font-semibold tracking-tight text-foreground">
                OA
              </span>
              <span>
                <span className="text-foreground">Onur Atlas</span> · Kurucu
                Ortak, İnş. Yük. Müh.
              </span>
            </figcaption>
          </figure>
        </section>

        {/* ─────────────────  APPROACH  ───────────────── */}
        <section
          id="approach"
          className="border-t border-border bg-secondary/30"
        >
          <div className="mx-auto w-full max-w-6xl px-6 py-24 lg:px-10 lg:py-32">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                  02 — Approach
                </span>
                <h2 className="mt-5 text-balance text-3xl font-medium leading-[1.1] tracking-[-0.015em] sm:text-4xl lg:text-5xl">
                  Mühendislik titizliği, izlenebilir teslimat.
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                  Her aşamada karar gerekçeleri belgelenir. Yatırımcı, mimar ve
                  yüklenici arasında tek bir mühendislik referansı oluştururuz.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
                {[
                  {
                    no: "01",
                    title: "Bağlam analizi",
                    desc: "Saha, zemin raporu, mevcut çizim seti ve regülasyon eşlemesi.",
                  },
                  {
                    no: "02",
                    title: "Tasarım & hesap",
                    desc: "ETABS / SAP2000 modeli, FEM doğrulamaları, alternatif sistem karşılaştırması.",
                  },
                  {
                    no: "03",
                    title: "Belgeleme",
                    desc: "Hesap raporu, çizim seti, malzeme şartnamesi, kontrol listesi.",
                  },
                  {
                    no: "04",
                    title: "Saha kontrolü",
                    desc: "Şantiye denetimi, hakediş, kalite kontrol ve kabul süreçleri.",
                  },
                ].map((step) => (
                  <div
                    key={step.no}
                    className="rounded-xl border border-border bg-card p-6"
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                        {step.no}
                      </span>
                      <Building2
                        className="size-4 text-muted-foreground"
                        strokeWidth={1.6}
                      />
                    </div>
                    <h3 className="mt-5 text-base font-medium tracking-tight text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────  TEAM  ───────────────── */}
        <section
          id="team"
          className="mx-auto w-full max-w-6xl px-6 py-24 lg:px-10 lg:py-32"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                03 — Team
              </span>
              <h2 className="mt-5 text-balance text-3xl font-medium leading-[1.1] tracking-[-0.015em] sm:text-4xl lg:text-5xl">
                Karar veren mühendislik.
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted-foreground lg:col-span-7 lg:pt-2 lg:text-lg">
              18 mühendisten oluşan ekibimiz; tasarım, sismik analiz ve saha
              uygulamasında ortalama 14 yıl deneyime sahip. Üç kıdemli ortak
              proje süresince doğrudan teknik sorumluluk üstlenir.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            {team.map((member) => (
              <article
                key={member.initials}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[0_8px_24px_-12px_rgba(15,23,42,0.12)]"
              >
                <div
                  aria-hidden
                  className="relative flex h-44 items-center justify-center bg-gradient-to-br from-secondary via-background to-accent"
                >
                  <span className="text-7xl font-medium tracking-tight text-primary">
                    {member.initials}
                  </span>
                  <span className="absolute right-5 top-5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Atlas · {member.initials}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-medium tracking-tight text-foreground">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {member.title}
                  </p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">
                    {member.bio}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    {member.meta.map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ─────────────────  CONTACT  ───────────────── */}
        <section
          id="contact"
          className="border-t border-border bg-secondary/30"
        >
          <div className="mx-auto w-full max-w-6xl px-6 py-24 lg:px-10 lg:py-32">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                  04 — Contact
                </span>
                <h2 className="mt-5 text-balance text-3xl font-medium leading-[1.1] tracking-[-0.015em] sm:text-4xl lg:text-5xl">
                  Bir mühendisle konuşun.
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                  Doğrudan ekipten teknik bir geri dönüş için projenizi
                  paylaşın. İlk değerlendirmemiz ücretsizdir.
                </p>

                <ul className="mt-10 space-y-5 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background">
                      <MapPin
                        className="size-4 text-primary"
                        strokeWidth={1.6}
                      />
                    </span>
                    <span>
                      <span className="block font-medium text-foreground">
                        Maslak Mah. Bilim Sok. No: 5 K:8
                      </span>
                      <span className="block text-muted-foreground">
                        Sarıyer / İstanbul
                      </span>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background">
                      <Phone
                        className="size-4 text-primary"
                        strokeWidth={1.6}
                      />
                    </span>
                    <a
                      href="tel:+902123861702"
                      className="font-medium text-foreground hover:text-primary"
                    >
                      +90 (212) 386 17 02
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background">
                      <Mail
                        className="size-4 text-primary"
                        strokeWidth={1.6}
                      />
                    </span>
                    <a
                      href="mailto:iletisim@atlasyapi.com.tr"
                      className="font-medium text-foreground hover:text-primary"
                    >
                      iletisim@atlasyapi.com.tr
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background">
                      <Clock
                        className="size-4 text-primary"
                        strokeWidth={1.6}
                      />
                    </span>
                    <span className="text-muted-foreground">
                      Pazartesi – Cuma · 08:30 – 18:30
                    </span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ─────────────────  FOOTER  ───────────────── */}
      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-muted-foreground lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="flex size-6 items-center justify-center rounded-md bg-foreground text-[10px] font-semibold tracking-tight text-background"
            >
              A
            </span>
            <span className="text-foreground">Atlas Yapı Mühendisliği A.Ş.</span>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em]">
            © 2026 — Tüm hakları saklıdır
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">
              KVKK
            </a>
            <a href="#" className="hover:text-foreground">
              Gizlilik
            </a>
            <a href="#" className="hover:text-foreground">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
