/* ===== UI (scroll-top + share + print) ===== */
(function(){
  document.addEventListener('DOMContentLoaded', () => {
    const toTop = document.getElementById('toTop');
    if (toTop){
      const onScroll = () => {
        toTop.classList.toggle('show', window.scrollY > 320);
      };
      window.addEventListener('scroll', onScroll, { passive:true });
      onScroll();
      toTop.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));
    }

    const shareBtn = document.getElementById('shareBtn');
    if (shareBtn){
      shareBtn.addEventListener('click', async () => {
        const data = { title: document.title, url: location.href };
        try{
          if (navigator.share) await navigator.share(data);
          else{
            await navigator.clipboard.writeText(location.href);
            shareBtn.setAttribute('aria-label','Đã sao chép liên kết');
          }
        }catch(e){ /* bỏ qua */ }
      });
    }

    const printBtn = document.getElementById('printBtn');
    if (printBtn){
      printBtn.addEventListener('click', () => window.print());
    }
  });
})();