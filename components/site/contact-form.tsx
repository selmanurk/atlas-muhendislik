"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const services = [
  "Yapısal Tasarım",
  "Statik Analiz & Hesap",
  "Sismik Değerlendirme",
  "Güçlendirme Projeleri",
  "Restorasyon & Korunan Yapılar",
  "Proje Yönetimi & Saha Kontrolü",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-2xl border border-border bg-card p-10 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex items-start gap-4">
          <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-accent">
            <CheckCircle2
              className="size-5 text-primary"
              strokeWidth={1.6}
            />
          </div>
          <div>
            <h3 className="text-lg font-medium tracking-tight text-foreground">
              Mesajınız iletildi
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Talebinizi aldık. Ekibimizden bir mühendis bir iş günü içinde geri
              dönüş sağlayacaktır.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-6 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Yeni bir mesaj gönder
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-2xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8"
    >
      <div className="flex items-baseline justify-between">
        <h3 className="text-lg font-medium tracking-tight text-foreground">
          Proje brief&apos;i
        </h3>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          02 — Talep
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Birkaç satırla bağlamı paylaşın. Bir iş günü içinde teknik bir
        mühendisten dönüş alırsınız.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label
            htmlFor="name"
            className="text-xs font-medium tracking-wide text-foreground"
          >
            Ad Soyad
          </Label>
          <Input
            id="name"
            name="name"
            required
            placeholder="Adınız"
            className="h-11 rounded-lg border-border bg-background px-3.5 text-sm shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
          />
        </div>
        <div className="space-y-2">
          <Label
            htmlFor="company"
            className="text-xs font-medium tracking-wide text-foreground"
          >
            Şirket
          </Label>
          <Input
            id="company"
            name="company"
            placeholder="Şirket / kurum"
            className="h-11 rounded-lg border-border bg-background px-3.5 text-sm shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
          />
        </div>
        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="text-xs font-medium tracking-wide text-foreground"
          >
            E-posta
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="ornek@sirket.com"
            className="h-11 rounded-lg border-border bg-background px-3.5 text-sm shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
          />
        </div>
        <div className="space-y-2">
          <Label
            htmlFor="phone"
            className="text-xs font-medium tracking-wide text-foreground"
          >
            Telefon
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+90"
            className="h-11 rounded-lg border-border bg-background px-3.5 text-sm shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
          />
        </div>
      </div>

      <div className="mt-5 space-y-2">
        <Label
          htmlFor="service"
          className="text-xs font-medium tracking-wide text-foreground"
        >
          İlgilendiğiniz hizmet
        </Label>
        <select
          id="service"
          name="service"
          defaultValue=""
          className="h-11 w-full appearance-none rounded-lg border border-border bg-background bg-[url('data:image/svg+xml;utf8,<svg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2212%22%20height=%2212%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%23667085%22%20stroke-width=%222%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22><polyline%20points=%226%209%2012%2015%2018%209%22/></svg>')] bg-[position:right_0.85rem_center] bg-no-repeat px-3.5 pr-10 text-sm text-foreground shadow-[0_1px_2px_rgba(15,23,42,0.03)] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
        >
          <option value="" disabled>
            Bir hizmet seçin
          </option>
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5 space-y-2">
        <Label
          htmlFor="message"
          className="text-xs font-medium tracking-wide text-foreground"
        >
          Proje detayı
        </Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Yapı türü, lokasyon, kapsam ve mevcut belgeler hakkında kısa bilgi…"
          className="min-h-32 rounded-lg border-border bg-background px-3.5 py-3 text-sm shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
        />
      </div>

      <div className="mt-8 flex flex-col-reverse items-stretch justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs leading-relaxed text-muted-foreground">
          Gönder düğmesine basarak bilgilerinizin proje değerlendirmesi için
          işlenmesini kabul etmiş olursunuz.
        </p>
        <Button
          type="submit"
          className="h-11 gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Brief&apos;i gönder
          <ArrowRight className="size-4" strokeWidth={1.8} />
        </Button>
      </div>
    </form>
  );
}
