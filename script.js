// Mayuraj Ranawat — Portfolio
// Hero git log, About typing monitor, route line, mobile menu,
// active nav link and contact form.

var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hero terminal — a git log that keeps "arriving", like tailing commits.
// Starts pre-filled so it never looks empty on first paint.
(function(){
  var list = document.getElementById('git-log-lines');
  if(!list) return;

  var commits = [
    { hash:'a3f9c1', tag:'feat', msg:'add trackBy for large data tables' },
    { hash:'7b2e4d', tag:'fix', msg:'debounce search input with RxJS' },
    { hash:'d4f110', tag:'feat', msg:'integrate OAuth 2.0 on frontend' },
    { hash:'88ac3e', tag:'test', msg:'add Playwright coverage for checkout' },
    { hash:'f001de', tag:'refactor', msg:'extract shared table component' },
    { hash:'2c77ab', tag:'fix', msg:'prevent duplicate API calls on filter' },
    { hash:'9e14f2', tag:'feat', msg:'ship real-time dashboard updates' },
    { hash:'c51a07', tag:'feat', msg:'upgrade to Angular v22' }
  ];
  var maxLines = 7;
  var i = 0;

  function addLine(animate){
    var c = commits[i % commits.length];
    var line = document.createElement('div');
    line.className = 'log-line' + (animate ? '' : ' static');
    line.innerHTML = '<span class="hash">' + c.hash + '</span> <span class="tag-' + c.tag + '">' + c.tag + ':</span> ' + c.msg;
    list.appendChild(line);
    while(list.children.length > maxLines) list.removeChild(list.firstChild);
    i++;
  }

  for(var n = 0; n < 6; n++) addLine(false);
  if(reduceMotion) return;
  setInterval(function(){ addLine(true); }, 1600);
})();

// About monitor — types out a short Angular/RxJS snippet, then retypes.
(function(){
  var el = document.getElementById('typing-code');
  if(!el) return;

  var code = "@Component({\n  selector: 'app-dispatch-board'\n})\n\nconst dispatch$ = this.loads$.pipe(\n  debounceTime(300),\n  distinctUntilChanged()\n);\n\nthis.store.dispatch(loadShipments());\n// tracking deliveries in real time";

  if(reduceMotion){ el.textContent = code; return; }

  var i = 0;
  function tick(){
    el.textContent = code.slice(0, i);
    i++;
    if(i > code.length){
      setTimeout(function(){ i = 0; el.textContent = ''; setTimeout(tick, 500); }, 2200);
      return;
    }
    setTimeout(tick, 24);
  }
  tick();
})();

// Route line — fills with a blue→pink gradient as the page scrolls.
(function(){
  var track = document.getElementById('route-track');
  var progress = document.getElementById('route-progress');
  var marker = document.getElementById('route-marker');
  if(!track || !progress || !marker) return;

  function update(){
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    progress.style.height = (pct * 100) + '%';
    marker.style.top = (track.getBoundingClientRect().height * pct) + 'px';
    marker.style.background = pct > 0.66 ? 'var(--pink)' : 'var(--blue)';
  }
  update();
  window.addEventListener('scroll', update, { passive:true });
  window.addEventListener('resize', update);
})();

// Project screenshot gallery — tabs switch the image in the browser frame.
// Arrow keys move between tabs; auto-advances until the visitor interacts.
document.querySelectorAll('[data-gallery]').forEach(function(gallery){
  var tabs = Array.prototype.slice.call(gallery.querySelectorAll('.shot-tab'));
  var url = gallery.querySelector('[data-shot-url]');
  if(tabs.length < 2) return;
  var current = 0;
  var timer = null;

  function show(index, focus){
    current = (index + tabs.length) % tabs.length;
    tabs.forEach(function(tab, i){
      var on = i === current;
      var img = document.getElementById(tab.getAttribute('aria-controls'));
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
      if(img){
        img.classList.toggle('is-active', on);
        if(on && url) url.textContent = img.getAttribute('data-url') || '';
      }
    });
    if(focus) tabs[current].focus();
  }

  function stop(){ if(timer){ clearInterval(timer); timer = null; } }

  tabs.forEach(function(tab, i){
    tab.addEventListener('click', function(){ stop(); show(i); });
    tab.addEventListener('keydown', function(e){
      if(e.key === 'ArrowRight' || e.key === 'ArrowLeft'){
        e.preventDefault();
        stop();
        show(current + (e.key === 'ArrowRight' ? 1 : -1), true);
      }
    });
  });

  if(!reduceMotion && 'IntersectionObserver' in window){
    new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting && timer === null && !gallery.dataset.touched){
          timer = setInterval(function(){ show(current + 1); }, 4500);
        } else if(!entry.isIntersecting){
          stop();
        }
      });
    }, { threshold:0.4 }).observe(gallery);
    gallery.addEventListener('pointerdown', function(){ gallery.dataset.touched = '1'; stop(); });
  }
});

// Mobile nav — hamburger toggle. Closes on link click, Escape, or a tap outside.
(function(){
  var toggle = document.getElementById('nav-toggle');
  var links = document.getElementById('nav-links');
  if(!toggle || !links) return;

  function setOpen(open){
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  toggle.addEventListener('click', function(e){
    e.stopPropagation();
    setOpen(!links.classList.contains('open'));
  });
  links.addEventListener('click', function(e){
    if(e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', function(e){
    if(links.classList.contains('open') && !e.target.closest('.nav')) setOpen(false);
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && links.classList.contains('open')){
      setOpen(false);
      toggle.focus();
    }
  });
})();

// Active nav link — highlights the section currently in view.
(function(){
  if(!('IntersectionObserver' in window)) return;
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var map = {};
  navLinks.forEach(function(link){
    var sec = document.querySelector(link.getAttribute('href'));
    if(sec) map[sec.id] = link;
  });

  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(!entry.isIntersecting) return;
      navLinks.forEach(function(l){ l.classList.remove('active'); });
      var link = map[entry.target.id];
      if(link) link.classList.add('active');
    });
  }, { rootMargin:'-45% 0px -50% 0px' });

  Object.keys(map).forEach(function(id){ io.observe(document.getElementById(id)); });
})();

// Contact form — submits to Formspree via fetch and shows an inline status.
(function(){
  var form = document.getElementById('contact-form');
  if(!form) return;
  var status = document.getElementById('cf-status');
  var submitBtn = document.getElementById('cf-submit');

  form.addEventListener('submit', function(e){
    e.preventDefault();
    submitBtn.disabled = true;
    status.textContent = 'Sending…';
    status.className = 'form-status';

    fetch(form.action, {
      method:'POST',
      body:new FormData(form),
      headers:{ 'Accept':'application/json' }
    }).then(function(response){
      if(response.ok){
        status.textContent = "Thanks — your message is in. I'll reply soon.";
        status.className = 'form-status success';
        form.reset();
      } else {
        status.textContent = 'Something went wrong — please email me directly instead.';
        status.className = 'form-status error';
      }
    }).catch(function(){
      status.textContent = "Couldn't send — please email me directly instead.";
      status.className = 'form-status error';
    }).finally(function(){
      submitBtn.disabled = false;
    });
  });
})();
