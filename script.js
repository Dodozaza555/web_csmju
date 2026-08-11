// เปิด/ปิดเมนูบนหน้าจอมือถือ
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // ปิดเมนูอัตโนมัติเมื่อขยับไปหน้าจอกว้าง (tablet ขึ้นไป)
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 768) {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
});
