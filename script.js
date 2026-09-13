  // Cursor-reactive hero glow — follows the mouse subtly, pausing its
  // own idle float animation while actively tracked.
  (function(){
    var hero = document.getElementById('hero');
    var glow = hero ? hero.querySelector('.hero-glow') : null;
    if(!hero || !glow) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if(reduceMotion || !finePointer) return;

    hero.addEventListener('mousemove', function(e){
      var rect = hero.getBoundingClientRect();
      var relX = (e.clientX - rect.left) / rect.width - 0.5;
      var relY = (e.clientY - rect.top) / rect.height - 0.5;
      glow.style.animationPlayState = 'paused';
      glow.style.transform = 'translate(' + (relX * 50) + 'px, ' + (relY * 50) + 'px)';
    });

    hero.addEventListener('mouseleave', function(){
      glow.style.transform = '';
      glow.style.animationPlayState = 'running';
    });
  })();

  // Back to top — appears once the hero has scrolled out of view.
  (function(){
    var btn = document.getElementById('back-to-top');
    if(!btn) return;
    var threshold = window.innerHeight * 0.8;

    function update(){
      if(window.scrollY > threshold){
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }
    update();
    window.addEventListener('scroll', update, { passive:true });

    btn.addEventListener('click', function(){
      window.scrollTo({ top:0, behavior:'smooth' });
    });
  })();

  // Hero terminal — a git log that keeps "arriving" and auto-scrolls,
  // like a real terminal tailing commits. Loops through a fixed list.
  (function(){
    var container = document.getElementById('git-log-body');
    var list = document.getElementById('git-log-lines');
    if(!container || !list) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var commits = [
      { hash:'a3f9c1', tag:'feat', msg:'add trackBy for large data tables' },
      { hash:'7b2e4d', tag:'fix', msg:'debounce search input with RxJS' },
      { hash:'c91a08', tag:'chore', msg:'upgrade Angular v13 → v22' },
      { hash:'d4f110', tag:'feat', msg:'integrate OAuth 2.0 on frontend' },
      { hash:'88ac3e', tag:'test', msg:'add Playwright coverage for checkout' },
      { hash:'f001de', tag:'refactor', msg:'extract shared table component' },
      { hash:'2c77ab', tag:'fix', msg:'prevent duplicate API calls on filter' },
      { hash:'9e14f2', tag:'feat', msg:'ship real-time dashboard updates' }
    ];

    function renderLine(commit){
      var line = document.createElement('div');
      line.className = 'log-line';
      line.innerHTML = '<span class="hash">' + commit.hash + '</span> ' +
        '<span class="tag-' + commit.tag + '">' + commit.tag + ':</span> ' + commit.msg;
      return line;
    }

    if(reduceMotion){
      commits.forEach(function(c){ list.appendChild(renderLine(c)); });
      var staticCursorLine = document.createElement('div');
      staticCursorLine.className = 'log-line';
      staticCursorLine.innerHTML = '<span class="log-cursor"></span>';
      list.appendChild(staticCursorLine);
      return;
    }

    var i = 0;
    var maxLines = 7;

    function addNext(){
      var line = renderLine(commits[i % commits.length]);
      list.appendChild(line);
      i++;

      while(list.children.length > maxLines){
        list.removeChild(list.firstChild);
      }

      container.scrollTop = container.scrollHeight;
      setTimeout(addNext, 1500);
    }
    addNext();
  })();

  // Typing code loop — types out a short Angular/RxJS snippet inside the
  // monitor sketch on About, then clears and retypes. Skips animation
  // for users who've asked for reduced motion.
  (function(){
    var el = document.getElementById('typing-code');
    if(!el) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var code = "@Component({\n  selector: 'app-dispatch-board'\n})\n\nconst dispatch$ = this.loads$.pipe(\n  debounceTime(300),\n  distinctUntilChanged()\n);\n\nthis.store.dispatch(loadShipments());\n// tracking deliveries in real time";

    if(reduceMotion){
      el.textContent = code;
      return;
    }

    var i = 0;
    var typing = true;

    function tick(){
      if(typing){
        el.textContent = code.slice(0, i);
        i++;
        if(i > code.length){
          typing = false;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 22);
      } else {
        el.textContent = '';
        i = 0;
        typing = true;
        setTimeout(tick, 500);
      }
    }
    tick();
  })();

  // Contact form — submits to Formspree via fetch so the page never
  // navigates away; shows an inline status message instead.
  (function(){
    var form = document.getElementById('contact-form');
    if(!form) return;
    var status = document.getElementById('cf-status');
    var submitBtn = document.getElementById('cf-submit');

    form.addEventListener('submit', function(e){
      e.preventDefault();

      if(form.action.indexOf('YOUR_FORM_ID') !== -1){
        status.textContent = 'Form not connected yet — add your Formspree form ID in the HTML.';
        status.className = 'form-status error';
        return;
      }

      submitBtn.disabled = true;
      status.textContent = 'Sending…';
      status.className = 'form-status';

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(function(response){
        if(response.ok){
          status.textContent = "Thanks — your message is in. I'll reply soon.";
          status.className = 'form-status success';
          form.reset();
        } else {
          status.textContent = "Something went wrong — please email me directly instead.";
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

  // In-page navigation — handled manually so preview/sandboxed viewers
  // don't treat same-page anchor links as external navigation.
  (function(){
    var links = document.querySelectorAll('a[href^="#"]');
    links.forEach(function(link){
      link.addEventListener('click', function(e){
        var targetId = link.getAttribute('href');
        if(targetId.length < 2) return;
        var target = document.querySelector(targetId);
        if(!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior:'smooth', block:'start' });
      });
    });
  })();

  // Route progress — the vertical line fills as the page scrolls, marker travels with it.
  (function(){
    var progress = document.getElementById('route-progress');
    var marker = document.getElementById('route-marker');
    var track = document.getElementById('route-track');
    if(!progress || !marker || !track) return;

    function update(){
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      progress.style.height = (pct * 100) + '%';
      var trackRect = track.getBoundingClientRect();
      marker.style.top = (trackRect.top + trackRect.height * pct) + 'px';
      marker.style.background = pct > 0.66 ? 'var(--pink)' : 'var(--blue)';
    }
    update();
    window.addEventListener('scroll', update, { passive:true });
    window.addEventListener('resize', update);
  })();

  // Scroll spy — highlights the nav link for whichever section is in view.
  (function(){
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
    var sections = navLinks.map(function(link){
      return document.querySelector(link.getAttribute('href'));
    }).filter(Boolean);
    if(!sections.length || !('IntersectionObserver' in window)) return;

    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        var id = '#' + entry.target.id;
        var link = navLinks.find(function(l){ return l.getAttribute('href') === id; });
        if(!link) return;
        if(entry.isIntersecting){
          navLinks.forEach(function(l){ l.classList.remove('active'); });
          link.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function(sec){ io.observe(sec); });
  })();

  // Scroll reveal — sections fade up once as they enter view.
  (function(){
    var items = document.querySelectorAll('.reveal');
    if(!('IntersectionObserver' in window)){
      items.forEach(function(el){ el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function(el){ io.observe(el); });
  })();
