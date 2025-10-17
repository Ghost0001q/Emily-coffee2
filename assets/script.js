
// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function(){
  const btn = document.getElementById('mobileMenuBtn');
  const menu = document.getElementById('mobileMenu');
  btn && btn.addEventListener('click', ()=> menu.classList.toggle('hidden'));

  // Nav background on scroll
  const nav = document.getElementById('siteNav');
  window.addEventListener('scroll', ()=>{
    if(window.scrollY>40) nav.classList.add('bg-cream','shadow-sm');
    else nav.classList.remove('bg-cream','shadow-sm');
  });

  // Menu filter (menu.html)
  const filterBtns = document.querySelectorAll('[data-filter]');
  filterBtns.forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      e.preventDefault();
      const cat = btn.getAttribute('data-filter');
      document.querySelectorAll('.menu-card').forEach(card=>{
        if(cat==='all' || card.dataset.cat===cat) card.classList.remove('hidden'); else card.classList.add('hidden');
      });
      filterBtns.forEach(b=>b.classList.remove('ring-2','ring-caramel'));
      btn.classList.add('ring-2','ring-caramel');
    });
  });

  // Contact form demo
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.innerText = 'Sending...';
      setTimeout(()=>{
        btn.innerText = 'Send Message';
        btn.disabled = false;
        // show success toast
        const toast = document.createElement('div');
        toast.className = 'fixed right-4 bottom-4 p-4 rounded shadow-lg bg-cream';
        toast.innerHTML = '<strong class="block">Message sent</strong><span class="small-muted">Thanks — we will reply soon!</span>';
        document.body.appendChild(toast);
        setTimeout(()=>toast.remove(), 4000);
        form.reset();
      }, 900);
    });
  }

  // Stats counter (about)
  const stats = document.querySelectorAll('.stat[data-target]');
  stats.forEach(el=>{
    const target = +el.dataset.target;
    let cur = 0;
    const step = Math.ceil(target/80);
    const fn = ()=>{
      cur += step;
      if(cur>target) cur=target;
      el.innerText = cur;
      if(cur<target) requestAnimationFrame(fn);
    }
    fn();
  });
});
