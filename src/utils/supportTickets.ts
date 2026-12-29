import { SUPPORT_EMAIL } from '../data/appSuite';

export type TicketCategory = 'bug' | 'font' | 'ui' | 'general';

export interface SupportTicket {
  id: string;
  category: TicketCategory;
  subject: string;
  message: string;
  createdAt: number;
  status: 'saved';
}

export const TICKETS_STORAGE_KEY = 'sf_support_tickets_v1';

export const TICKET_CATEGORIES: Array<{
  id: TicketCategory;
  label: { en: string; hi: string };
}> = [
  { id: 'bug', label: { en: 'Bug Report', hi: 'बग रिपोर्ट' } },
  { id: 'font', label: { en: 'Font Request', hi: 'फ़ॉन्ट अनुरोध' } },
  { id: 'ui', label: { en: 'Display / UI', hi: 'डिस्प्ले / UI' } },
  { id: 'general', label: { en: 'General Help', hi: 'सामान्य मदद' } },
];

export interface TicketValidationResult {
  valid: boolean;
  error?: { en: string; hi: string };
}

export function validateTicketInput(subject: string, message: string): TicketValidationResult {
  const s = subject.trim();
  const m = message.trim();
  if (s.length < 3) {
    return {
      valid: false,
      error: {
        en: 'Please enter a short issue subject (at least 3 characters).',
        hi: 'कृपया कम से कम 3 अक्षरों का छोटा विषय लिखें।',
      },
    };
  }
  if (m.length < 8) {
    return {
      valid: false,
      error: {
        en: 'Please describe the issue (at least 8 characters).',
        hi: 'कृपया समस्या का थोड़ा विवरण लिखें (कम से कम 8 अक्षर)।',
      },
    };
  }
  return { valid: true };
}

export function createSupportTicket(
  category: TicketCategory,
  subject: string,
  message: string,
  nowMs = Date.now(),
  seedNum?: number
): SupportTicket {
  const code = seedNum !== undefined ? seedNum : 1000 + (Math.abs(nowMs) % 9000);
  return {
    id: `RR-${code}`,
    category,
    subject: subject.trim(),
    message: message.trim(),
    createdAt: nowMs,
    status: 'saved',
  };
}

export function buildTicketMailtoUrl(
  category: TicketCategory,
  subject: string,
  message: string,
  ticketId?: string
): string {
  const tag = ticketId ? `[${ticketId}] ` : '';
  const fullSubject = `${tag}Stylish Fonts & Nicknames (${category}): ${
    subject.trim() || 'Issue Report'
  }`;
  const fullBody = [
    'App: Stylish Fonts & Nicknames v3.0',
    `Category: ${category}`,
    ticketId ? `Ticket ID: ${ticketId}` : '',
    '',
    message.trim() || '(Describe your issue here)',
  ]
    .filter((line) => line !== undefined)
    .join('\n');

  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
    fullSubject
  )}&body=${encodeURIComponent(fullBody)}`;
}

export function readStoredTickets(): SupportTicket[] {
  try {
    const raw = localStorage.getItem(TICKETS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SupportTicket[]) : [];
  } catch {
    return [];
  }
}

export function saveStoredTickets(tickets: SupportTicket[]): void {
  try {
    localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(tickets.slice(0, 20)));
  } catch {
    // Ignore storage quota errors
  }
}
