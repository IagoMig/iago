import React, { useState } from 'react';
import { LiquidReveal } from '../ui/LiquidReveal';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const email = 'iago@lunaris.agency';
  const phone = '41991091473';
  const phoneFormatted = '(41) 99109-1473';

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28 px-6 sm:px-12 max-w-5xl mx-auto">
      {/* Background Kanji: 結 (Ketsu - Connection / Bonds) */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0 pl-2 sm:pl-8" aria-hidden="true">
        <span className="kanji-bg text-[16rem] sm:text-[24rem] block">結</span>
      </div>

      <div className="relative z-10">
        <LiquidReveal>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F4F5] mb-4">
            Contato
          </h2>
          <p className="text-sm text-zinc-400 mb-12">
            Entre em contato por qualquer um dos canais abaixo.
          </p>
        </LiquidReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* GitHub */}
          <LiquidReveal className="h-full">
            <a
              href="https://github.com/IagoMig"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-xl border border-zinc-800/80 bg-zinc-900/40 hover:border-zinc-700 transition-colors flex flex-col justify-between h-full group"
            >
              <div className="flex items-center justify-between text-zinc-400 mb-4">
                <span className="text-xs font-mono uppercase tracking-wider">GitHub</span>
                <span className="text-xs text-zinc-400 group-hover:text-zinc-300 transition-colors">↗</span>
              </div>
              <span className="text-base font-medium text-[#F4F4F5] group-hover:text-white transition-colors">
                IagoMig
              </span>
            </a>
          </LiquidReveal>

          {/* LinkedIn */}
          <LiquidReveal className="h-full">
            <a
              href="https://www.linkedin.com/in/iago-oliveira-53b8013ab/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-xl border border-zinc-800/80 bg-zinc-900/40 hover:border-zinc-700 transition-colors flex flex-col justify-between h-full group"
            >
              <div className="flex items-center justify-between text-zinc-400 mb-4">
                <span className="text-xs font-mono uppercase tracking-wider">LinkedIn</span>
                <span className="text-xs text-zinc-400 group-hover:text-zinc-300 transition-colors">↗</span>
              </div>
              <span className="text-base font-medium text-[#F4F4F5] group-hover:text-white transition-colors truncate">
                Iago Oliveira
              </span>
            </a>
          </LiquidReveal>

          {/* WhatsApp */}
          <LiquidReveal className="h-full">
            <div className="p-5 rounded-xl border border-zinc-800/80 bg-zinc-900/40 hover:border-zinc-700 transition-colors flex flex-col justify-between h-full group">
              <div className="flex items-center justify-between text-zinc-400 mb-4">
                <span className="text-xs font-mono uppercase tracking-wider">WhatsApp</span>
                <button
                  onClick={() => copyToClipboard(phone, 'phone')}
                  className="text-xs text-zinc-400 hover:text-zinc-200 cursor-pointer font-mono transition-colors"
                  title="Copiar número"
                >
                  {copied === 'phone' ? 'Copiado' : 'Copiar'}
                </button>
              </div>
              <a
                href={`https://wa.me/55${phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-medium text-[#F4F4F5] hover:text-white transition-colors inline-flex items-center justify-between"
              >
                <span>{phoneFormatted}</span>
                <span className="text-xs text-zinc-400 group-hover:text-zinc-300">↗</span>
              </a>
            </div>
          </LiquidReveal>

          {/* E-mail */}
          <LiquidReveal className="h-full">
            <div className="p-5 rounded-xl border border-zinc-800/80 bg-zinc-900/40 hover:border-zinc-700 transition-colors flex flex-col justify-between h-full group">
              <div className="flex items-center justify-between text-zinc-400 mb-4">
                <span className="text-xs font-mono uppercase tracking-wider">E-mail</span>
                <button
                  onClick={() => copyToClipboard(email, 'email')}
                  className="text-xs text-zinc-400 hover:text-zinc-200 cursor-pointer font-mono transition-colors"
                  title="Copiar e-mail"
                >
                  {copied === 'email' ? 'Copiado' : 'Copiar'}
                </button>
              </div>
              <a
                href={`mailto:${email}`}
                className="text-sm font-medium text-[#F4F4F5] hover:text-white transition-colors break-all inline-flex items-center justify-between gap-1"
              >
                <span className="truncate">{email}</span>
                <span className="text-xs text-zinc-400 group-hover:text-zinc-300 shrink-0">↗</span>
              </a>
            </div>
          </LiquidReveal>
        </div>
      </div>
    </section>
  );
};
