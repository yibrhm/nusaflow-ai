import { ArrowRight } from 'lucide-react';

interface CallToActionProps {
  onDiscussClick: () => void;
}

export function CallToAction({ onDiscussClick }: CallToActionProps) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-[#153B70] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#93C5FD] uppercase">
              Langkah Berikutnya
            </p>
            <h2
              id="cta-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Siap Mengembangkan Bisnis dengan AI?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              Temukan peluang otomatisasi yang dapat membantu bisnis Anda bekerja lebih
              efisien.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onDiscussClick}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#153B70] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EAF2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
            >
              <span>Diskusikan Kebutuhan Anda</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
