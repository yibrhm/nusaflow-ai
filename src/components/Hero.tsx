import { useState } from 'react';
import {
  ArrowRight,
  BotMessageSquare,
  Database,
  FileSpreadsheet,
  GitBranch,
  Inbox,
  CheckCircle2,
} from 'lucide-react';

interface HeroProps {
  onExploreServices: () => void;
  onConsultNow: () => void;
}

interface WorkflowNode {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  detail: string;
  outputLabel: string;
  icon: typeof Inbox;
}

const WORKFLOW_NODES: WorkflowNode[] = [
  {
    id: 'input',
    step: '01',
    title: 'Permintaan Masuk',
    subtitle: 'Pesan WhatsApp, email, & formulir pesanan',
    detail: 'Pesan pelanggan dan dokumen operasional masuk dari berbagai kanal bisnis ke dalam satu alur terpusat.',
    outputLabel: 'Terhimpun otomatis',
    icon: Inbox,
  },
  {
    id: 'classify',
    step: '02',
    title: 'Analisis & Klasifikasi AI',
    subtitle: 'Identifikasi topik, prioritas, & data inti',
    detail: 'Model AI mengenali maksud pertanyaan, mengekstrak rincian penting, dan menentukan rute penanganan.',
    outputLabel: 'Kategori terpetakan',
    icon: BotMessageSquare,
  },
  {
    id: 'automate',
    step: '03',
    title: 'Otomatisasi Alur Kerja',
    subtitle: 'Saran balasan, pembaruan stok, & pencatatan',
    detail: 'Sistem menyiapkan draf respons pelanggan sekaligus mencatat data transaksi ke sistem administrasi.',
    outputLabel: 'Proses berjalan rapi',
    icon: GitBranch,
  },
  {
    id: 'report',
    step: '04',
    title: 'Ringkasan Terstruktur',
    subtitle: 'Laporan operasional siap ditinjau tim',
    detail: 'Pemilik usaha menerima ringkasan harian yang terorganisasi tanpa perlu menyalin data secara manual.',
    outputLabel: 'Siap ditindaklanjuti',
    icon: FileSpreadsheet,
  },
];

export function Hero({ onExploreServices, onConsultNow }: HeroProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('classify');
  const activeNode =
    WORKFLOW_NODES.find((node) => node.id === selectedNodeId) ?? WORKFLOW_NODES[1];

  return (
    <section
      id="beranda"
      className="relative overflow-hidden border-b border-slate-200/80 bg-white py-14 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#EAF2FF] blur-3xl opacity-80"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
              SOLUSI AI & OTOMATISASI BISNIS
            </p>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#153B70] sm:text-4xl lg:text-[46px] lg:leading-[1.15]">
              Transformasi Bisnis Anda dengan Teknologi AI.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
              Kami membantu bisnis bekerja lebih cerdas, efisien, dan produktif melalui
              solusi AI serta otomatisasi proses kerja.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onConsultNow}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#153B70] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] cursor-pointer"
              >
                <span>Konsultasi Sekarang</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#153B70] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#2563EB] hover:bg-[#EAF2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] cursor-pointer"
              >
                Jelajahi Layanan
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200/80 pt-6 text-xs font-medium text-slate-500">
              <span>Smarter Business. Better Workflow.</span>
              <span aria-hidden="true">·</span>
              <span>Dirancang untuk UMKM & Bisnis Berkembang</span>
            </div>
          </div>

          <div className="flex items-stretch lg:col-span-6">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-semibold text-[#2563EB]">
                    Arsitektur Alur Otomatisasi
                  </p>
                  <h2 className="mt-0.5 text-base font-bold text-[#153B70]">
                    Simulasi Proses Kerja Terhubung
                  </h2>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#153B70]">
                  <Database className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>

              <div
                className="my-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                role="tablist"
                aria-label="Tahapan Alur Otomatisasi NusaFlow AI"
              >
                {WORKFLOW_NODES.map((node) => {
                  const Icon = node.icon;
                  const isSelected = node.id === activeNode.id;
                  return (
                    <button
                      key={node.id}
                      id={`hero-tab-${node.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="hero-workflow-panel"
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`group flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                        isSelected
                          ? 'border-[#2563EB] bg-white shadow-xs'
                          : 'border-slate-200/90 bg-white/70 hover:border-slate-300 hover:bg-white'
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isSelected
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-[#EAF2FF] text-[#153B70] group-hover:bg-[#DBEAFE]'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold tabular-nums text-[#2563EB]">
                            {node.step}
                          </span>
                          <span className="text-[11px] font-medium text-slate-400">
                            {isSelected ? 'Dipilih' : 'Tinjau'}
                          </span>
                        </div>
                        <p className="mt-0.5 text-sm font-semibold text-[#153B70]">
                          {node.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-snug text-slate-500">
                          {node.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div
                id="hero-workflow-panel"
                role="tabpanel"
                aria-labelledby={`hero-tab-${activeNode.id}`}
                className="rounded-xl border border-[#2563EB]/20 bg-white p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#153B70]">
                    Tahap {activeNode.step} · {activeNode.title}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {activeNode.outputLabel}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                  {activeNode.detail}
                </p>

                <div
                  className="mt-3 flex items-center gap-1.5"
                  aria-hidden="true"
                >
                  {WORKFLOW_NODES.map((step) => (
                    <span
                      key={step.id}
                      className={`h-1.5 flex-1 rounded-full transition-colors duration-200 ${
                        step.id === activeNode.id ? 'bg-[#2563EB]' : 'bg-[#EAF2FF]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
