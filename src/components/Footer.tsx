import { BrandLogo } from './BrandLogo';
import type { ServiceOption } from './Services';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectService: (service: ServiceOption) => void;
}

const QUICK_LINKS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'layanan', label: 'Layanan' },
  { id: 'solusi', label: 'Solusi' },
  { id: 'testimoni', label: 'Ulasan UMKM' },
  { id: 'tentang-kami', label: 'Tentang Kami' },
  { id: 'kontak', label: 'Kontak' },
];

const SERVICE_LINKS: { label: string; option: ServiceOption }[] = [
  { label: 'AI Chatbot Solutions', option: 'AI Chatbot' },
  { label: 'Workflow Automation', option: 'Workflow Automation' },
  { label: 'AI Business Tools', option: 'AI Business Tools' },
];

export function Footer({ onNavigate, onSelectService }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-[#153B70] text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a
              href="#beranda"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('beranda');
              }}
              className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              aria-label="Kembali ke beranda NusaFlow AI"
            >
              <BrandLogo variant="light" />
            </a>
            <p className="mt-3 text-xs font-semibold tracking-wide text-[#93C5FD]">
              Smarter Business. Better Workflow.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
              NusaFlow AI menghadirkan solusi kecerdasan buatan dan otomatisasi proses
              kerja yang praktis untuk mendukung pertumbuhan UMKM dan bisnis di Indonesia.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white">Navigasi</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white">Layanan</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_LINKS.map((service) => (
                <li key={service.label}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.option)}
                    className="text-left text-slate-300 transition-colors hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-sm"
                  >
                    {service.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white">Informasi Kontak (Placeholder)</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>Email: halo@nusaflow-demo.id</li>
              <li>Lokasi: Indonesia (Situs Demo Portofolio)</li>
              <li>Jam Operasional: Senin – Jumat, 09.00 – 17.00 WIB</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>
            © {currentYear} NusaFlow AI. Seluruh hak cipta dilindungi.
          </p>
          <p className="text-slate-400">
            Proyek portofolio fiktif · Konten ditampilkan untuk keperluan demonstrasi.
          </p>
        </div>
      </div>
    </footer>
  );
}
