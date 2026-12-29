import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildTicketMailtoUrl,
  createSupportTicket,
  TICKET_CATEGORIES,
  validateTicketInput,
} from './supportTickets';

test('validateTicketInput enforces minimum subject and description lengths', () => {
  assert.equal(validateTicketInput('', 'long enough description').valid, false);
  assert.equal(validateTicketInput('ab', 'long enough description').valid, false);
  assert.equal(validateTicketInput('Bug', 'short').valid, false);
  assert.equal(validateTicketInput('Copy glitch', 'Copy button vibrates twice on tap').valid, true);
});

test('createSupportTicket trims inputs and generates deterministic RR-XXXX IDs', () => {
  const ticket = createSupportTicket(
    'font',
    '  Add Cursive Star  ',
    '  Please add a bold star cursive preset.  ',
    1700000000000,
    4207
  );
  assert.equal(ticket.id, 'RR-4207');
  assert.equal(ticket.category, 'font');
  assert.equal(ticket.subject, 'Add Cursive Star');
  assert.equal(ticket.message, 'Please add a bold star cursive preset.');
  assert.equal(ticket.status, 'saved');
});

test('buildTicketMailtoUrl targets royalrajawat247@gmail.com with encoded subject and body', () => {
  const url = buildTicketMailtoUrl('bug', 'Crash on export', 'App stalled after tapping PNG.', 'RR-1234');
  assert.ok(url.startsWith('mailto:royalrajawat247@gmail.com?'));
  assert.ok(url.includes('RR-1234'));
  assert.ok(url.includes(encodeURIComponent('Crash on export')));
  assert.ok(url.includes(encodeURIComponent('App stalled after tapping PNG.')));
});

test('TICKET_CATEGORIES exposes 4 bilingual categories', () => {
  assert.equal(TICKET_CATEGORIES.length, 4);
  for (const cat of TICKET_CATEGORIES) {
    assert.ok(cat.label.en.length > 0);
    assert.ok(cat.label.hi.length > 0);
  }
});
