"use client";

import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    // Simulate a request — keep visual rhythm honest
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  }

  if (submitted) {
    return (
      <div className="border border-border bg-card p-10">
        <div className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-primary">
          Transmission · 200 OK
        </div>
        <h3 className="mt-4 text-3xl font-semibold tracking-tight">
          Talep alındı.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Mühendislik ekibimiz mesajınızı işleme aldı. 1 iş günü içinde
          iletisim@atlasyapi.com.tr üzerinden geri dönüş yapılacaktır.
        </p>
        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
          <div className="flex justify-between">
            <span>Ref</span>
            <span className="text-foreground">ATL-{Date.now().toString().slice(-6)}</span>
          </div>
          <div className="flex justify-between">
            <span>Status</span>
            <span className="text-primary">QUEUED FOR REVIEW</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-8 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-primary"
        >
          → Yeni talep gönder
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-border bg-card p-8 sm:p-10"
    >
      <div className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-primary">
        Form · 01
      </div>
      <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
        Proje brifi gönderin.
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Tipoloji, kat sayısı, lokasyon ve takvim bilgisi yeterlidir.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Ad Soyad" name="fullname">
          <Input
            id="fullname"
            name="fullname"
            required
            placeholder="Adınız"
            className="h-11 rounded-none border-border bg-transparent text-sm"
          />
        </Field>
        <Field label="Firma" name="company">
          <Input
            id="company"
            name="company"
            placeholder="Firma adı"
            className="h-11 rounded-none border-border bg-transparent text-sm"
          />
        </Field>
        <Field label="E-posta" name="email">
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="ornek@firma.com"
            className="h-11 rounded-none border-border bg-transparent text-sm"
          />
        </Field>
        <Field label="Telefon" name="phone">
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+90 5•• ••• •• ••"
            className="h-11 rounded-none border-border bg-transparent text-sm"
          />
        </Field>
        <Field label="Hizmet alanı" name="service" full>
          <select
            id="service"
            name="service"
            defaultValue=""
            className="h-11 w-full rounded-none border border-border bg-transparent px-3 text-sm text-foreground outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            <option value="" disabled>
              Hizmet seçin
            </option>
            <option value="tasarim">Yapısal Tasarım</option>
            <option value="statik">Statik Analiz & Hesap</option>
            <option value="sismik">Sismik Değerlendirme</option>
            <option value="guclendirme">Güçlendirme Projeleri</option>
            <option value="restorasyon">Restorasyon & Korunan Yapılar</option>
            <option value="saha">Proje Yönetimi & Saha Kontrolü</option>
          </select>
        </Field>
        <Field label="Proje brifi" name="message" full>
          <Textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Tipoloji, kat sayısı, m², lokasyon, hedef takvim..."
            className="rounded-none border-border bg-transparent text-sm"
          />
        </Field>
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
          KVKK · Verileriniz yalnızca bu talep için işlenir.
        </p>
        <Button
          type="submit"
          disabled={submitting}
          className="h-11 rounded-none bg-primary px-6 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-primary-foreground hover:bg-primary/90"
        >
          {submitting ? "İletiliyor…" : "Talebi gönder →"}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  children,
  full = false,
}: {
  label: string;
  name: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={full ? "sm:col-span-2" : undefined}>
      <Label
        htmlFor={name}
        className="mb-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground"
      >
        {label}
      </Label>
      {children}
    </div>
  );
}
