interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    subtitle: 'Pemetaan Masalah',
    description: 'Memahami kebutuhan dan tantangan bisnis.',
  },
  {
    step: '02',
    title: 'Design',
    subtitle: 'Perancangan Alur',
    description: 'Merancang solusi AI sesuai kebutuhan.',
  },
  {
    step: '03',
    title: 'Implement',
    subtitle: 'Integrasi Sistem',
    description: 'Membangun dan mengintegrasikan solusi.',
  },
  {
    step: '04',
    title: 'Optimize',
    subtitle: 'Evaluasi Berkelanjutan',
    description: 'Melakukan evaluasi dan penyempurnaan.',
  },
];

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
            Metodologi Kerja
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#153B70] sm:text-3xl"
          >
            Bagaimana Kami Bekerja?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            Pendekatan bertahap yang memastikan setiap teknologi benar-benar selaras dengan
            cara kerja tim Anda.
          </p>
        </div>

        <div className="relative mt-12">
          <ol className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((item, idx) => (
              <li
                key={item.step}
                className="relative flex items-start gap-4 lg:flex-col lg:gap-5"
              >
                {idx < PROCESS_STEPS.length - 1 && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute left-6 top-12 bottom-[-1.5rem] w-px bg-slate-200 lg:hidden"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-12 right-[-1.5rem] top-6 hidden h-px bg-slate-200 lg:block"
                    />
                  </>
                )}

                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#2563EB]/25 bg-[#EAF2FF] font-mono text-sm font-bold tabular-nums text-[#153B70]">
                  {item.step}
                </div>

                <div className="flex-1 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 lg:w-full">
                  <p className="text-xs font-medium text-[#2563EB]">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#153B70]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
