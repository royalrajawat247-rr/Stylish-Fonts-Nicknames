import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCombinedInstaBio,
  INSTA_DEFAULT_PROFILE,
  isValidLocalAvatarDataUrl,
  normalizeInstaHandle,
} from './instaProfilePreview';

test('defines exact default RR Tech Labs Instagram profile preview values', () => {
  assert.equal(INSTA_DEFAULT_PROFILE.usernameHandle, 'rrtech_labs_official');
  assert.equal(INSTA_DEFAULT_PROFILE.displayName, '❖ RR TECH LABS 🛡️🇮🇳 ❖');
  assert.equal(INSTA_DEFAULT_PROFILE.categoryLine, 'Editor • AI-generated profile');
  assert.equal(INSTA_DEFAULT_PROFILE.posts, '143');
  assert.equal(INSTA_DEFAULT_PROFILE.followers, '3.7K');
  assert.equal(INSTA_DEFAULT_PROFILE.following, '12');
  assert.equal(INSTA_DEFAULT_PROFILE.linkLabel, 'RR Tech Labs • Live Apps');
  assert.equal(INSTA_DEFAULT_PROFILE.linkUrl, 'https://rr-tech-labs.web.app/');

  const lines = INSTA_DEFAULT_PROFILE.bioLines.split('\n');
  assert.equal(lines.length, 3);
  assert.equal(lines[0], '🕶 Just a soul with a bit of rock & roll.😎');
  assert.equal(lines[1], 'Exploring LKO, 🏢one street at a time.🌃');
  assert.equal(lines[2], "I don't follow trends, 🙋I start them. 🏆");
});

test('normalizes handle safely without duplicate @ signs', () => {
  assert.equal(normalizeInstaHandle('@custom_user'), 'custom_user');
  assert.equal(normalizeInstaHandle('   '), 'rrtech_labs_official');
});

test('builds combined copyable bio cleanly omitting blank lines', () => {
  const combined = buildCombinedInstaBio('Alpha', '', 'Line 1\nLine 2');
  assert.equal(combined, 'Alpha\nLine 1\nLine 2');
});

test('validates local avatar image data URLs safely', () => {
  assert.equal(isValidLocalAvatarDataUrl('data:image/png;base64,abc'), true);
  assert.equal(isValidLocalAvatarDataUrl('https://evil.example/x.png'), false);
  assert.equal(isValidLocalAvatarDataUrl(null), false);
});
