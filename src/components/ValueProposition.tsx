import { Clock3, Layers, TrendingUp } from 'lucide-react';

interface BenefitItem {
  title: string;
  description: string;
  icon: typeof Clock3;
}

const BENEFITS: BenefitItem[] = [
  {
    title: 'Efisiensi Operasional',
    description:
      'Membantu bisnis mengurangi pekerjaan manual yang berulang sehingga tim dapat berfokus pada aktivitas yang lebih strategis.',
    icon: Clock3,
  },
  {
    title: 'Produktivitas Lebih Baik',
    description:
      'Membantu tim bekerja lebih efisien, responsif, dan konsisten dalam menangani layanan pelanggan maupun tugas harian.',
    icon: TrendingUp,
  },
  {
    title: 'Proses Kerja Terstruktur',
    description:
      'Menata dan menghubungkan alur kerja bisnis secara sistematis melalui otomatisasi yang mudah dipantau.',
    icon: Layers,
  },
];

export function ValueProposition() {
  return (
    <section
      aria-labelledby="value-proposition-heading"
      className="border-b border-slate-200/80 bg-[#F8FAFC] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="value-proposition-heading"
            className="text-xl font-bold tracking-tight text-[#153B70] sm:text-2xl"
          >
            Manfaat Nyata Otomatisasi untuk Operasional Bisnis
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#334155] sm:text-base">
            Fondasi kerja yang lebih rapi membantu bisnis bertumbuh tanpa menambah beban administratif.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-200 hover:border-[#2563EB]/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#2563EB]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#153B70]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
