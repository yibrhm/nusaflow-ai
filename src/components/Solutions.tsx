import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  DatabaseZap,
  FileCheck2,
  Headset,
  Sparkles,
  Check,
} from 'lucide-react';

interface SolutionUseCase {
  id: 'cs' | 'admin' | 'data';
  title: string;
  shortDesc: string;
  icon: typeof Headset;
  pipeline: {
    inputTitle: string;
    inputDesc: string;
    processTitle: string;
    processDesc: string;
    actionTitle: string;
    actionDesc: string;
    outputTitle: string;
    outputDesc: string;
  };
  benefits: string[];
}

const USE_CASES: SolutionUseCase[] = [
  {
    id: 'cs',
    title: 'Customer Service',
    shortDesc:
      'AI membantu mengelompokkan pertanyaan pelanggan dan menyiapkan saran jawaban yang cepat serta konsisten.',
    icon: Headset,
    pipeline: {
      inputTitle: 'Pesan Pelanggan Masuk',
      inputDesc: 'Pertanyaan stok, harga, jam operasional, atau status pesanan dari chat.',
      processTitle: 'Klasifikasi Topik AI',
      processDesc: 'Mengenali kategori pertanyaan dan tingkat urgensi permintaan.',
      actionTitle: 'Penyusunan Saran Balasan',
      actionDesc: 'Menyiapkan draf respons sesuai katalog produk dan SOP layanan.',
      outputTitle: 'Respon Lebih Cepat & Rapi',
      outputDesc: 'Tim CS cukup meninjau atau langsung mengirimkan jawaban yang tepat.',
    },
    benefits: [
      'Mengurangi waktu tunggu pelanggan pada jam sibuk',
      'Menjaga gaya bahasa layanan tetap ramah dan konsisten',
      'Memisahkan pertanyaan umum dengan keluhan prioritas',
    ],
  },
  {
    id: 'admin',
    title: 'Administrasi Bisnis',
    shortDesc:
      'Mengotomatiskan tugas administratif berulang sekaligus merapikan informasi dan dokumen operasional bisnis.',
    icon: FileCheck2,
    pipeline: {
      inputTitle: 'Formulir & Bukti Transaksi',
      inputDesc: 'Data pemesanan, catatan pengeluaran, dan permintaan penawaran.',
      processTitle: 'Ekstraksi Data Otomatis',
      processDesc: 'Membaca informasi penting seperti nama, tanggal, dan rincian item.',
      actionTitle: 'Pembaruan Catatan Kerja',
      actionDesc: 'Menyimpan data ke lembar kerja atau sistem administrasi internal.',
      outputTitle: 'Dokumen & Arsip Tersusun',
      outputDesc: 'Tim tidak perlu menyalin ulang data yang sama ke banyak tempat.',
    },
    benefits: [
      'Meminimalkan salah ketik pada pencatatan pesanan harian',
      'Mempercepat pembuatan rekap administrasi mingguan',
      'Menjaga format dokumen tetap seragam antar staf',
    ],
  },
  {
    id: 'data',
    title: 'Pengelolaan Data',
    shortDesc:
      'Membantu merangkum, mengorganisasi, dan mengolah informasi bisnis agar lebih mudah dipahami dan ditindaklanjuti.',
    icon: DatabaseZap,
    pipeline: {
      inputTitle: 'Catatan & Umpan Balik',
      inputDesc: 'Data penjualan harian, ulasan pelanggan, dan catatan operasional.',
      processTitle: 'Pengelompokan & Ringkasan',
      processDesc: 'AI mengelompokkan pola permintaan dan poin penting dari data mentah.',
      actionTitle: 'Penyusunan Poin Inti',
      actionDesc: 'Mengubah daftar catatan panjang menjadi ringkasan terstruktur.',
      outputTitle: 'Wawasan Operasional Jelas',
      outputDesc: 'Pengelola usaha lebih mudah menentukan langkah perbaikan berikutnya.',
    },
    benefits: [
      'Mengubah tumpukan catatan mentah menjadi ringkasan siap baca',
      'Membantu memantau topik keluhan atau permintaan yang sering muncul',
      'Mendukung pengambilan keputusan berbasis catatan aktual',
    ],
  },
];

export function Solutions() {
  const [selectedId, setSelectedId] = useState<SolutionUseCase['id']>('cs');
  const activeCase =
    USE_CASES.find((item) => item.id === selectedId) ?? USE_CASES[0];

  const stages = [
    {
      step: '01',
      label: 'Input',
      title: activeCase.pipeline.inputTitle,
      desc: activeCase.pipeline.inputDesc,
    },
    {
      step: '02',
      label: 'Proses AI',
      title: activeCase.pipeline.processTitle,
      desc: activeCase.pipeline.processDesc,
    },
    {
      step: '03',
      label: 'Otomatisasi',
      title: activeCase.pipeline.actionTitle,
      desc: activeCase.pipeline.actionDesc,
    },
    {
      step: '04',
      label: 'Hasil',
      title: activeCase.pipeline.outputTitle,
      desc: activeCase.pipeline.outputDesc,
    },
  ];

  return (
    <section
      id="solusi"
      aria-labelledby="solutions-heading"
      className="border-y border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
            Penerapan Praktis
          </p>
          <h2
            id="solutions-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#153B70] sm:text-3xl"
          >
            Solusi untuk Tantangan Operasional Bisnis
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            Pilih skenario operasional di bawah ini untuk melihat bagaimana alur kerja AI
            membantu meringankan pekerjaan tim sehari-hari.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div
            className="flex flex-col gap-3.5 lg:col-span-5"
            role="tablist"
            aria-label="Pilih skenario solusi bisnis"
          >
            {USE_CASES.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === activeCase.id;
              return (
                <button
                  key={item.id}
                  id={`solutions-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="solutions-workflow-panel"
                  onClick={() => setSelectedId(item.id)}
                  className={`flex items-start gap-4 rounded-xl border p-5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isSelected
                      ? 'border-[#2563EB] bg-white shadow-sm'
                      : 'border-slate-200 bg-white/75 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      isSelected
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-[#EAF2FF] text-[#153B70]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-[#153B70]">
                        {item.title}
                      </h3>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isSelected
                            ? 'translate-x-0.5 text-[#2563EB]'
                            : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                      {item.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            id="solutions-workflow-panel"
            role="tabpanel"
            aria-labelledby={`solutions-tab-${activeCase.id}`}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <span className="text-xs font-semibold text-[#2563EB]">
                    Diagram Alur Kerja
                  </span>
                  <h3 className="mt-0.5 text-lg font-bold text-[#153B70]">
                    Skenario: {activeCase.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Otomatisasi Terintegrasi
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {stages.map((stage, index) => (
                  <div
                    key={stage.step}
                    className="relative flex flex-col justify-between rounded-xl border border-slate-200/90 bg-[#F8FAFC] p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-semibold tabular-nums text-[#2563EB]">
                          {stage.step} · {stage.label}
                        </span>
                        {index < stages.length - 1 && (
                          <ArrowDown
                            className="h-3.5 w-3.5 text-slate-400 sm:hidden"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="mt-2 text-sm font-bold text-[#153B70]">
                        {stage.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                        {stage.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-[#EAF2FF]/60 p-4 sm:p-5">
              <p className="text-xs font-semibold tracking-wide text-[#153B70] uppercase">
                Dampak pada alur kerja tim
              </p>
              <ul className="mt-3 space-y-2">
                {activeCase.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm text-[#334155]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
