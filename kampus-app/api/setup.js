// Bir marta ishga tushiriladigan sozlash: webhook + Menu Button + buyruqlar.
// Foydalanish (POST):
//   curl -X POST -H "X-Setup-Key: <SETUP_KEY>" -H "Content-Type: application/json" \
//        -d '{"url":"https://<domen>/"}' https://<domen>/api/setup
// Env (majburiy): TELEGRAM_BOT_TOKEN, SETUP_KEY, TELEGRAM_WEBHOOK_SECRET, APP_URL
// Ruxsat etilgan origin faqat APP_URL dan olinadi (Host header ishonchsiz).

const crypto = require('crypto');

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const SETUP_KEY = process.env.SETUP_KEY;
const WEBHOOK_SECRET = process.env.TELEGRAM_WEBHOOK_SECRET;

function teng(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

function ruxsatUrl(kandidat) {
  const ruxsat = [];
  if (process.env.APP_URL) {
    try { ruxsat.push(new URL(process.env.APP_URL).origin); } catch (e) { /* noto'g'ri APP_URL */ }
  }
  if (!ruxsat.length) return null;
  let u;
  try { u = new URL(kandidat); } catch (e) { return null; }
  if (u.protocol !== 'https:') return null;
  if (!ruxsat.includes(u.origin)) return null;
  return u.origin + '/';
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'faqat POST' });
  }
  if (!TOKEN) return res.status(500).json({ ok: false, error: 'TELEGRAM_BOT_TOKEN yoq' });
  if (!SETUP_KEY) return res.status(500).json({ ok: false, error: 'SETUP_KEY yoq' });
  if (!WEBHOOK_SECRET) return res.status(500).json({ ok: false, error: 'TELEGRAM_WEBHOOK_SECRET yoq' });
  if (!process.env.APP_URL) return res.status(500).json({ ok: false, error: 'APP_URL yoq' });

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const kalit = req.headers['x-setup-key'];
  if (!kalit || !teng(kalit, SETUP_KEY)) return res.status(401).json({ ok: false, error: 'key xato' });

  const soRovi = body.url || process.env.APP_URL;
  const base = ruxsatUrl(soRovi);
  if (!base) return res.status(400).json({ ok: false, error: 'url ruxsat etilmagan' });
  const hook = `${base.replace(/\/$/, '')}/api/telegram`;

  const post = (m, p) =>
    fetch(`https://api.telegram.org/bot${TOKEN}/${m}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(p),
    }).then((r) => r.json());

  const out = {};
  out.webhook = await post('setWebhook', {
    url: hook,
    secret_token: WEBHOOK_SECRET,
    allowed_updates: ['message', 'edited_message'],
    drop_pending_updates: true,
  });
  out.menu = await post('setChatMenuButton', {
    menu_button: { type: 'web_app', text: 'KAMPUS', web_app: { url: base } },
  });
  out.commands = await post('setMyCommands', {
    commands: [
      { command: 'start', description: 'KAMPUS o‘yinini ochish' },
      { command: 'help', description: 'Yordam' },
    ],
  });
  return res.status(200).json({ ok: true, hook, out });
};
