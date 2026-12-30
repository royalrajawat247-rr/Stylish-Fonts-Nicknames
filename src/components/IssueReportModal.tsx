import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Mail, Send, Trash2, X } from 'lucide-react';
import type { Language } from '../types';
import {
  buildTicketMailtoUrl,
  createSupportTicket,
  readStoredTickets,
  saveStoredTickets,
  TICKET_CATEGORIES,
  validateTicketInput,
  type SupportTicket,
  type TicketCategory,
} from '../utils/supportTickets';

interface IssueReportModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
  onNotify: (msg: string) => void;
  onFeedback: () => void;
}

export const IssueReportModal: React.FC<IssueReportModalProps> = ({
  open,
  lang,
  onClose,
  onNotify,
  onFeedback,
}) => {
  const [category, setCategory] = useState<TicketCategory>('bug');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [tickets, setTickets] = useState<SupportTicket[]>(readStoredTickets);
  const [lastSavedId, setLastSavedId] = useState<string | null>(null);

  const mailtoHref = useMemo(
    () => buildTicketMailtoUrl(category, subject, message, lastSavedId ?? undefined),
    [category, subject, message, lastSavedId]
  );

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFeedback();
    const check = validateTicketInput(subject, message);
    if (!check.valid) {
      setError(check.error ? check.error[lang] : 'Please complete the fields.');
      return;
    }

    const created = createSupportTicket(category, subject, message);
    const updated = [created, ...tickets];
    setTickets(updated);
    saveStoredTickets(updated);
    setLastSavedId(created.id);
    setSubject('');
    setMessage('');
    setError(null);
    onNotify(
      lang === 'en'
        ? `Ticket #${created.id} saved locally`
        : `टिकट #${created.id} डिवाइस में सेव हो गया`
    );
  };

  const handleDeleteTicket = (id: string) => {
    onFeedback();
    const updated = tickets.filter((t) => t.id !== id);
    setTickets(updated);
    saveStoredTickets(updated);
    onNotify(lang === 'en' ? 'Ticket deleted' : 'टिकट हटाया गया');
  };

  const modalMarkup = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'en' ? 'Instant Ticket Desk' : 'इंस्टेंट टिकट डेस्क'}
      data-testid="issue-report-modal"
      onClick={onClose}
    >
      <div
        className="my-auto max-h-[82dvh] w-full max-w-sm overflow-y-auto rounded-2xl border border-amber-500/30 bg-zinc-950/95 p-4 text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <div>
            <h3 className="font-display rr-theme-gradient-text text-[14px] font-extrabold">
              {lang === 'en' ? 'Instant Ticket Desk' : 'इंस्टेंट टिकट डेस्क'}
            </h3>
            <p className="text-[10.5px] text-slate-400">
              {lang === 'en'
                ? 'Saved locally on device • Zero login required'
                : 'डिवाइस में लोकली सेव • बिना लॉगिन'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close ticket desk' : 'टिकट डेस्क बंद करें'}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-black/50 text-slate-300 hover:border-white/25 hover:text-white"
          >
            <X width={15} height={15} className="h-[15px] w-[15px]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
          <div>
            <div className="mb-1 text-[11px] font-bold text-slate-300">
              {lang === 'en' ? 'Issue Type' : 'समस्या का प्रकार'}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {TICKET_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      onFeedback();
                      setCategory(cat.id);
                    }}
                    className={`h-8 rounded-lg border px-2 text-[11px] font-bold whitespace-nowrap transition-colors ${
                      active
                        ? 'border-amber-500/70 bg-amber-500/20 text-amber-200'
                        : 'border-white/12 bg-black/45 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    {cat.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="ticket-subject"
              className="mb-1 block text-[11px] font-bold text-slate-300"
            >
              {lang === 'en' ? 'Subject' : 'विषय'}
            </label>
            <input
              id="ticket-subject"
              data-testid="ticket-subject-input"
              type="text"
              maxLength={80}
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                if (error) setError(null);
              }}
              placeholder={
                lang === 'en'
                  ? 'e.g. Symbol not showing in WhatsApp'
                  : 'जैसे: कोई सिंबल WhatsApp में नहीं दिख रहा'
              }
              className="h-9 w-full rounded-lg border border-white/15 bg-black/60 px-3 text-xs text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="ticket-message"
              className="mb-1 block text-[11px] font-bold text-slate-300"
            >
              {lang === 'en' ? 'Details' : 'विवरण'}
            </label>
            <textarea
              id="ticket-message"
              data-testid="ticket-message-input"
              rows={3}
              maxLength={500}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (error) setError(null);
              }}
              placeholder={
                lang === 'en'
                  ? 'Tell us your device/app and what happened...'
                  : 'अपना डिवाइस व समस्या के बारे में लिखें...'
              }
              className="w-full resize-none rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {error && (
            <p
              role="alert"
              data-testid="ticket-form-error"
              className="rounded-lg border border-rose-500/40 bg-rose-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-rose-200"
            >
              {error}
            </p>
          )}

          {lastSavedId && !error && (
            <div
              data-testid="ticket-saved-banner"
              className="flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/12 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-200"
            >
              <CheckCircle2 width={13} height={13} className="h-3.5 w-3.5 shrink-0" />
              <span>
                {lang === 'en'
                  ? `Saved locally as #${lastSavedId}. You can also hand off via email below.`
                  : `#${lastSavedId} के रूप में सेव हो गया। नीचे ईमेल से भी भेज सकते हैं।`}
              </span>
            </div>
          )}

          <div className="flex items-center gap-2 pt-0.5">
            <button
              type="submit"
              data-testid="ticket-save-btn"
              className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 px-3 text-xs font-bold text-white shadow-sm hover:brightness-105"
            >
              <Send width={13} height={13} className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Save Ticket' : 'टिकट सेव करें'}</span>
            </button>
            <a
              href={mailtoHref}
              onClick={(e) => {
                e.stopPropagation();
                onFeedback();
              }}
              data-testid="ticket-mailto-link"
              className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-black/55 px-3 text-xs font-bold text-slate-100 hover:border-amber-400/60"
            >
              <Mail width={13} height={13} className="h-3.5 w-3.5 text-amber-400" />
              <span>{lang === 'en' ? 'Send via Email' : 'ईमेल भेजें'}</span>
            </a>
          </div>
        </form>

        {tickets.length > 0 && (
          <div className="mt-3 border-t border-white/10 pt-2.5">
            <div className="mb-1.5 text-[11px] font-bold text-slate-300 tabular-nums">
              {lang === 'en'
                ? `Saved Local Tickets (${tickets.length})`
                : `सेव किए गए लोकल टिकट (${tickets.length})`}
            </div>
            <div data-testid="saved-tickets-list" className="space-y-1.5">
              {tickets.slice(0, 5).map((t) => (
                <div
                  key={t.id}
                  className="flex items-start justify-between gap-2 rounded-lg border border-white/10 bg-black/45 px-2.5 py-2"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-white">
                      <span className="tabular-nums text-amber-300">#{t.id}</span>
                      <span className="truncate">{t.subject}</span>
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-[10.5px] text-slate-400">
                      {t.message}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteTicket(t.id)}
                    aria-label={`${lang === 'en' ? 'Delete ticket' : 'टिकट हटाएं'} ${t.id}`}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-rose-500/15 hover:text-rose-300"
                  >
                    <Trash2 width={13} height={13} className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalMarkup, document.body) : modalMarkup;
};
