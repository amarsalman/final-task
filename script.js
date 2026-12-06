const welcomeButton = document.getElementById('welcomeButton');
const welcomeText = document.getElementById('welcomeText');
const themeButton = document.getElementById('themeButton');
const tableButton = document.getElementById('tableButton');
const tableBox = document.getElementById('tableBox');

welcomeButton.addEventListener('click', function () {
  welcomeText.textContent = 'أهلًا بك في صفحتي البحثية. أتمنى أن تجد المعلومات مفيدة.';
  welcomeButton.textContent = 'تم الترحيب بك';
});

themeButton.addEventListener('click', function () {
  document.body.classList.toggle('dark');
});

tableButton.addEventListener('click', function () {
  tableBox.classList.toggle('hidden');

  if (tableBox.classList.contains('hidden')) {
    tableButton.textContent = 'إظهار الجدول';
  } else {
    tableButton.textContent = 'إخفاء الجدول';
  }
});
