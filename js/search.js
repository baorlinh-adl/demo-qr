/* ===== SEARCH (chỉ chạy khi có #searchInput) ===== */
(function(){
  document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('searchInput');
    if (!input) return;
    const clear = document.getElementById('searchClear');
    const empty = document.getElementById('searchEmpty');
    const targets = Array.from(document.querySelectorAll('[data-search]'));

    function normalize(s){
      return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function filter(){
      const q = normalize(input.value.trim());
      clear.classList.toggle('show', input.value.length > 0);
      let visible = 0;
      targets.forEach(el => {
        const text = normalize(el.textContent);
        const match = !q || text.includes(q);
        el.classList.toggle('is-hidden', !match);
        if (match) visible++;
      });
      empty.classList.toggle('show', q && visible === 0);
    }

    input.addEventListener('input', filter);
    clear.addEventListener('click', () => {
      input.value = '';
      filter();
      input.focus();
    });
    filter();
  });
})();