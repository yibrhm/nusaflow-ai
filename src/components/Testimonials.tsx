import { useState } from 'react';
import { Quote, Star } from 'lucide-react';

type SectorFilter = 'Semua' | 'Kuliner & F&B' | 'Ritel & Fashion' | 'Jasa & Distribusi';

interface PartnerTestimonial {
  id: string;
  name: string;
  initials: string;
  role: string;
  businessName: string;
  city: string;
  sector: Exclude<SectorFilter, 'Semua'>;
  solutionUsed: string;
  rating: number;
  quote: string;
}

const TESTIMONIALS: PartnerTestimonial[] = [
  {
    id: 'kopi-aksara',
    name: 'Rendra Pratama',
    initials: 'RP',
    role: 'Pemilik Usaha',
    businessName: 'Kedai Kopi Aksara',
    city: 'Bandung',
    sector: 'Kuliner & F&B',
    solutionUsed: 'AI Chatbot Solutions',
    rating: 5,
    quote:
      'Sebelumnya admin kami kewalahan membalas pertanyaan menu, jam buka, dan pemesanan paket kopi satu per satu di jam ramai. Setelah memakai asisten chatbot, pertanyaan umum langsung terjawab rapi sehingga tim bisa fokus menyiapkan pesanan.',
  },
  {
    id: 'dapur-lembayung',
    name: 'Maya Kusumawati',
    initials: 'MK',
    role: 'Koordinator Pesanan',
    businessName: 'Katering Dapur Lembayung',
    city: 'Jakarta',
    sector: 'Kuliner & F&B',
    solutionUsed: 'Workflow Automation',
    rating: 5,
    quote:
      'Setiap pesanan katering harian sebelumnya harus dicatat ulang dari pesan chat ke daftar belanja bahan. Kini rincian menu, jumlah porsi, dan jadwal pengantaran langsung tersusun otomatis tanpa ada catatan yang terlewat.',
  },
  {
    id: 'batik-aruna',
    name: 'Siti Rahmawati',
    initials: 'SR',
    role: 'Manajer Operasional',
    businessName: 'Rumah Batik Aruna',
    city: 'Yogyakarta',
    sector: 'Ritel & Fashion',
    solutionUsed: 'Workflow Automation',
    rating: 5,
    quote:
      'Rekap pesanan dari formulir reseller dulu sering terlambat karena harus disalin manual ke catatan stok. Dengan alur kerja otomatis, setiap pesanan masuk langsung tersusun rapi dan mudah dicek oleh bagian gudang.',
  },
  {
    id: 'tenun-kencana',
    name: 'Dimas Anggara',
    initials: 'DA',
    role: 'Pendiri Usaha',
    businessName: 'Studio Busana Kencana',
    city: 'Solo',
    sector: 'Ritel & Fashion',
    solutionUsed: 'AI Chatbot Solutions',
    rating: 5,
    quote:
      'Pelanggan sering menanyakan panduan ukuran dan ketersediaan warna di luar jam operasional toko. Asisten AI membantu menjawab pertanyaan dasar tersebut secara konsisten dan meneruskan permintaan khusus ke admin kami.',
  },
  {
    id: 'ekspedisi-nusantara',
    name: 'Budi Santoso',
    initials: 'BS',
    role: 'Koordinator Layanan',
    businessName: 'Logistik Cepat Nusantara',
    city: 'Surabaya',
    sector: 'Jasa & Distribusi',
    solutionUsed: 'AI Business Tools',
    rating: 5,
    quote:
      'Setiap minggu kami menerima ratusan catatan pengiriman dan masukan pelanggan yang sulit dirangkum cepat. Perangkat AI membantu merangkum topik kendala utama sehingga evaluasi layanan bisa dilakukan lebih terarah.',
  },
  {
    id: 'klinik-harmoni',
    name: 'dr. Nadia Kusuma',
    initials: 'NK',
    role: 'Pengelola Klinik',
    businessName: 'Klinik Pratama Harmoni',
    city: 'Semarang',
    sector: 'Jasa & Distribusi',
    solutionUsed: 'AI Chatbot & Administrasi',
    rating: 5,
    quote:
      'Pasien sering menanyakan jadwal praktik dan syarat pendaftaran di luar jam kerja. Dengan alur balasan terstruktur dan pencatatan jadwal otomatis, tim resepsionis kami bekerja jauh lebih tenang di pagi hari.',
  },
];

const SECTORS: SectorFilter[] = [
  'Semua',
  'Kuliner & F&B',
  'Ritel & Fashion',
  'Jasa & Distribusi',
];

export function Testimonials() {
  const [selectedSector, setSelectedSector] = useState<SectorFilter>('Semua');

  const filteredTestimonials =
    selectedSector === 'Semua'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((item) => item.sector === selectedSector);

  return (
    <section
      id="testimoni"
      aria-labelledby="testimonials-heading"
      className="border-t border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
              Ulasan UMKM Partner
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#153B70] sm:text-3xl"
            >
              Cerita Penerapan dari Berbagai Mitra UMKM
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#334155]">
              Gambaran bagaimana otomatisasi alur kerja dan asisten AI membantu operasional
              sehari-hari di beragam jenis usaha.
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Catatan: Profil usaha dan ulasan mitra berikut adalah simulasi tiruan untuk
              keperluan demonstrasi portofolio.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter testimoni berdasarkan sektor usaha"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 self-start"
          >
            {SECTORS.map((sector) => {
              const isActive = selectedSector === sector;
              return (
                <button
                  key={sector}
                  type="button"
                  onClick={() => setSelectedSector(sector)}
                  aria-pressed={isActive}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? 'bg-[#153B70] text-white'
                      : 'text-[#334155] hover:bg-[#EAF2FF] hover:text-[#153B70]'
                  }`}
                >
                  {sector}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredTestimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 transition-colors duration-200 hover:border-[#2563EB]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#2563EB]">
                    <Quote className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#153B70]"
                    aria-label={`Penilaian ${item.rating} dari 5`}
                  >
                    <div className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="font-mono tabular-nums text-slate-600">
                      {item.rating}.0 / 5.0
                    </span>
                  </div>
                </div>

                <blockquote className="mt-5 text-sm leading-relaxed text-[#334155] sm:text-base">
                  “{item.quote}”
                </blockquote>
              </div>

              <footer className="mt-6 flex items-center gap-3.5 border-t border-slate-100 pt-5">
                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#153B70] text-sm font-bold text-white"
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-snug text-[#153B70]">
                    {item.name}
                  </p>
                  <p className="text-xs leading-snug text-slate-600">
                    {item.role} · {item.businessName} · {item.city}
                  </p>
                  <p className="mt-0.5 text-xs font-medium leading-snug text-[#2563EB]">
                    {item.sector} · {item.solutionUsed}
                  </p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
