import { ArrowUpRight, BrainCircuit, MessageCircle, Workflow } from 'lucide-react';

export type ServiceOption =
  | 'AI Chatbot'
  | 'Workflow Automation'
  | 'AI Business Tools'
  | 'Konsultasi AI'
  | 'Lainnya';

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  highlights: string[];
  formOption: ServiceOption;
  icon: typeof MessageCircle;
}

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'AI Chatbot Solutions',
    description:
      'Asisten AI untuk membantu menjawab pertanyaan pelanggan dan mendukung layanan customer service.',
    highlights: [
      'Menjawab pertanyaan umum secara cepat dan konsisten',
      'Membantu menyaring kebutuhan pelanggan sebelum diteruskan ke tim',
    ],
    formOption: 'AI Chatbot',
    icon: MessageCircle,
  },
  {
    number: '02',
    title: 'Workflow Automation',
    description:
      'Otomatisasi tugas administratif, pengelolaan data, dan proses bisnis yang berulang.',
    highlights: [
      'Menghubungkan formulir, pencatatan pesanan, dan laporan harian',
      'Mengurangi kesalahan input data akibat proses manual berulang',
    ],
    formOption: 'Workflow Automation',
    icon: Workflow,
  },
  {
    number: '03',
    title: 'AI Business Tools',
    description:
      'Pemanfaatan teknologi AI untuk membantu pengolahan informasi dan meningkatkan produktivitas kerja.',
    highlights: [
      'Merangkum dokumen, catatan rapat, dan umpan balik pelanggan',
      'Membantu tim menyusun draf komunikasi dan materi operasional',
    ],
    formOption: 'AI Business Tools',
    icon: BrainCircuit,
  },
];

interface ServicesProps {
  onSelectService: (service: ServiceOption) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="layanan"
      aria-labelledby="services-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
            Layanan Kami
          </p>
          <h2
            id="services-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#153B70] sm:text-3xl"
          >
            Solusi Teknologi untuk Pertumbuhan Bisnis
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            Setiap layanan dirancang agar mudah diterapkan pada operasional harian UMKM
            maupun perusahaan yang sedang berkembang.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/45 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#2563EB] transition-colors duration-200 group-hover:bg-[#2563EB] group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-slate-400">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#153B70]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-200/80 pt-5 text-sm text-slate-600">
                    {service.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.formOption)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#153B70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] cursor-pointer"
                  >
                    <span>Konsultasi {service.formOption}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
