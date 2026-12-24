(() => {
  const labels = ['Full home interiors','Luxury interiors','Furniture design','Office interiors','Garden interiors'];
  function setup() {
    document.querySelectorAll('.kj-hero').forEach((root, i) => {
      const find = s => root.querySelector(s);
      const room = find('.kj-room'), menu = find('.kj-menu'), toggle = find('.kj-toggle a');
      const slides = [...root.querySelectorAll('.kj-slide')];
      if (!room || !menu || !toggle || !slides.length || room.dataset.kj) return;
      room.dataset.kj = '1';
      menu.id ||= 'kj-menu-' + i;
      toggle.setAttribute('aria-controls', menu.id);
      function showMenu(open) {
        menu.classList.toggle('kj-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        const text = toggle.querySelector('.elementor-button-text');
        if (text) text.textContent = open ? '×' : '☰';
      }
      showMenu(false);
      document.addEventListener('click', e => {
        if (!toggle.contains(e.target)) showMenu(false);
      });
      root.addEventListener('keydown', e => {
        if (e.key === 'Escape' && menu.classList.contains('kj-open')) {showMenu(false); toggle.focus();}
      });
      let index=0;
      const label = find('.kj-label .elementor-heading-title');
      if (label) label.setAttribute('aria-live','polite');
      function show(n) {
        index=(n+slides.length)%slides.length;
        slides.forEach((slide,j)=>{
          slide.classList.toggle('kj-current',j===index);
          slide.setAttribute('aria-hidden',String(j!==index));
        });
        if(label) label.textContent=labels[index] || slides[index].querySelector('img')?.alt || '';
        room.classList.add('kj-ready');
      }
      show(0);
      for (const [key,name] of [['prev','Previous interior'],['next','Next interior']]) {
        find('.kj-'+key+' a')?.setAttribute('aria-label',name);
      }
      root.addEventListener('click', e => {
        const link=e.target.closest('a'); if(!link) return;
        if(link===toggle){e.preventDefault();showMenu(!menu.classList.contains('kj-open'));return;}
        if(link.closest('.kj-next,.kj-prev')){e.preventDefault();show(index+(link.closest('.kj-next')?1:-1));return;}
        if(link.closest('.kj-quote-btn')){
          e.preventDefault();
          const panel=find('.kj-panel');
          panel.scrollIntoView({behavior:'smooth',block:'center'});
          panel.querySelector('input[type=text]')?.focus({preventScroll:true});
        }
      });
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup);
  else setup();
})();
