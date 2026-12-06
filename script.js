const welcomeButton = document.querySelector('#welcomeButton');
const welcomeMessage = document.querySelector('#welcomeMessage');
const themeToggle = document.querySelector('#themeToggle');
const themeIcon = document.querySelector('#themeIcon');
const tableToggle = document.querySelector('#tableToggle');
const tableContainer = document.querySelector('#tableContainer');

welcomeButton?.addEventListener('click', () => {
  welcomeMessage.textContent = 'مرحبًا بك! استكشف الأقسام وتعرّف إلى كيف يمكن للتقنية أن تخدم التعلّم.';
  welcomeButton.querySelector('span:first-child').textContent = 'سعيدون بزيارتك';
  welcomeButton.querySelector('span:last-child').textContent = '✓';
});

themeToggle?.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-mode');
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeIcon.textContent = isDark ? '☾' : '☼';
  themeToggle.setAttribute('aria-label', isDark ? 'تفعيل المظهر الفاتح' : 'تفعيل المظهر الداكن');
});

tableToggle?.addEventListener('click', () => {
  const isHidden = tableContainer.classList.toggle('is-hidden');
  tableToggle.setAttribute('aria-expanded', String(!isHidden));
  tableToggle.textContent = isHidden ? 'إظهار الجدول' : 'إخفاء الجدول';
});
