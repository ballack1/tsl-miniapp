'use strict';
const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }
document.getElementById('confirm').onclick = () => {
  document.getElementById('status').textContent = 'Подтверди Start в чате TSL, если Telegram предложит. Бот сообщит, записано ли событие.';
  const target = 'https://t.me/tsl101bot?start=lab_event_general';
  if (tg && typeof tg.openTelegramLink === 'function' && tg.platform !== 'unknown') tg.openTelegramLink(target);
  else location.href = target;
};
