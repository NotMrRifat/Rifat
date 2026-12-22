// ============================================================
// Vercel Serverless Function: /api/contact
// Receives portfolio contact form submissions, verifies optional
// Cloudflare Turnstile token, creates a Telegram Forum Topic
// named "<Name> — <Subject>", posts the structured inquiry,
// and pins the initial message at the top of the topic.
// ============================================================

const MAX_LEN = {
  name: 80,
  email: 120,
  subject: 120,
  message: 3000,
  source: 300
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cleanText(val, max) {
  return String(val || '').replace(/\s+/g, ' ').trim().slice(0, max);
}

function cleanMultiline(val, max) {
  return String(val || '').replace(/\r\n/g, '\n').trim().slice(0, max);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function formatDhakaTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Dhaka',
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(new Date()) + ' (BST)';
  } catch (e) {
    return new Date().toISOString();
  }
}

async function telegramCall(token, method, payload) {
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({ ok: false, description: 'Invalid JSON from Telegram' }));
  return { ok: res.ok && data.ok, data };
}

async function verifyTurnstile(secret, token, remoteIp) {
  const form = new URLSearchParams();
  form.append('secret', secret);
  form.append('response', token);
  if (remoteIp) form.append('remoteip', remoteIp);

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form.toString()
  });
  const data = await res.json().catch(() => ({ success: false }));
  return Boolean(data && data.success);
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const botToken = (process.env.TELEGRAM_BOT_TOKEN || '').trim();
  const groupId = (process.env.TELEGRAM_GROUP_ID || '').trim();
  const turnstileSecret = (process.env.TURNSTILE_SECRET_KEY || '').trim();

  if (!botToken || !groupId) {
    return res.status(503).json({
      ok: false,
      error: 'Telegram notification service is not configured yet.'
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch (e) {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload' });
    }
  }
  body = body || {};

  // Honeypot anti-spam trap (silent fake success for bots)
  if (String(body.website || body._gotcha || '').trim().length > 0) {
    return res.status(200).json({ ok: true, skipped: true });
  }

  const name = cleanText(body.name, MAX_LEN.name);
  const email = cleanText(body.email, MAX_LEN.email);
  const phone = cleanText(body.phone || '', 40);
  const budget = cleanText(body.budget || '', 60);
  const timeline = cleanText(body.timeline || '', 60);
  const subject = cleanText(body.subject || 'Portfolio Inquiry', MAX_LEN.subject);
  const message = cleanMultiline(body.message, MAX_LEN.message);
  const source = cleanText(body.source || '', MAX_LEN.source);
  const turnstileToken = String(body.turnstileToken || body['cf-turnstile-response'] || '').trim();

  if (!name || name.length < 2) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid name.' });
  }
  if (!email || !isValidEmail(email)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }
  if (!phone || phone.length < 7) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid phone or WhatsApp number.' });
  }
  if (!message || message.length < 5) {
    return res.status(400).json({ ok: false, error: 'Please write a short project message.' });
  }

  // Optional Cloudflare Turnstile verification (active whenever secret is set in env)
  if (turnstileSecret) {
    if (!turnstileToken) {
      return res.status(400).json({ ok: false, error: 'Please complete the human verification check.' });
    }
    const remoteIp = (req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    const verified = await verifyTurnstile(turnstileSecret, turnstileToken, remoteIp);
    if (!verified) {
      return res.status(403).json({ ok: false, error: 'Human verification failed. Please try again.' });
    }
  }

  const timeStr = formatDhakaTime();
  const topicTitle = `${name} — ${subject}`.slice(0, 128);

  // Capture anti-spam & context metadata (IP, Geo, UA, Per-Page Dwell & Session Telemetry)
  const clientIp = cleanText(
    (req.headers['x-forwarded-for'] || '').split(',')[0] ||
    req.headers['x-real-ip'] ||
    (req.socket && req.socket.remoteAddress) ||
    'Unknown',
    64
  );
  const geoCity = cleanText(req.headers['x-vercel-ip-city'] || '', 60);
  const geoCountry = cleanText(req.headers['x-vercel-ip-country'] || '', 16);
  const geoLabel = [geoCity ? decodeURIComponent(geoCity) : '', geoCountry].filter(Boolean).join(', ');
  const userAgent = cleanText(req.headers['user-agent'] || 'Unknown', 180);
  const referer = cleanText(req.headers['referer'] || '', 220);

  const meta = (body.meta && typeof body.meta === 'object') ? body.meta : {};
  const sessionDuration = cleanText(meta.duration || '', 40);
  const pagesVisited = Array.isArray(meta.pages)
    ? meta.pages.slice(-10).map((p) => cleanText(p, 48)).filter(Boolean).join(' → ')
    : '';
  const pageTimes = Array.isArray(meta.pageTimes)
    ? meta.pageTimes.slice(-10).map((pt) => cleanText(pt, 60)).filter(Boolean).join(', ')
    : '';
  const sectionsViewed = Array.isArray(meta.sections)
    ? meta.sections.slice(-12).map((s) => cleanText(s, 40)).filter(Boolean).join(', ')
    : '';
  const itemsChecked = Array.isArray(meta.interactions)
    ? meta.interactions.slice(-12).map((i) => cleanText(i, 60)).filter(Boolean).join(', ')
    : '';
  const deviceInfo = cleanText(meta.device || '', 80);
  const screenInfo = cleanText(meta.screen || '', 40);
  const langInfo = cleanText(meta.language || '', 30);
  const tzInfo = cleanText(meta.timezone || '', 50);

  const contactHtml = [
    `<b>👤 CONTACT DETAILS</b>`,
    ``,
    `<b>Name:</b> ${escapeHtml(name)}`,
    `<b>Email:</b> ${escapeHtml(email)}`,
    phone ? `<b>Phone / WA:</b> ${escapeHtml(phone)}` : '',
    ``,
    `<b>Subject:</b> ${escapeHtml(subject)}`,
    budget ? `<b>Budget:</b> ${escapeHtml(budget)}` : '',
    timeline ? `<b>Timeline:</b> ${escapeHtml(timeline)}` : '',
    ``,
    `<b>Time:</b> ${escapeHtml(timeStr)}`,
    source ? `<b>Submitted From:</b> ${escapeHtml(source)}` : ''
  ].filter((line, idx, arr) => {
    if (line !== '') return true;
    return idx > 0 && idx < arr.length - 1 && arr[idx - 1] !== '';
  }).join('\n');

  const bodyHtml = [
    `<b>💬 MESSAGE</b>`,
    ``,
    escapeHtml(message)
  ].join('\n');

  const pageTimesLines = Array.isArray(meta.pageTimes)
    ? meta.pageTimes.slice(-10).map((pt) => cleanText(pt, 60)).filter(Boolean).map((pt) => `  • ${escapeHtml(pt)}`).join('\n')
    : '';

  const sessionHtml = [
    `<b>🛡 SESSION &amp; TECHNICAL INFO</b>`,
    ``,
    `<b>IP:</b> <code>${escapeHtml(clientIp)}</code>${geoLabel ? ` (${escapeHtml(geoLabel)})` : ''}`,
    sessionDuration ? `<b>Total Time:</b> ${escapeHtml(sessionDuration)}` : '',
    pageTimesLines ? `\n<b>Time Per Page:</b>\n${pageTimesLines}` : '',
    pagesVisited ? `\n<b>Pages Visited:</b>\n${escapeHtml(pagesVisited)}` : '',
    sectionsViewed ? `\n<b>Sections Viewed:</b>\n${escapeHtml(sectionsViewed)}` : '',
    itemsChecked ? `\n<b>Interactions:</b>\n${escapeHtml(itemsChecked)}` : '',
    (deviceInfo || screenInfo) ? `\n<b>Device:</b> ${escapeHtml([deviceInfo, screenInfo].filter(Boolean).join(' · '))}` : '',
    (langInfo || tzInfo) ? `<b>Locale:</b> ${escapeHtml([langInfo, tzInfo].filter(Boolean).join(' · '))}` : '',
    referer ? `<b>Referrer:</b> ${escapeHtml(referer)}` : '',
    `\n<b>User Agent:</b>\n<code>${escapeHtml(userAgent)}</code>`
  ].filter(Boolean).join('\n');

  try {
    // 1. Create a dedicated Forum Topic named after the sender & subject
    let threadId = null;
    let topicCreated = false;
    const topicRes = await telegramCall(botToken, 'createForumTopic', {
      chat_id: groupId,
      name: topicTitle
    });

    if (topicRes.ok && topicRes.data?.result?.message_thread_id) {
      threadId = topicRes.data.result.message_thread_id;
      topicCreated = true;
    }

    const sendPart = async (text) => {
      const payload = {
        chat_id: groupId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true
      };
      if (threadId) payload.message_thread_id = threadId;
      return telegramCall(botToken, 'sendMessage', payload);
    };

    // 2. Send Message 1: Contact Details (and pin it at the top of the topic)
    const contactRes = await sendPart(contactHtml);
    if (!contactRes.ok) {
      return res.status(502).json({
        ok: false,
        error: 'Unable to deliver your message right now. Please try again in a moment.'
      });
    }

    let pinned = false;
    const contactMsgId = contactRes.data?.result?.message_id;
    if (contactMsgId && topicCreated) {
      const pinRes = await telegramCall(botToken, 'pinChatMessage', {
        chat_id: groupId,
        message_id: contactMsgId,
        disable_notification: true
      });
      pinned = pinRes.ok;
    }

    // 3. Send Message 2: The Sender's Message (separate, clean)
    await sendPart(bodyHtml);

    // 4. Send Message 3: Session & Technical Info (separate, clean)
    await sendPart(sessionHtml);

    return res.status(200).json({
      ok: true,
      topicCreated,
      pinned,
      messagesSent: 3
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: 'Unexpected error while sending your message.'
    });
  }
}
