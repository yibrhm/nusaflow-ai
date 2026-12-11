import { Compass, Eye, Target } from 'lucide-react';

interface PillarItem {
  label: string;
  title: string;
  description: string;
  icon: typeof Eye;
}

const PILLARS: PillarItem[] = [
  {
    label: 'Visi Kami',
    title: 'Arah Jangka Panjang',
    description:
      'Menjadi mitra teknologi yang membantu bisnis memanfaatkan AI secara lebih efektif.',
    icon: Eye,
  },
  {
    label: 'Misi Kami',
    title: 'Fokus Implementasi',
    description:
      'Menghadirkan solusi teknologi yang praktis, efisien, dan relevan dengan kebutuhan bisnis.',
    icon: Target,
  },
  {
    label: 'Pendekatan Kami',
    title: 'Cara Kerja Kolaboratif',
    description:
      'Memahami kebutuhan, merancang solusi, dan mengembangkan otomatisasi yang tepat guna.',
    icon: Compass,
  },
];

export function About() {
  return (
    <section
      id="tentang-kami"
      aria-labelledby="about-heading"
      className="border-t border-slate-200/80 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
              Tentang Kami
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#153B70] sm:text-3xl"
            >
              Mengenal NusaFlow AI
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#334155]">
              NusaFlow AI hadir dengan semangat membantu bisnis memanfaatkan teknologi
              secara lebih efektif. Kami berfokus pada solusi AI dan otomatisasi yang
              praktis, relevan, dan dapat disesuaikan dengan kebutuhan operasional.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              Tagline kami, <span className="font-semibold text-[#153B70]">Smarter Business. Better Workflow.</span>,
              mencerminkan komitmen untuk menghadirkan teknologi yang mudah dipahami serta
              langsung membantu aktivitas bisnis sehari-hari.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.label}
                  className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6 lg:flex-row lg:items-start lg:gap-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#2563EB]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#2563EB]">
                      <span>{pillar.label}</span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-slate-500 font-medium">{pillar.title}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#334155] sm:text-base">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
