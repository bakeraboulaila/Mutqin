// واجهة مُتْقِن التمهيدية. وظائف الحفظ والمراجعة تحتاج ملفات المصدر الأصلية.
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
