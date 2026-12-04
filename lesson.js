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

// Self-inspection only. No networking, storage, automatic transmission, or raw initData export.
const inspectButton = document.getElementById('inspect');
const reportBox = document.getElementById('report');
const profileBox = document.getElementById('profile');
const copyButton = document.getElementById('copyReport');
const privacyStatus = document.getElementById('privacyStatus');
function present(value) { return value === undefined || value === null || value === '' ? 'Не предоставлено' : value; }
inspectButton.onclick = () => {
  const user = tg?.initDataUnsafe?.user || {};
  const report = {
    schema: 'tsl-self-inspection-v1',
    profile: {
      id: present(user.id), first_name: present(user.first_name), last_name: present(user.last_name),
      username: present(user.username), language_code: present(user.language_code),
      is_premium: present(user.is_premium), photo_available: Boolean(user.photo_url)
    },
    client: {
      platform: present(tg?.platform), webapp_version: present(tg?.version), theme: present(tg?.colorScheme),
      viewport: `${window.innerWidth} × ${window.innerHeight}`, language: present(navigator.language)
    },
    lesson: ['lesson_links','lesson_integrity'].includes(lesson) ? lesson : 'general'
  };
  const text = JSON.stringify(report, null, 2);
  profileBox.textContent = text;
  reportBox.value = text;
  copyButton.disabled = false;
  privacyStatus.textContent = 'Локальный просмотр: данные клиента не проверены серверной подписью. Отчёт не отправлен.';
};
copyButton.onclick = async () => {
  try { await navigator.clipboard.writeText(reportBox.value); privacyStatus.textContent = 'Скопировано. Перенеси отчёт на свой ПК самостоятельно.'; }
  catch { reportBox.focus(); reportBox.select(); privacyStatus.textContent = 'Выдели и скопируй текст вручную.'; }
};
document.getElementById('clearReport').onclick = () => {
  profileBox.textContent = 'Ожидание действия.'; reportBox.value = ''; copyButton.disabled = true; privacyStatus.textContent = 'Отчёт очищен.';
};
