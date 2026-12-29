import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APP_SUITE_LIST,
  APP_VERSION,
  INSTAGRAM_HANDLE,
  LIVE_APP_COUNT,
  OFFICIAL_SOCIAL_CHANNELS,
  URL_BILLBOOK,
  URL_DIGITAL_SEVA,
  URL_INSTAGRAM,
  URL_JOBREADY,
  URL_MAIN_WEBSITE,
  URL_PUREPDF,
  URL_ROYAL_VAULT,
  URL_STYLISH_FONTS,
  URL_TELEGRAM,
  URL_WHATSAPP_CHANNEL,
} from './appSuite';

test('Official Social Channels contain Instagram, Telegram, and WhatsApp Channel in order', () => {
  assert.equal(OFFICIAL_SOCIAL_CHANNELS.length, 3);
  assert.deepEqual(
    OFFICIAL_SOCIAL_CHANNELS.map((c) => c.id),
    ['instagram', 'telegram', 'whatsapp']
  );
  assert.equal(INSTAGRAM_HANDLE, '@rrtech_labs_official');
  assert.equal(
    URL_INSTAGRAM,
    'https://instagram.com/rrtech_labs_official?fqnt=M2Roa2lvM2JwbW0x'
  );
  assert.equal(URL_TELEGRAM, 'https://t.me/rrtechlabs_official');
  assert.equal(
    URL_WHATSAPP_CHANNEL,
    'https://whatsapp.com/channel/0029VbAJ6Hf7j6gE2eUF6a2Z'
  );
  assert.equal(URL_MAIN_WEBSITE, 'https://rr-tech-labs.web.app/');
  assert.equal(APP_VERSION, 'v3.0');
  assert.equal(OFFICIAL_SOCIAL_CHANNELS[0].subtitle.en, '@rrtech_labs_official');
  assert.equal(OFFICIAL_SOCIAL_CHANNELS[0].ctaLabel.en, 'Follow ↗');
  assert.equal(OFFICIAL_SOCIAL_CHANNELS[1].title.en, 'Telegram Channel');
  assert.equal(OFFICIAL_SOCIAL_CHANNELS[1].subtitle.en, '@rrtechlabs_official');
  assert.equal(OFFICIAL_SOCIAL_CHANNELS[1].ctaLabel.en, 'Join ↗');
  assert.equal(OFFICIAL_SOCIAL_CHANNELS[2].title.en, 'WhatsApp Channel');
  assert.equal(OFFICIAL_SOCIAL_CHANNELS[2].subtitle.en, 'RR Tech Labs Updates');
  assert.equal(OFFICIAL_SOCIAL_CHANNELS[2].ctaLabel.en, 'Join ↗');
});

test('App Suite includes all 6 Live apps and 4 Coming Soon apps with exact URLs', () => {
  assert.equal(LIVE_APP_COUNT, 6);
  assert.equal(APP_SUITE_LIST.length, 10);

  const liveApps = APP_SUITE_LIST.filter((a) => a.status === 'live');
  const comingSoon = APP_SUITE_LIST.filter((a) => a.status === 'coming-soon');
  assert.equal(liveApps.length, 6);
  assert.equal(comingSoon.length, 4);

  const byId = new Map(APP_SUITE_LIST.map((a) => [a.id, a]));
  assert.equal(byId.get('jobready-cv')?.url, URL_JOBREADY);
  assert.equal(byId.get('jobready-cv')?.url, 'https://jobready-resume-cv-maker.web.app/');
  assert.equal(byId.get('purepdf-scanner')?.url, URL_PUREPDF);
  assert.equal(byId.get('purepdf-scanner')?.url, 'https://purepdf-offline-pdf-scan-72f70.web.app/');
  assert.equal(byId.get('royal-vault')?.url, URL_ROYAL_VAULT);
  assert.equal(byId.get('royal-vault')?.url, 'https://calculator-royal-vault.web.app/');
  assert.equal(byId.get('rr-digital-seva')?.url, URL_DIGITAL_SEVA);
  assert.equal(byId.get('rr-digital-seva')?.url, 'https://rr-digital-seva.web.app/');
  assert.equal(byId.get('stylish-fonts')?.url, URL_STYLISH_FONTS);
  assert.equal(byId.get('stylish-fonts')?.url, 'https://stylish-fonts-nicknames.web.app/');
  assert.equal(byId.get('billbook-gst')?.url, URL_BILLBOOK);
  assert.equal(byId.get('billbook-gst')?.url, 'https://billbook-gst-udhaar-khata.web.app/');

  for (const app of APP_SUITE_LIST) {
    if (app.url) {
      assert.ok(!app.url.includes('run.app'), `URL must not point to preview host: ${app.url}`);
      assert.ok(app.url.startsWith('https://'), `URL must use https://: ${app.url}`);
    }
  }
});
