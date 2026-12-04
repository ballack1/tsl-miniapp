'use strict';
const tg=window.Telegram?.WebApp;
if(tg){tg.ready();tg.expand();}
// Only a fixed, non-personal lesson label. No reading identity, initData, or user fields.
const lesson=new URLSearchParams(location.search).get('tgWebAppStartParam');
if(lesson==='lesson_links')document.getElementById('launch').textContent='Открыт урок lesson_links.';
if(lesson==='lesson_integrity')document.getElementById('launch').textContent='Открыт урок lesson_integrity.';
document.getElementById('safe').onclick=()=>{document.getElementById('answer').textContent='Верно. Код предназначен только для входа в свой аккаунт.';};
document.getElementById('wrong').onclick=()=>{document.getElementById('answer').textContent='Так делать нельзя: передача кода может привести к компрометации аккаунта.';};

// Explicit action only; no identity, raw initData or network analytics.
const code = ({lesson_links:'lab_event_links',lesson_integrity:'lab_event_integrity'})[lesson] || 'lab_event_general';
// Match only the exact allowed labels, even for arbitrary input.
const eventCode = ['lab_event_links','lab_event_integrity'].includes(code) ? code : 'lab_event_general';
document.getElementById('sendEvent').onclick=()=>{
  const url='https://t.me/tsl101bot?start='+eventCode;
  document.getElementById('sendStatus').textContent='Открой чат TSL и нажми Start. Подтверждение записи придёт от бота.';
  if(tg && typeof tg.openTelegramLink==='function' && tg.platform && tg.platform!=='unknown') tg.openTelegramLink(url);
  else location.href=url;
};
