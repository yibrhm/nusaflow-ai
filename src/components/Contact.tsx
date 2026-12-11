import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Mail,
  Send,
  Building2,
} from 'lucide-react';
import type { ServiceOption } from './Services';

interface ContactProps {
  preselectedService: ServiceOption;
  selectionTick: number;
}

interface FormValues {
  fullName: string;
  email: string;
  companyName: string;
  businessNeed: ServiceOption;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  companyName?: string;
  businessNeed?: string;
  message?: string;
}

const BUSINESS_NEEDS: ServiceOption[] = [
  'AI Chatbot',
  'Workflow Automation',
  'AI Business Tools',
  'Konsultasi AI',
  'Lainnya',
];

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const FIELD_INPUT_IDS: Record<keyof FormErrors, string> = {
  fullName: 'contact-fullName',
  email: 'contact-email',
  companyName: 'contact-companyName',
  businessNeed: 'contact-businessNeed',
  message: 'contact-message',
};

export function Contact({ preselectedService, selectionTick }: ContactProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    companyName: '',
    businessNeed: preselectedService,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const submitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setValues((prev) => ({ ...prev, businessNeed: preselectedService }));
    if (selectionTick > 0) {
      setSubmittedData(null);
    }
  }, [preselectedService, selectionTick]);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const validate = (formValues: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formValues.fullName.trim()) {
      nextErrors.fullName = 'Nama lengkap wajib diisi.';
    } else if (formValues.fullName.trim().length < 2) {
      nextErrors.fullName = 'Nama lengkap minimal terdiri dari 2 karakter.';
    }

    const trimmedEmail = formValues.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Alamat email wajib diisi.';
    } else if (trimmedEmail.includes('..') || !EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Format email belum valid (contoh: nama@bisnisanda.id).';
    }

    if (!formValues.companyName.trim()) {
      nextErrors.companyName = 'Nama bisnis atau perusahaan wajib diisi.';
    } else if (formValues.companyName.trim().length < 2) {
      nextErrors.companyName = 'Nama bisnis/perusahaan minimal terdiri dari 2 karakter.';
    }

    if (!formValues.businessNeed) {
      nextErrors.businessNeed = 'Silakan pilih kebutuhan bisnis Anda.';
    }

    if (!formValues.message.trim()) {
      nextErrors.message = 'Pesan atau penjelasan singkat kebutuhan wajib diisi.';
    } else if (formValues.message.trim().length < 10) {
      nextErrors.message = 'Mohon tuliskan detail kebutuhan minimal 10 karakter.';
    }

    return nextErrors;
  };

  const handleFieldChange = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    const updated = { ...values, [field]: value };
    setValues(updated);
    if (submitAttempted || touched[field]) {
      setErrors(validate(updated));
    }
  };

  const handleFieldBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitAttempted(true);

    const validationErrors = validate(values);
    setErrors(validationErrors);

    const errorKeys = Object.keys(validationErrors) as (keyof FormErrors)[];
    if (errorKeys.length > 0) {
      const firstErrorField = document.getElementById(
        FIELD_INPUT_IDS[errorKeys[0]]
      );
      firstErrorField?.focus();
      return;
    }

    setIsSubmitting(true);
    submitTimerRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({
        ...values,
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        companyName: values.companyName.trim(),
        message: values.message.trim(),
      });
    }, 300);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setSubmitAttempted(false);
    setTouched({});
    setErrors({});
    setValues({
      fullName: '',
      email: '',
      companyName: '',
      businessNeed: preselectedService,
      message: '',
    });
  };

  const visibleError = (field: keyof FormErrors) =>
    submitAttempted || touched[field] ? errors[field] : undefined;

  const hasVisibleErrors =
    submitAttempted && Object.keys(errors).length > 0;

  return (
    <section
      id="kontak"
      aria-labelledby="contact-heading"
      className="bg-[#F8FAFC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
              Hubungi Kami
            </p>
            <h2
              id="contact-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#153B70] sm:text-3xl"
            >
              Mulai Percakapan dengan Kami
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#334155]">
              Ceritakan proses kerja yang ingin Anda sederhanakan. Kami membantu memetakan
              solusi AI dan otomatisasi yang paling relevan untuk skala usaha Anda.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#2563EB]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Email Korespondensi (Contoh Demo)
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#153B70]">
                    halo@nusaflow-demo.id
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#2563EB]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Cakupan Layanan
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#153B70]">
                    UMKM & Perusahaan Berkembang di Indonesia
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-[#2563EB]/25 bg-[#EAF2FF]/65 p-4 text-xs leading-relaxed text-[#153B70]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                <p>
                  <span className="font-semibold">Pemberitahuan Demo Portofolio:</span>{' '}
                  NusaFlow AI adalah perusahaan fiktif untuk proyek portofolio. Pengiriman
                  formulir disimulasikan secara lokal di browser dan tidak dikirimkan atau
                  disimpan ke server mana pun.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
              {submittedData ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-5"
                >
                  <div className="flex items-start gap-3.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-bold text-emerald-950">
                        Simulasi Pengiriman Berhasil
                      </h3>
                      <p className="mt-1 text-sm text-emerald-800">
                        Terima kasih, <span className="font-semibold">{submittedData.fullName}</span>.
                        Formulir konsultasi Anda telah divalidasi secara lokal. Karena ini
                        adalah halaman demo portofolio, data tidak dikirimkan ke perusahaan nyata.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-sm">
                    <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                      Ringkasan Data Simulasi
                    </p>
                    <dl className="mt-3 space-y-2.5">
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-slate-500">Nama Lengkap</dt>
                        <dd className="font-semibold text-[#153B70]">
                          {submittedData.fullName}
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-slate-500">Email</dt>
                        <dd className="font-semibold text-[#153B70]">
                          {submittedData.email}
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-slate-500">Bisnis / Perusahaan</dt>
                        <dd className="font-semibold text-[#153B70]">
                          {submittedData.companyName}
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-slate-500">Kebutuhan Bisnis</dt>
                        <dd className="font-semibold text-[#2563EB]">
                          {submittedData.businessNeed}
                        </dd>
                      </div>
                      <div className="border-t border-slate-200 pt-2.5">
                        <dt className="text-slate-500">Pesan</dt>
                        <dd className="mt-1 whitespace-pre-line break-words text-[#334155]">
                          {submittedData.message}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#153B70] transition-colors hover:border-[#2563EB] hover:bg-[#EAF2FF] cursor-pointer"
                  >
                    Kirim Simulasi Pesan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {hasVisibleErrors && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                    >
                      <AlertCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">
                          Mohon periksa kembali isian formulir Anda.
                        </p>
                        <p className="mt-0.5 text-xs text-red-700">
                          Beberapa kolom wajib belum diisi dengan benar.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className="block text-sm font-semibold text-[#153B70]"
                      >
                        Nama Lengkap <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        maxLength={100}
                        value={values.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        onBlur={() => handleFieldBlur('fullName')}
                        placeholder="Contoh: Andi Wijaya"
                        aria-invalid={Boolean(visibleError('fullName'))}
                        aria-describedby={
                          visibleError('fullName') ? 'error-fullName' : undefined
                        }
                        className={`mt-1.5 block min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#153B70] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                          visibleError('fullName')
                            ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-200'
                            : 'border-slate-300 bg-white focus:border-[#2563EB] focus:ring-[#EAF2FF]'
                        }`}
                      />
                      {visibleError('fullName') && (
                        <p
                          id="error-fullName"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{visibleError('fullName')}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#153B70]"
                      >
                        Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        maxLength={120}
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        onBlur={() => handleFieldBlur('email')}
                        placeholder="nama@perusahaan.id"
                        aria-invalid={Boolean(visibleError('email'))}
                        aria-describedby={
                          visibleError('email') ? 'error-email' : undefined
                        }
                        className={`mt-1.5 block min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#153B70] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                          visibleError('email')
                            ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-200'
                            : 'border-slate-300 bg-white focus:border-[#2563EB] focus:ring-[#EAF2FF]'
                        }`}
                      />
                      {visibleError('email') && (
                        <p
                          id="error-email"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{visibleError('email')}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-companyName"
                        className="block text-sm font-semibold text-[#153B70]"
                      >
                        Nama Bisnis/Perusahaan <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-companyName"
                        name="companyName"
                        type="text"
                        autoComplete="organization"
                        maxLength={120}
                        value={values.companyName}
                        onChange={(e) =>
                          handleFieldChange('companyName', e.target.value)
                        }
                        onBlur={() => handleFieldBlur('companyName')}
                        placeholder="Contoh: Toko Kopi Nusantara"
                        aria-invalid={Boolean(visibleError('companyName'))}
                        aria-describedby={
                          visibleError('companyName') ? 'error-companyName' : undefined
                        }
                        className={`mt-1.5 block min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#153B70] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                          visibleError('companyName')
                            ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-200'
                            : 'border-slate-300 bg-white focus:border-[#2563EB] focus:ring-[#EAF2FF]'
                        }`}
                      />
                      {visibleError('companyName') && (
                        <p
                          id="error-companyName"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{visibleError('companyName')}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-businessNeed"
                        className="block text-sm font-semibold text-[#153B70]"
                      >
                        Kebutuhan Bisnis <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="contact-businessNeed"
                        name="businessNeed"
                        value={values.businessNeed}
                        onChange={(e) =>
                          handleFieldChange(
                            'businessNeed',
                            e.target.value as ServiceOption
                          )
                        }
                        onBlur={() => handleFieldBlur('businessNeed')}
                        aria-invalid={Boolean(visibleError('businessNeed'))}
                        aria-describedby={
                          visibleError('businessNeed') ? 'error-businessNeed' : undefined
                        }
                        className={`mt-1.5 block min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#153B70] transition-colors focus:outline-none focus:ring-2 ${
                          visibleError('businessNeed')
                            ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-200'
                            : 'border-slate-300 bg-white focus:border-[#2563EB] focus:ring-[#EAF2FF]'
                        }`}
                      >
                        {BUSINESS_NEEDS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {visibleError('businessNeed') && (
                        <p
                          id="error-businessNeed"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{visibleError('businessNeed')}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-[#153B70]"
                      >
                        Pesan <span className="text-red-600">*</span>
                      </label>
                      <span className="font-mono text-[11px] tabular-nums text-slate-400">
                        {values.message.trim().length}/1000
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      maxLength={1000}
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      onBlur={() => handleFieldBlur('message')}
                      placeholder="Ceritakan tantangan operasional atau proses kerja yang ingin diotomatisasi..."
                      aria-invalid={Boolean(visibleError('message'))}
                      aria-describedby={
                        visibleError('message') ? 'error-message' : undefined
                      }
                      className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#153B70] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                        visibleError('message')
                          ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-200'
                          : 'border-slate-300 bg-white focus:border-[#2563EB] focus:ring-[#EAF2FF]'
                      }`}
                    />
                    {visibleError('message') && (
                      <p
                        id="error-message"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{visibleError('message')}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">
                      Simulasi lokal · Tidak ada data yang dikirim atau disimpan.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#153B70] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {isSubmitting ? 'Memproses...' : 'Kirim Pesan Simulasi'}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
