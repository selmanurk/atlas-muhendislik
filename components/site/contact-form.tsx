"use client";

import { useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border-t border-border pt-10">
        <p className="kicker mb-4">Teşekkürler</p>
        <p className="font-display text-3xl italic leading-tight">
          Mesajınız iletildi. En geç bir iş günü içinde geri döneceğiz.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <FieldText
          id="name"
          name="name"
          label="Ad Soyad"
          autoComplete="name"
          required
        />
        <FieldText
          id="company"
          name="company"
          label="Kurum"
          autoComplete="organization"
        />
        <FieldText
          id="email"
          name="email"
          type="email"
          label="E-posta"
          autoComplete="email"
          required
        />
        <FieldText
          id="phone"
          name="phone"
          type="tel"
          label="Telefon"
          autoComplete="tel"
        />
      </div>

      <FieldSelect
        id="service"
        name="service"
        label="İlgilendiğiniz Hizmet"
        options={[
          "Yapısal Tasarım",
          "Statik Analiz & Hesap",
          "Sismik Değerlendirme",
          "Güçlendirme Projeleri",
          "Restorasyon & Korunan Yapılar",
          "Proje Yönetimi & Saha Kontrolü",
        ]}
      />

      <FieldTextarea
        id="message"
        name="message"
        label="Proje Hakkında"
        rows={5}
        required
      />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pt-2">
        <p className="text-xs text-muted-foreground max-w-md leading-relaxed">
          Mesajınız Atlas Yapı'nın ilgili müdürlüğüne iletilir. Ön
          değerlendirme talepleriniz için ücretsiz görüşme sunuyoruz.
        </p>
        <button
          type="submit"
          className="group inline-flex items-center gap-3 self-start text-sm uppercase tracking-[0.18em] text-foreground border-b border-foreground pb-1 hover:text-[var(--primary)] hover:border-[var(--primary)] transition-colors"
        >
          Mesajı Gönder
          <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
        </button>
      </div>
    </form>
  );
}

function FieldText({
  id,
  name,
  label,
  type = "text",
  required,
  autoComplete,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="kicker"
      >
        {label}
        {required && <span className="text-[var(--primary)] ml-1">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full bg-transparent border-0 border-b border-border py-2 text-base font-sans text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-foreground transition-colors"
      />
    </div>
  );
}

function FieldTextarea({
  id,
  name,
  label,
  rows,
  required,
}: {
  id: string;
  name: string;
  label: string;
  rows?: number;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="kicker">
        {label}
        {required && <span className="text-[var(--primary)] ml-1">*</span>}
      </label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        required={required}
        className="w-full bg-transparent border-0 border-b border-border py-2 text-base font-sans text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-foreground transition-colors resize-none"
      />
    </div>
  );
}

function FieldSelect({
  id,
  name,
  label,
  options,
}: {
  id: string;
  name: string;
  label: string;
  options: string[];
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="kicker">
        {label}
      </label>
      <select
        id={id}
        name={name}
        defaultValue=""
        className="w-full bg-transparent border-0 border-b border-border py-2 text-base font-sans text-foreground focus:outline-none focus:border-foreground transition-colors appearance-none"
      >
        <option value="" disabled>
          Seçiniz —
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
