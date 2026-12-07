"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, ArrowUpRight } from "lucide-react";
import { certifications } from "@/data/portofolio";

export default function Certifications() {
  const [active, setActive] = useState(0);
  const items = certifications.items;
  const current = items[active];

  return (
    <section
      id="certifications"
      className="mx-auto max-w-[1120px] px-6 pb-20 pt-36 sm:px-10"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-fg/50">
        {certifications.eyebrow}
      </p>
      <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">
        {certifications.heading}
      </h2>
      <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-fg/60">
        {certifications.description}
      </p>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]">
        {/* Kiri: daftar kartu */}
        <ul className="flex max-h-[420px] flex-col gap-3 overflow-y-auto pr-1 lg:max-h-[520px]">
          {items.map((item, i) => {
            const isActive = i === active;
            return (
              <li key={`${item.title}-${i}`}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={isActive}
                  className={`group flex w-full items-center gap-4 rounded-2xl border bg-surface p-4 text-left shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                    isActive ? "border-fg" : "border-fg/5"
                  }`}
                >
                  <span
                    className={`font-mono text-xs transition ${
                      isActive ? "text-fg" : "text-fg/40"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-fg/60">
                      {item.issuer}
                    </span>
                  </span>

                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition ${
                      isActive ? "bg-fg text-bg" : "bg-fg/5 text-fg/50"
                    }`}
                  >
                    <Award className="h-4 w-4" />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Kanan: detail */}
        <div
          key={active}
          className="fade-up overflow-hidden rounded-2xl border border-fg/5 bg-surface shadow-sm"
        >
          <div className="relative aspect-[16/11] bg-fg/5">
            {current.image ? (
              <Image
                src={current.image}
                alt={`Sertifikat ${current.title}`}
                fill
                sizes="(min-width: 1024px) 620px, 100vw"
                className="object-contain"
              />
            ) : (
              <div className="grid h-full w-full place-items-center">
                <Award className="h-16 w-16 text-fg/20" strokeWidth={1.2} />
              </div>
            )}
          </div>

          <div className="p-6 sm:p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-fg/50">
              {current.date}
            </p>
            <h3 className="mt-2 text-xl font-bold leading-snug sm:text-2xl">
              {current.title}
            </h3>
            <p className="mt-1 text-[15px] text-fg/60">{current.issuer}</p>

            {current.credentialId && (
              <p className="mt-4 font-mono text-xs text-fg/50">
                ID: {current.credentialId}
              </p>
            )}

            {current.href && (
              <a
                href={current.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 border-b-2 border-fg pb-0.5 text-sm font-semibold transition hover:opacity-60"
              >
                View Credential
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}