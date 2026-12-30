import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Briefcase,
    MapPin,
    Banknote,
    Globe,
    Calendar,
    FileText,
    CheckCircle2,
    Loader2,
    AlertCircle,
} from 'lucide-react';
import type { Application, WorkType, ContractType, SalaryPeriod } from '../../store/useAppStore';
import { useLanguage } from '../../lib/i18n';
import { PLATFORMS } from '../../lib/platforms';
import { STATUSES } from '../../lib/statuses';
import { localDay } from '../../lib/dates';

const WORK_TYPES: WorkType[] = ['Uzaktan', 'Hibrit', 'Ofis', 'Belirtilmedi'];
const CONTRACT_TYPES: ContractType[] = ['Tam Zamanlı', 'Yarı Zamanlı', 'Staj', 'Sözleşmeli', 'Freelance'];
const SALARY_PERIODS: SalaryPeriod[] = ['Aylık', 'Yıllık'];
const CURRENCIES = ['TRY', 'USD', 'EUR', 'GBP'];
const OPTION_EN: Record<string, string> = {
    Uzaktan: 'Remote', Hibrit: 'Hybrid', Ofis: 'On-site', Belirtilmedi: 'Not specified',
    'Tam Zamanlı': 'Full-time', 'Yarı Zamanlı': 'Part-time', Staj: 'Internship', Sözleşmeli: 'Contract',
    Aylık: 'Monthly', Yıllık: 'Yearly', Düşük: 'Low', Orta: 'Medium', Yüksek: 'High',
    'Şirket Sitesi': 'Company site', Referans: 'Referral', Diğer: 'Other',
};
const PRIORITIES: ('Düşük' | 'Orta' | 'Yüksek')[] = ['Düşük', 'Orta', 'Yüksek'];

const DEFAULT_APPLICATION_FORM: Omit<Application, 'id' | 'no' | 'createdAt'> = {
    companyName: '',
    position: '',
    department: '',
    jobLink: '',
    jobText: '',
    date: '',
    status: 'Süreçte',
    priority: 'Orta',
    city: 'İstanbul',
    country: 'Türkiye',
    workType: 'Hibrit',
    contractType: 'Tam Zamanlı',
    salaryMin: '',
    salaryMax: '',
    salaryCurrency: 'TRY',
    salaryPeriod: 'Aylık',
    offerAmount: '',
    platform: 'LinkedIn',
    cvVersion: 'v1',
    testLink: '',
    motivation: '',
    notes: '',
    interviewNotes: '',
    interviewDate: '',
    interviewTime: '',
    followUpDate: '',
    hrName: '',
    hrEmail: '',
    rejectionReason: '',
    tags: '',
};

interface ApplicationFormProps {
    mode: 'add' | 'edit';
    initialValues: Partial<Application>;
    onSubmit: (data: Omit<Application, 'id' | 'no' | 'createdAt'>) => Promise<void>;
    onCancel: () => void;
}

