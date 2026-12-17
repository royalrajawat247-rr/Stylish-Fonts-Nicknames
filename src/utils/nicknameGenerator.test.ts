import test from 'node:test';
import assert from 'node:assert/strict';
import { buildWhatsAppShareUrl, generateNicknames } from './nicknameGenerator';

test('generates nicknames across all categories and respects category filter', () => {
  const all = generateNicknames('Arjun', 'all');
  assert.ok(all.length >= 20);

  const royalOnly = generateNicknames('Arjun', 'royal');
  assert.ok(royalOnly.length > 0);
  assert.ok(royalOnly.every((item) => item.category === 'royal'));

  const cuteOnly = generateNicknames('Arjun', 'cute');
  assert.ok(cuteOnly.length > 0);
  assert.ok(cuteOnly.every((item) => item.category === 'cute'));
});

test('includes clan tag when provided and uses fallback name when empty', () => {
  const withClan = generateNicknames('Viper', 'fire', 'BGMI');
  assert.ok(withClan.every((item) => item.output.includes('ʙɢᴍɪ・')));

  const fallback = generateNicknames('   ', 'minimal');
  assert.ok(fallback.length > 0);
  assert.ok(fallback[0].output.length > 2);
});

test('builds properly encoded WhatsApp share link', () => {
  const url = buildWhatsAppShareUrl('♛ 𝓐𝓻𝓳𝓾𝓷 ♛');
  assert.ok(url.startsWith('https://wa.me/?text='));
  assert.ok(url.includes(encodeURIComponent('♛ 𝓐𝓻𝓳𝓾𝓷 ♛')));
});
