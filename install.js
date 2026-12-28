const installButton = document.getElementById('install');
const installHint = document.getElementById('install-hint');
let installPrompt = null;
const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault(); installPrompt = event;
  if (!isStandalone) { installButton.hidden = false; installHint.hidden = false; installHint.textContent = 'اضغط الزر لتثبيت التطبيق على الشاشة الرئيسية.'; }
});
installButton.addEventListener('click', async () => {
  if (!installPrompt) return;
  installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null;
  installButton.hidden = true; installHint.hidden = true;
});
window.addEventListener('appinstalled', () => { installButton.hidden = true; installHint.hidden = true; });
if (!isStandalone && /iphone|ipad|ipod/i.test(navigator.userAgent)) {
  installHint.hidden = false; installHint.textContent = 'على آيفون: افتح قائمة المشاركة ثم اختر «إضافة إلى الشاشة الرئيسية». لا يظهر زر التثبيت التلقائي على هذا الجهاز.';
}
