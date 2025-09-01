// Basic interactions
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.style.display === 'flex';
      nav.style.display = open ? 'none' : 'flex';
      burger.setAttribute('aria-expanded', String(!open));
    });
  }

  const toast = document.getElementById('cartToast');
  function showToast(text){
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(()=> toast.hidden = true, 2000);
  }
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => showToast('Добавлено: ' + btn.dataset.title));
  });

  const quickForm = document.getElementById('quickOrder');
  if (quickForm) {
    quickForm.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(quickForm);
      const name = data.get('name'); const phone = data.get('phone');
      showToast('Спасибо, ' + name + '! Мы свяжемся: ' + phone);
      quickForm.reset();
    });
  }
});
