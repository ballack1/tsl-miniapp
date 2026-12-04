'use strict';
const tg=window.Telegram?.WebApp;
if(tg){tg.ready();tg.expand();}
// Only a fixed, non-personal lesson label. No reading identity, initData, or user fields.
const lesson=new URLSearchParams(location.search).get('tgWebAppStartParam');
if(lesson==='lesson_links')document.getElementById('launch').textContent='Открыт урок lesson_links.';
if(lesson==='lesson_integrity')document.getElementById('launch').textContent='Открыт урок lesson_integrity.';
document.getElementById('safe').onclick=()=>{document.getElementById('answer').textContent='Верно. Код предназначен только для входа в свой аккаунт.';};
document.getElementById('wrong').onclick=()=>{document.getElementById('answer').textContent='Так делать нельзя: передача кода может привести к компрометации аккаунта.';};
