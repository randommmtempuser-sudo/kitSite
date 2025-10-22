(function(){
  const track = document.querySelector('[data-infinite-track]');
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', ()=>{
    if(preloader){ preloader.classList.add('hidden'); }
  });

  if(!track) return;


  const partnerFiles = [
    'ats_logo.png','byd_logo.png','chery_logo.png','dastras_logo.png','dit_logo.png','dusti_logo.png',
    'evar_logo.png','gen_logo.png','hirad_logo.png','honaiMan_logo.png','jac_logo.png','jysk_logo.png',
    'kano_logo.png','madad_logo.png','mdis_logo.png','medci_logo.png','salomat_logo.png','tajMotors_logo.png'
  ];
  const toLabel = (file) => file.replace(/[_-]logo/i,'').replace(/\.(png|jpg|jpeg|webp)$/i,'').replace(/[_-]+/g,' ').replace(/\b([a-z])/g,(m,c)=>c.toUpperCase());
  track.innerHTML = '';
  partnerFiles.forEach(file => {
    const slide = document.createElement('div');
    slide.className = 'slide';
    const img = document.createElement('img');
    img.src = `assets/partners/${file}`;
    img.alt = toLabel(file);
    img.width = 140; img.height = 60; img.loading = 'lazy'; img.decoding = 'async';
    slide.appendChild(img);
    track.appendChild(slide);
  });

  const originalSlides = Array.from(track.children);
  if(originalSlides.length === 0) return;

  const targetRepeats = 1; 
  for(let r=0; r<targetRepeats; r++){
    originalSlides.forEach(s=> track.appendChild(s.cloneNode(true)));
  }

  const computeDuration = () => {
    const cs = getComputedStyle(track);
    const gapStr = cs.gap || cs.columnGap || '0px';
    const gap = parseFloat(gapStr) || 0;
    const loopWidth = originalSlides.reduce((w, el, i) => w + el.getBoundingClientRect().width + (i < originalSlides.length - 1 ? gap : 0), 0);
    track.style.setProperty('--marquee-loop', loopWidth + 'px');
    const pxPerSec = 50; // speed in pixels per second
    const duration = Math.max(6, Math.round(loopWidth / pxPerSec));
    track.style.setProperty('--marquee-duration', duration + 's');
  };

  window.addEventListener('load', computeDuration);
  window.addEventListener('resize', () => { clearTimeout(window.__marq); window.__marq=setTimeout(computeDuration,150);});

  const counters = document.querySelectorAll('[data-counter]');
  if(counters.length){
    const startCounting = (el) => {
      const target = parseInt(el.getAttribute('data-to')||'0',10);
      const suffix = el.getAttribute('data-suffix')||'';
      const durationMs = 1400;
      const start = performance.now();
      const step = (now)=>{
        const p = Math.min(1,(now-start)/durationMs);
        const value = Math.floor(target * (p*p*(3-2*p))); 
        el.textContent = value + suffix;
        if(p<1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ startCounting(e.target); io.unobserve(e.target);} });
    },{threshold:0.6});
    counters.forEach(c=> io.observe(c));
  }

  const updateMouse = (e) => {
    const x = e.clientX; const y = e.clientY;
    document.body.style.setProperty('--mx', x + 'px');
    document.body.style.setProperty('--my', y + 'px');
  };
  window.addEventListener('mousemove', updateMouse, { passive: true });
})();