export const ApplicationForm: React.FC<ApplicationFormProps> = ({
    mode,
    initialValues,
    onSubmit,
    onCancel,
}) => {
    const { lang } = useLanguage();
    const optionLabel = (value: string) => (lang === 'en' && OPTION_EN[value]) || value;
    const [form, setForm] = useState<Omit<Application, 'id' | 'no' | 'createdAt'>>({
        ...DEFAULT_APPLICATION_FORM,
        date: localDay(),
        ...initialValues,
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [submitting, setSubmitting] = useState(false);
    const [savedToast, setSavedToast] = useState(false);

    const cardCls = 'bg-ns-surface border-transparent text-ns-ink';
    const headerBorder = 'border-ns-border';
    const muted = 'text-ns-muted';
    const inputCls = (hasErr?: boolean) =>
        `w-full rounded-xl border px-3.5 py-2.5 text-base sm:text-[13.5px] font-medium outline-none transition-all bg-ns-bg text-ns-ink placeholder:text-ns-muted focus:bg-ns-bg ${
            hasErr
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/20'
                : 'border-ns-border focus:border-ns-ink focus:ring-2 focus:ring-ns-ink'
        }`;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => {
                const next = { ...prev };
                delete next[name];
                return next;
            });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (submitting) return;

        const cleaned: Omit<Application, 'id' | 'no' | 'createdAt'> = {
            ...form,
            companyName: form.companyName.trim(),
            position: form.position.trim(),
            department: form.department.trim(),
            jobLink: form.jobLink.trim(),
            jobText: form.jobText?.trim() ?? '',
            interviewTime: form.interviewDate ? form.interviewTime ?? '' : '',
            city: form.city.trim(),
            country: form.country.trim(),
            salaryMin: form.salaryMin.trim(),
            salaryMax: form.salaryMax.trim(),
            offerAmount: form.offerAmount.trim(),
            cvVersion: form.cvVersion.trim(),
            testLink: form.testLink.trim(),
            motivation: form.motivation.trim(),
            notes: form.notes.trim(),
            interviewNotes: form.interviewNotes.trim(),
            hrName: form.hrName.trim(),
            hrEmail: form.hrEmail.trim(),
            rejectionReason: form.rejectionReason.trim(),
            tags: form.tags.trim(),
        };

        const errs: Record<string, string> = {};
        if (!cleaned.companyName) errs.companyName = lang === 'tr' ? 'Şirket adı zorunludur.' : 'Company name is required.';
        if (!cleaned.position) errs.position = lang === 'tr' ? 'Pozisyon zorunludur.' : 'Position is required.';
        if (!cleaned.date) errs.date = lang === 'tr' ? 'Tarih seçmelisiniz.' : 'Date is required.';
        if (cleaned.hrEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned.hrEmail)) {
            errs.hrEmail = lang === 'tr' ? 'Geçerli bir e-posta girin.' : 'Enter a valid email.';
        }

        if (Object.keys(errs).length > 0) {
            setErrors(errs);
            const firstKey = Object.keys(errs)[0];
            const el = document.querySelector(`[name="${firstKey}"]`) as HTMLElement | null;
            el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el?.focus();
            return;
        }

        setSubmitting(true);
        try {
            await onSubmit(cleaned);
            setSavedToast(true);
        } catch (err) {
            console.error(err);
            setErrors({
                _form:
                    lang === 'tr'
                        ? 'Kaydedilirken bir hata oluştu. Lütfen tekrar deneyin.'
                        : 'Could not save application. Please try again.',
            });
            setSubmitting(false);
        }
    };

    const renderField = (
        label: string,
        children: React.ReactNode,
        opts?: { full?: boolean; required?: boolean; error?: string }
    ) => (
        <div className={`space-y-1.5 ${opts?.full ? 'sm:col-span-2' : ''}`}>
            <label className={`block text-[12px] font-medium ${muted}`}>
                {label}
                {opts?.required && <span className="text-rose-500 ml-1">*</span>}
            </label>
            {children}
            {opts?.error && (
                <p className="text-[13px] font-medium text-rose-500 flex items-center gap-1" role="alert">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {opts.error}
                </p>
            )}
        </div>
    );

    const renderSection = (title: string, icon: React.ReactNode, children: React.ReactNode) => (
        <div className={`rounded-2xl border overflow-hidden ${cardCls}`}>
            <div className={`px-6 py-4 border-b flex items-center gap-2.5 ${headerBorder}`}>
                {icon}
                <h2 className="font-medium text-[20px]">{title}</h2>
            </div>
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">{children}</div>
        </div>
    );

    return (
        <div className="mx-auto max-w-[1040px] px-4 sm:px-6 pt-7 pb-12">
            {/* Celebration Toast */}
            <AnimatePresence>
                {savedToast && (
                    <motion.div
                        initial={{ opacity: 0, y: -16, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-2xl bg-ns-ink text-ns-bg border border-ns-ink px-5 py-3 shadow-2xl"
                    >
                        <div className="flex items-center gap-2 text-sm font-medium">
                            <CheckCircle2 className="w-4 h-4 text-ns-ink" />
                            {mode === 'add'
                                ? lang === 'tr'
                                    ? 'Başvuru kaydedildi!'
                                    : 'Application saved!'
                                : lang === 'tr'
                                  ? 'Başvuru güncellendi!'
                                  : 'Application updated!'}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header */}
            <div className="mb-7 flex items-center justify-between gap-4">
                <div>
                    <p className={`text-[15px] ${muted}`}>
                        {mode === 'add'
                            ? lang === 'tr'
                                ? 'Yeni kayıt'
                                : 'New entry'
                            : lang === 'tr'
                              ? 'Düzenleme'
                              : 'Editing'}
                    </p>
                    <h1 className="mt-1 ns-page-title">
                        {mode === 'add'
                            ? lang === 'tr'
                                ? 'Yeni Başvuru Ekle'
                                : 'Add Application'
                            : lang === 'tr'
                              ? 'Başvuruyu Düzenle'
                              : 'Edit Application'}
                    </h1>
                    <p className={`mt-1 text-[14px] ${muted}`}>
                        {lang === 'tr'
                            ? 'Şirket, süreç ve takip ayrıntılarını düzenli şekilde kaydet.'
                            : 'Capture company, stage, salary, and follow-up details cleanly.'}
                    </p>
                </div>
            </div>

            {errors._form && (
                <div className="mb-5 rounded-xl border border-rose-500/25 bg-rose-500/8 px-4 py-3 text-sm font-medium text-rose-600">
                    {errors._form}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                {/* 1. Core Info */}
                {renderSection(
                    lang === 'tr' ? 'Temel Bilgiler' : 'Core Information',
                    <Briefcase className="w-5 h-5" />,
                    <>
                        {renderField(
                            lang === 'tr' ? 'Firma Adı' : 'Company Name',
                            <input
                                name="companyName"
                                value={form.companyName}
                                onChange={handleChange}
                                placeholder="Figma, Trendyol, Linear..."
                                className={inputCls(!!errors.companyName)}
                            />,
                            { required: true, error: errors.companyName }
                        )}
                        {renderField(
                            lang === 'tr' ? 'Pozisyon' : 'Position',
                            <input
                                name="position"
                                value={form.position}
                                onChange={handleChange}
                                placeholder="Senior Frontend Developer"
                                className={inputCls(!!errors.position)}
                            />,
                            { required: true, error: errors.position }
                        )}
                        {renderField(
                            lang === 'tr' ? 'Departman' : 'Department',
                            <input
                                name="department"
                                value={form.department}
                                onChange={handleChange}
                                placeholder="Product Engineering"
                                className={inputCls()}
                            />
                        )}
                        {renderField(
                            lang === 'tr' ? 'Başvuru Tarihi' : 'Application Date',
                            <input
                                type="date"
                                name="date"
                                value={form.date}
                                onChange={handleChange}
                                className={inputCls(!!errors.date)}
                            />,
                            { required: true, error: errors.date }
                        )}
                        {renderField(
                            lang === 'tr' ? 'Durum' : 'Status',
                            <select name="status" value={form.status} onChange={handleChange} className={inputCls()}>
                                {STATUSES.map(s => (
                                    <option key={s.tr} value={s.tr}>{s[lang]}</option>
                                ))}
                            </select>
                        )}
                        {renderField(
                            lang === 'tr' ? 'Öncelik' : 'Priority',
                            <select name="priority" value={form.priority} onChange={handleChange} className={inputCls()}>
                                {PRIORITIES.map(p => (
                                    <option key={p} value={p}>{optionLabel(p)}</option>
                                ))}
                            </select>
                        )}
                        {renderField(
                            lang === 'tr' ? 'İş İlanı Linki' : 'Job Listing URL',
                            <input
                                type="url"
                                name="jobLink"
                                value={form.jobLink}
                                onChange={handleChange}
                                placeholder="https://..."
                                className={inputCls()}
                            />,
                            { full: true }
                        )}
                    </>
                )}

                {/* 2. Location & Work Style */}
                {renderSection(
                    lang === 'tr' ? 'Konum & Çalışma Biçimi' : 'Location & Work Style',
                    <MapPin className="w-5 h-5" />,
                    <>
                        {renderField(
                            lang === 'tr' ? 'Şehir' : 'City',
                            <input name="city" value={form.city} onChange={handleChange} className={inputCls()} />
                        )}
                        {renderField(
                            lang === 'tr' ? 'Ülke' : 'Country',
                            <input name="country" value={form.country} onChange={handleChange} className={inputCls()} />
                        )}
                        {renderField(
                            lang === 'tr' ? 'Çalışma Biçimi' : 'Work Type',
                            <select name="workType" value={form.workType} onChange={handleChange} className={inputCls()}>
                                {WORK_TYPES.map(w => (
                                    <option key={w} value={w}>{optionLabel(w)}</option>
                                ))}
                            </select>
                        )}
                        {renderField(
                            lang === 'tr' ? 'Sözleşme Türü' : 'Contract Type',
                            <select name="contractType" value={form.contractType} onChange={handleChange} className={inputCls()}>
                                {CONTRACT_TYPES.map(c => (
                                    <option key={c} value={c}>{optionLabel(c)}</option>
                                ))}
                            </select>
                        )}
                    </>
                )}

                {/* 3. Salary & Offer */}
                {renderSection(
                    lang === 'tr' ? 'Maaş & Teklif' : 'Compensation & Offer',
                    <Banknote className="w-5 h-5" />,
                    <>
                        {renderField(
                            lang === 'tr' ? 'Minimum Maaş' : 'Min Salary',
                            <input name="salaryMin" value={form.salaryMin} onChange={handleChange} placeholder="80000" className={inputCls()} />
                        )}
                        {renderField(
                            lang === 'tr' ? 'Maksimum Maaş' : 'Max Salary',
                            <input name="salaryMax" value={form.salaryMax} onChange={handleChange} placeholder="110000" className={inputCls()} />
                        )}
                        {renderField(
                            lang === 'tr' ? 'Para Birimi' : 'Currency',
                            <select name="salaryCurrency" value={form.salaryCurrency} onChange={handleChange} className={inputCls()}>
                                {CURRENCIES.map(c => (
                                    <option key={c} value={c}>{optionLabel(c)}</option>
                                ))}
                            </select>
                        )}
                        {renderField(
                            lang === 'tr' ? 'Periyot' : 'Period',
                            <select name="salaryPeriod" value={form.salaryPeriod} onChange={handleChange} className={inputCls()}>
                                {SALARY_PERIODS.map(p => (
                                    <option key={p} value={p}>{optionLabel(p)}</option>
                                ))}
                            </select>
                        )}
                        {renderField(
                            lang === 'tr' ? 'Teklif Tutarı (Varsa)' : 'Offer Amount (Optional)',
                            <input name="offerAmount" value={form.offerAmount} onChange={handleChange} placeholder="95000 TRY" className={inputCls()} />,
                            { full: true }
                        )}
                    </>
                )}

                {/* 4. Platform & CV */}
                {renderSection(
                    lang === 'tr' ? 'Platform, CV & Etiketler' : 'Platform, CV & Tags',
                    <Globe className="w-5 h-5" />,
                    <>
                        {renderField(
                            lang === 'tr' ? 'Platform' : 'Platform',
                            <select name="platform" value={form.platform} onChange={handleChange} className={inputCls()}>
                                {PLATFORMS.map(p => (
                                    <option key={p} value={p}>{optionLabel(p)}</option>
                                ))}
                            </select>
                        )}
                        {renderField(
                            lang === 'tr' ? 'CV Versiyonu' : 'CV Version',
                            <input name="cvVersion" value={form.cvVersion} onChange={handleChange} placeholder="Frontend_v3" className={inputCls()} />
                        )}
                        {renderField(
                            lang === 'tr' ? 'Etiketler (virgülle)' : 'Tags (comma-separated)',
                            <input name="tags" value={form.tags} onChange={handleChange} placeholder="react, remote, startup" className={inputCls()} />
                        )}
                        {renderField(
                            lang === 'tr' ? 'Test / Vaka Linki' : 'Assessment / Case URL',
                            <input type="url" name="testLink" value={form.testLink} onChange={handleChange} placeholder="https://..." className={inputCls()} />
                        )}
                    </>
                )}

                {/* 5. HR & Dates */}
                {renderSection(
                    lang === 'tr' ? 'İK & Takip Tarihleri' : 'Recruiter & Dates',
                    <Calendar className="w-5 h-5" />,
                    <>
                        {renderField(
                            lang === 'tr' ? 'İK / Yetkili Adı' : 'Recruiter Name',
                            <input name="hrName" value={form.hrName} onChange={handleChange} placeholder="Ayşe Yılmaz" className={inputCls()} />
                        )}
                        {renderField(
                            lang === 'tr' ? 'İK E-posta' : 'Recruiter Email',
                            <input
                                type="email"
                                name="hrEmail"
                                value={form.hrEmail}
                                onChange={handleChange}
                                placeholder="hr@company.com"
                                className={inputCls(!!errors.hrEmail)}
                            />,
                            { error: errors.hrEmail }
                        )}
                        {renderField(
                            lang === 'tr' ? 'Mülakat Tarihi' : 'Interview Date',
                            <div className="grid grid-cols-[1fr_auto] gap-2">
                                <input type="date" name="interviewDate" value={form.interviewDate} onChange={handleChange} className={inputCls()} />
                                <input
                                    type="time"
                                    name="interviewTime"
                                    aria-label={lang === 'tr' ? 'Mülakat saati (isteğe bağlı)' : 'Interview time (optional)'}
                                    value={form.interviewTime}
                                    disabled={!form.interviewDate}
                                    onChange={handleChange}
                                    className={`${inputCls()} disabled:opacity-50`}
                                />
                            </div>
                        )}
                        {renderField(
                            lang === 'tr' ? 'Takip Hatırlatma Tarihi' : 'Follow-up Date',
                            <input type="date" name="followUpDate" value={form.followUpDate} onChange={handleChange} className={inputCls()} />
                        )}
                    </>
                )}

                {/* 6. Notes */}
                {renderSection(
                    lang === 'tr' ? 'Motivasyon & Süreç Notları' : 'Cover Letter & Process Notes',
                    <FileText className="w-5 h-5" />,
                    <>
                        {renderField(
                            lang === 'tr' ? 'Motivasyon / Ön Yazı' : 'Cover Letter / Motivation',
                            <textarea
                                name="motivation"
                                value={form.motivation}
                                onChange={handleChange}
                                rows={3}
                                placeholder={lang === 'tr' ? 'Başvuruda vurguladığın noktalar...' : 'Key points highlighted in your application...'}
                                className={inputCls()}
                            />,
                            { full: true }
                        )}
                        {renderField(
                            lang === 'tr' ? 'Mülakat Notları' : 'Interview Notes',
                            <textarea
                                name="interviewNotes"
                                value={form.interviewNotes}
                                onChange={handleChange}
                                rows={3}
                                placeholder={lang === 'tr' ? 'Sorulan sorular, izlenimler...' : 'Questions asked, feedback, impressions...'}
                                className={inputCls()}
                            />,
                            { full: true }
                        )}
                        {renderField(
                            lang === 'tr' ? 'İlan Metni' : 'Job Posting',
                            <textarea
                                name="jobText"
                                value={form.jobText}
                                onChange={handleChange}
                                rows={4}
                                placeholder={lang === 'tr' ? 'İlan yayından kalkınca elinde kalsın; CV sayfasında karşılaştırabilirsin.' : 'Keep a copy in case the posting goes offline; you can compare it on the CV page.'}
                                className={inputCls()}
                            />,
                            { full: true }
                        )}
                        {renderField(
                            lang === 'tr' ? 'Genel Notlar' : 'General Notes',
                            <textarea name="notes" value={form.notes} onChange={handleChange} rows={2} className={inputCls()} />,
                            { full: true }
                        )}
                        {form.status === 'Reddedildi' &&
                            renderField(
                                lang === 'tr' ? 'Red Gerekçesi' : 'Rejection Reason',
                                <input name="rejectionReason" value={form.rejectionReason} onChange={handleChange} className={inputCls()} />,
                                { full: true }
                            )}
                    </>
                )}

                {/* Sticky Bottom Action Row */}
                <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="ns-btn-outline px-5 py-3 text-[14px] cursor-pointer"
                    >
                        {lang === 'tr' ? 'İptal' : 'Cancel'}
                    </button>
                    <button
                        type="submit"
                        disabled={submitting}
                        className="ns-btn-primary px-7 py-3 text-[14px] inline-flex items-center gap-2 disabled:opacity-60 cursor-pointer"
                    >
                        {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                        {submitting
                            ? lang === 'tr'
                                ? 'Kaydediliyor...'
                                : 'Saving...'
                            : mode === 'add'
                              ? lang === 'tr'
                                  ? 'Başvuruyu Kaydet'
                                  : 'Save Application'
                              : lang === 'tr'
                                ? 'Değişiklikleri Kaydet'
                                : 'Save Changes'}
                    </button>
                </div>
            </form>
        </div>
    );
};
