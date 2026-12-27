class TimerT5V26B1 {
    cS='.section-5-26-1';
    pS={h:'[data-timer-part="hours"]',m:'[data-timer-part="minutes"]',s:'[data-timer-part="seconds"]'};
    t={s:null,e:null};
    p={h:null,m:null,s:null};
    constructor(){
      this.c = document.querySelector(this.cS);
      Object.keys(this.pS).map((p, i)=>{this.p[p]=this.c.querySelector(this.pS[p]);});
      this.sCT();
      this.co();
    }
    sCT(){
      this.t.s=new Date;
      this.t.e=new Date;
      this.t.e.setHours(23);
      this.t.e.setMinutes(59);
      this.t.e.setSeconds(59);
    }
    co(){
      this.iI = setInterval(this.pr.bind(this), 1000);
    }
    pr(){
      this.t.s=new Date;
      if(this.t.s.getTime()>=this.t.e.getTime()){this.t.e.setDate(this.t.e.getDate()+1);}
      let s=Math.floor((this.t.e.getTime()-this.t.s.getTime())/1000);
      let h=Math.floor(s/3600);
      s-=h*3600;
      let m=Math.floor(s/60);
      s-=m*60;
      let vS=s>9?`${s}`:`0${s}`;
      let vM=m>9?`${m}`:`0${m}`;
      let vH=h>9?`${h}`:`0${h}`;
      if(this.p.s.firstElementChild.innerText!==vS[0]){this.p.s.firstElementChild.innerText=vS[0];}
      if(this.p.s.lastElementChild.innerText!==vS[1]){this.p.s.lastElementChild.innerText=vS[1];}
      if(this.p.m.firstElementChild.innerText!==vM[0]){this.p.m.firstElementChild.innerText=vM[0];}
      if(this.p.m.lastElementChild.innerText!==vM[1]){this.p.m.lastElementChild.innerText=vM[1];}
      if(this.p.h.firstElementChild.innerText!==vH[0]){this.p.h.firstElementChild.innerText=vH[0];}
      if(this.p.h.lastElementChild.innerText!==vH[1]){this.p.h.lastElementChild.innerText=vH[1];}
    }
  }

  const timerT5V26B1 = new TimerT5V26B1();   // Order form: the quantity field - digits only, 1..99, the -/+ buttons
(function () {
  var section = document.querySelector('.section-6-29-4');
  if (!section) { return; }

  function clamp(value) {
    var n = parseInt(String(value).replace(/\D+/g, ''), 10);
    return isNaN(n) ? 1 : Math.min(99, Math.max(1, n));
  }

  section.querySelectorAll('[data-quantity]').forEach(function (el) {
    var input = el.querySelector('input');
    if (!input || input.getAttribute('data-ready')) { return; }
    input.setAttribute('data-ready', '1');

    el.querySelectorAll('[data-step]').forEach(function (button) {
      button.addEventListener('click', function (e) {
        e.preventDefault();
        input.value = clamp(clamp(input.value) + parseInt(button.getAttribute('data-step'), 10));
      });
    });
    input.addEventListener('input', function () {
      var digits = input.value.replace(/\D+/g, '').slice(0, 2);
      if (digits !== input.value) { input.value = digits; }
    });
    input.addEventListener('blur', function () {
      input.value = clamp(input.value);
    });
  });
})();

/* "How to contact you?" - the buttons of the order forms (set by the form's
   gear in the editor). Shared: identical text in every order form variant's
   script, a guarded singleton (safe twice on one page and in an editor's
   frame). A click picks one (a second click - none); the picked one's
   data-prefix starts the order's comment: "[<prefix>] <comment>", 500
   characters at most. A form sent natively gets it as its "comment" for the
   time of the submit; the cart's script asks for it (compose / clear). The
   picked button takes the colours of its form's order button. The
   catalogue's order popups get a copy of its <template data-ew-contact-tpl>. */
window.EWContact = window.EWContact || (function () {
  var d = document;

  function group(scope) {
    return scope && scope.querySelector ? scope.querySelector('[data-ew-contact]') : null;
  }

  function shown(el) {
    return !!el && window.getComputedStyle(el).display !== 'none';
  }

  // The picked button of a form (none when the settings hide it)
  function picked(scope) {
    var g = group(scope);
    var b = g ? g.querySelector('button[data-m][aria-pressed="true"]') : null;
    return b && shown(g) && shown(b) ? b : null;
  }

  function compose(scope, text) {
    var b = picked(scope);
    text = String(text == null ? '' : text).trim();
    if (!b) { return text; }
    var prefix = String(b.getAttribute('data-prefix') || b.textContent || '').trim();
    return ('[' + prefix + ']' + (text ? ' ' + text : '')).slice(0, 500);
  }

  function reset(g) {
    var buttons = g ? g.querySelectorAll('button[data-m]') : [];
    for (var i = 0; i < buttons.length; i++) { buttons[i].setAttribute('aria-pressed', 'false'); }
  }

  function clear(scope) {
    reset(group(scope));
  }

  // The colours of the form's order button (its own colours set in the editor too)
  function paint(g) {
    var box = g.closest('form, [data-cart-panel]');
    var order = box ? box.querySelector('button[type="submit"], [data-cart-order]') : null;
    if (!order) { return; }
    var style = window.getComputedStyle(order);
    var bg = style.backgroundColor || '';
    if (!bg || bg === 'transparent' || /^rgba\(.*,\s*0\)$/.test(bg)) { return; }
    g.style.setProperty('--ew-on-bg', bg);
    g.style.setProperty('--ew-on-fg', style.color);
  }

  d.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-ew-contact] button[data-m]') : null;
    if (!b) { return; }
    e.preventDefault();
    var g = b.closest('[data-ew-contact]');
    var on = b.getAttribute('aria-pressed') !== 'true';
    reset(g);
    paint(g);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });

  // A form sent natively: its comment with the choice, for the time of the
  // submit (the form data is taken right after this event)
  d.addEventListener('submit', function (e) {
    var f = e.target;
    var b = f && f.querySelector ? picked(f) : null;
    if (e.defaultPrevented || !b) { return; }
    var area = f.querySelector('textarea[name="comment"]');
    var field = d.createElement('input');
    field.type = 'hidden';
    field.name = 'comment';
    field.value = compose(f, area ? area.value : '');
    f.appendChild(field);
    if (area) { area.removeAttribute('name'); }
    setTimeout(function () {
      if (area) { area.setAttribute('name', 'comment'); }
      if (field.parentNode) { field.parentNode.removeChild(field); }
    }, 0);
  });

  // The catalogue: every product's order form gets the block's buttons (not
  // in the editor - data-editable: its frame's markup is the editor's own)
  function fill() {
    var templates = d.querySelectorAll('template[data-ew-contact-tpl]');
    for (var i = 0; i < templates.length; i++) {
      var t = templates[i];
      var source = t.content && t.content.firstElementChild ? t.content.firstElementChild : null;
      var section = t.parentNode;
      var forms = section && source && !section.querySelector('[data-editable]') ? section.querySelectorAll('aside[data-product-form] form') : [];
      for (var j = 0; j < forms.length; j++) {
        var phone = forms[j].querySelector('input[name="phone"]');
        var box = phone ? phone.closest('fieldset') : null;
        if (box && !group(forms[j])) { box.appendChild(source.cloneNode(true)); }
      }
    }
  }
  if (d.readyState === 'loading') { d.addEventListener('DOMContentLoaded', fill); }
  else { fill(); }

  return { compose: compose, clear: clear, fill: fill };
})();  document.addEventListener('DOMContentLoaded',()=>{
    function iV12V48B6(){
      const s='.section12V48B6 video';
      let vs=document.querySelectorAll(s);
      if(vs){
        vs.forEach((v,i)=>{
          v.load();
          v.play().catch((er)=>{
            console.log(er);
            v.controls=true;
          });
        });
      }  document.removeEventListener('scroll',iV12V48B6);
    }
    if(!navigator.getAutoplayPolicy){
      document.addEventListener('scroll',iV12V48B6);
    }
  }); class SliderT15V52B7 {
    cS='.section-15-52-7 > div:last-of-type';
    wS='[data-slider]';
    sS='[data-slide]';
    hC='hidden';
    aC='animation';
    cur=0;
    sW=null;
    arA='data-slide-arrow';
    eS='[data-editable]';
    constructor(){
      this.cS=`${this.cS}`;
      this.c = document.querySelector(this.cS);
      this.w = this.c.querySelector(this.wS);
      this.iA();
      if(this.c.querySelectorAll(this.eS)){
        setInterval(this.rR.bind(this),5000);
      }
    }

    iA(){
      let s=this.w.querySelectorAll(this.sS);
      let ar=this.c.querySelectorAll(`[${this.arA}]`);

      if(s.length>1){
        this.sW=s[0].clientWidth;
        this.pC();
        ar.forEach((arEl,j)=>{
          arEl.addEventListener('click', this.pA.bind(this));
        });
      } else {
        ar.forEach((arEl,j)=>{
          arEl.remove();
        });
      }
      this.w.addEventListener('scroll', this.dbnc(this.pSlS.bind(this)));
      this.rR();
    }

    pC(){
      let s=this.w.querySelectorAll(this.sS);
      if(s.length>1){
        this.w.scroll({behavior:'smooth',left:this.cur*this.sW})
      }
    }

    dbnc(cb, ms=100){
      this.t = null;
      function dbncT(){
        this.t && clearTimeout(this.t);
        this.t = setTimeout(cb, ms);
      }
      return dbncT.bind(this);
    }

    pSlS(e){
      let off = this.w.scrollLeft;
      let offM = this.w.scrollWidth;
      this.cur = (Math.floor((offM - off) / this.sW) === 1) ? Math.floor(offM / this.sW) - 1 : Math.round(off / this.sW);
      this.rR();
    }

    pA(e){
      let el=e.currentTarget;
      let at=el.getAttribute(this.arA);
      let nP=this.cur;
      let s=this.w.querySelectorAll(this.sS);
      if(s.length>1){
        if(at==='left' && this.cur>0){
          nP = this.cur-1;
        } else if(at==='right' && this.cur<(s.length-1)){
          nP = this.cur+1;
        }

        if(nP!==this.cur){
          this.cur=nP;
          this.pC();
          this.rR();
        }
      }
    }

    rR(){
      let s=this.w.querySelectorAll(this.sS);
      let ar=this.c.querySelectorAll(`[${this.arA}]`);
      if(Array.isArray(ar)){
        if(ar.length > 0){
          if(this.cur===0){
            ar[0].setAttribute('disabled',true);
          } else {
            ar[0].removeAttribute('disabled');
          }
        }
        if(ar.length > 1){
          if(this.cur===(s.length-1)){
            ar[1].setAttribute('disabled',true);
          } else {
            ar[1].removeAttribute('disabled');
          }
        }
      }
    }
  }

  const sliderT15V52B7 = new SliderT15V52B7();  document.addEventListener('DOMContentLoaded',(g)=>{
    const bT6V27B9=document.querySelector(".section-6-27-9 > button");
    const fT6V27B9=document.querySelector("section > form:last-of-type");
    if(bT6V27B9 && fT6V27B9){bT6V27B9.addEventListener('click',(e)=>{e.preventDefault();fT6V27B9.scrollIntoView({behavior: "smooth"});})}
  });   document.addEventListener('DOMContentLoaded',(g)=>{
    const bT6V27B12=document.querySelector(".section-6-27-12 > button");
    const fT6V27B12=document.querySelector("section > form:last-of-type");
    if(bT6V27B12 && fT6V27B12){bT6V27B12.addEventListener('click',(e)=>{e.preventDefault();fT6V27B12.scrollIntoView({behavior: "smooth"});})}
  }); // Reviews
  class ReviewsT13V47B13 {
    cS='.section-13-47-13';
    alS='span[data-slider-arrow="left"]';
    arS='span[data-slider-arrow="right"]';
    wS='[data-slider]';
    sS='[data-slide]';
    hC='hidden';
    aC='animation';
    constructor(){
      this.c = document.querySelector(this.cS);
      this.al = this.c.querySelector(this.alS);
      this.ar = this.c.querySelector(this.arS);
      this.w = this.c.querySelector(this.wS);
      this.al.addEventListener('click', this.alC.bind(this));
      this.ar.addEventListener('click', this.arC.bind(this));
    }

    alC(){
      let s=this.w.querySelectorAll(this.sS);
      if(s.length>1){
        let sI=-1;
        s.forEach((el,i)=>{
          if(el.classList.contains(this.hC)){sI=i;}
          el.classList.remove(this.aC);
        });
        if(sI===-1){
          s.forEach((el,i)=>{
            if(i!==(s.length-1)){
              el.classList.add(this.hC);
            } else {
              el.classList.add(this.aC);
              setTimeout(() => {
                el.classList.remove(this.aC);
              }, 500);
            }
          });
        } else {
          s.forEach((el,i)=>{
            if(i<(sI)){
              if(!el.classList.contains(this.hC)){
                el.classList.add(this.hC);
              }
            } else {
              el.classList.remove(this.hC);
              el.classList.add(this.aC);
              setTimeout(() => {
                el.classList.remove(this.aC);
              }, 500);
            }
          });
        }

      }
    }

    arC(){
      let s=this.w.querySelectorAll(this.sS);
      if(s.length>1){
        let sI=-1;
        s.forEach((el,i)=>{
          if(el.classList.contains(this.hC)){sI=i;}
          el.classList.remove(this.aC);
        });
        /*console.log('slider index', sI);*/
        if((sI+1)===(s.length-1)){
          s.forEach((el,i)=>{
            el.classList.remove(this.hC);
            el.classList.add(this.aC);
            setTimeout(() => {
              el.classList.remove(this.aC);
            }, 500);
          });
        } else {
          s.forEach((el,i)=>{
            if(i<=(sI+1)){
              if(!el.classList.contains(this.hC)){
                el.classList.add(this.hC);
              }
            } else {
              el.classList.remove(this.hC);
              el.classList.add(this.aC);
              setTimeout(() => {
                el.classList.remove(this.aC);
              }, 500);
            }
          });
        }

      }
    }

  }

  const reviewsT13V47B13 = new ReviewsT13V47B13();   // Order form: the quantity field - digits only, 1..99, the -/+ buttons
(function () {
  var section = document.querySelector('.section-6-29-16');
  if (!section) { return; }

  function clamp(value) {
    var n = parseInt(String(value).replace(/\D+/g, ''), 10);
    return isNaN(n) ? 1 : Math.min(99, Math.max(1, n));
  }

  section.querySelectorAll('[data-quantity]').forEach(function (el) {
    var input = el.querySelector('input');
    if (!input || input.getAttribute('data-ready')) { return; }
    input.setAttribute('data-ready', '1');

    el.querySelectorAll('[data-step]').forEach(function (button) {
      button.addEventListener('click', function (e) {
        e.preventDefault();
        input.value = clamp(clamp(input.value) + parseInt(button.getAttribute('data-step'), 10));
      });
    });
    input.addEventListener('input', function () {
      var digits = input.value.replace(/\D+/g, '').slice(0, 2);
      if (digits !== input.value) { input.value = digits; }
    });
    input.addEventListener('blur', function () {
      input.value = clamp(input.value);
    });
  });
})();

/* "How to contact you?" - the buttons of the order forms (set by the form's
   gear in the editor). Shared: identical text in every order form variant's
   script, a guarded singleton (safe twice on one page and in an editor's
   frame). A click picks one (a second click - none); the picked one's
   data-prefix starts the order's comment: "[<prefix>] <comment>", 500
   characters at most. A form sent natively gets it as its "comment" for the
   time of the submit; the cart's script asks for it (compose / clear). The
   picked button takes the colours of its form's order button. The
   catalogue's order popups get a copy of its <template data-ew-contact-tpl>. */
window.EWContact = window.EWContact || (function () {
  var d = document;

  function group(scope) {
    return scope && scope.querySelector ? scope.querySelector('[data-ew-contact]') : null;
  }

  function shown(el) {
    return !!el && window.getComputedStyle(el).display !== 'none';
  }

  // The picked button of a form (none when the settings hide it)
  function picked(scope) {
    var g = group(scope);
    var b = g ? g.querySelector('button[data-m][aria-pressed="true"]') : null;
    return b && shown(g) && shown(b) ? b : null;
  }

  function compose(scope, text) {
    var b = picked(scope);
    text = String(text == null ? '' : text).trim();
    if (!b) { return text; }
    var prefix = String(b.getAttribute('data-prefix') || b.textContent || '').trim();
    return ('[' + prefix + ']' + (text ? ' ' + text : '')).slice(0, 500);
  }

  function reset(g) {
    var buttons = g ? g.querySelectorAll('button[data-m]') : [];
    for (var i = 0; i < buttons.length; i++) { buttons[i].setAttribute('aria-pressed', 'false'); }
  }

  function clear(scope) {
    reset(group(scope));
  }

  // The colours of the form's order button (its own colours set in the editor too)
  function paint(g) {
    var box = g.closest('form, [data-cart-panel]');
    var order = box ? box.querySelector('button[type="submit"], [data-cart-order]') : null;
    if (!order) { return; }
    var style = window.getComputedStyle(order);
    var bg = style.backgroundColor || '';
    if (!bg || bg === 'transparent' || /^rgba\(.*,\s*0\)$/.test(bg)) { return; }
    g.style.setProperty('--ew-on-bg', bg);
    g.style.setProperty('--ew-on-fg', style.color);
  }

  d.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-ew-contact] button[data-m]') : null;
    if (!b) { return; }
    e.preventDefault();
    var g = b.closest('[data-ew-contact]');
    var on = b.getAttribute('aria-pressed') !== 'true';
    reset(g);
    paint(g);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });

  // A form sent natively: its comment with the choice, for the time of the
  // submit (the form data is taken right after this event)
  d.addEventListener('submit', function (e) {
    var f = e.target;
    var b = f && f.querySelector ? picked(f) : null;
    if (e.defaultPrevented || !b) { return; }
    var area = f.querySelector('textarea[name="comment"]');
    var field = d.createElement('input');
    field.type = 'hidden';
    field.name = 'comment';
    field.value = compose(f, area ? area.value : '');
    f.appendChild(field);
    if (area) { area.removeAttribute('name'); }
    setTimeout(function () {
      if (area) { area.setAttribute('name', 'comment'); }
      if (field.parentNode) { field.parentNode.removeChild(field); }
    }, 0);
  });

  // The catalogue: every product's order form gets the block's buttons (not
  // in the editor - data-editable: its frame's markup is the editor's own)
  function fill() {
    var templates = d.querySelectorAll('template[data-ew-contact-tpl]');
    for (var i = 0; i < templates.length; i++) {
      var t = templates[i];
      var source = t.content && t.content.firstElementChild ? t.content.firstElementChild : null;
      var section = t.parentNode;
      var forms = section && source && !section.querySelector('[data-editable]') ? section.querySelectorAll('aside[data-product-form] form') : [];
      for (var j = 0; j < forms.length; j++) {
        var phone = forms[j].querySelector('input[name="phone"]');
        var box = phone ? phone.closest('fieldset') : null;
        if (box && !group(forms[j])) { box.appendChild(source.cloneNode(true)); }
      }
    }
  }
  if (d.readyState === 'loading') { d.addEventListener('DOMContentLoaded', fill); }
  else { fill(); }

  return { compose: compose, clear: clear, fill: fill };
})(); // Catalogue
  class CatalogueT14V49B17 {
    cS='.section-14-49-17';
    pS='[data-product]';
    constructor(){
      this.c = document.querySelector(this.cS);
      this.p = this.c.querySelectorAll(this.pS);

      this.pO = [];
      if(this.p.length>0){
        this.p.forEach((p,i) => {
          this.pO.push(
            new ProductT14V49B17(i+1)
          );
        });
      }
    }
  }

  // Product
  class ProductT14V49B17 {
    cS='.section-14-49-17 > div > div:nth-of-type';
    pS='[data-slider-points]';
    pElA='data-index';
    pElCA='active';
    wS='[data-slider]';
    sS='[data-slide]';
    hC='hidden';
    aC='animation';
    cC='collapsed';
    bcS='div:last-of-type > button:first-of-type';
    bc4S='div:nth-of-type(4)';
    bc5S='div:nth-of-type(5)';
    mS='aside[data-product-form]';
    xS='form > span:last-of-type';
    nPBl=false;
    bmS='div:last-of-type > button:last-of-type';
    vS='form[data-variations]';
    vC='variant';
    constructor(index){
      this.cS=`${this.cS}(${index})`;
      this.c = document.querySelector(this.cS);
      this.p = this.c.querySelector(this.pS);
      this.w = this.c.querySelector(this.wS);
      this.iP();
      this.iBc();
      this.iM();
      this.iSc();
      this.iV();
    }

    // Variations and the quantity are picked right on the card; the order form
    // gets them as hidden fields (+ a text summary under the price), the
    // leading (first) variation's option sets the card's and the form's price
    // and the card's photo, the form shows the price x quantity
    iV(){
      this.vf = this.c.querySelector(`${this.cS} > ${this.vS}`);
      if(!this.vf){
        return;
      }
      this.f = this.m ? this.m.querySelector('form') : null;
      this.ps = this.c.querySelectorAll(`${this.cS} > div:nth-of-type(3) > aside > span`);
      this.vf.addEventListener('submit', (e) => e.preventDefault());
      this.vf.addEventListener('change', this.aV.bind(this));
      this.iQ();
      this.aV();
    }

    // Quantity: digits only, 1..99, the -/+ buttons
    qC(value){
      const n = parseInt(String(value).replace(/\D+/g, ''), 10);
      return isNaN(n) ? 1 : Math.min(99, Math.max(1, n));
    }

    iQ(){
      const q = this.vf.querySelector('[data-quantity]');
      this.qI = q ? q.querySelector('input') : null;
      if(!this.qI){
        return;
      }
      q.querySelectorAll('[data-step]').forEach((b) => {
        b.addEventListener('click', (e) => {
          e.preventDefault();
          this.qI.value = this.qC(this.qC(this.qI.value) + parseInt(b.getAttribute('data-step'), 10));
          this.aV();
        });
      });
      this.qI.addEventListener('input', () => {
        const d = this.qI.value.replace(/\D+/g, '').slice(0, 2);
        if(d !== this.qI.value){
          this.qI.value = d;
        }
        if(d !== ''){
          this.aV();
        }
      });
      this.qI.addEventListener('blur', () => {
        this.qI.value = this.qC(this.qI.value);
        this.aV();
      });
    }

    aV(){
      const g = this.vf.querySelectorAll('[data-variation]');
      const v = [];
      g.forEach((d) => {
        const n = d.querySelector('input[name$="[name]"]');
        const r = d.querySelector('input[type="radio"]:checked');
        if(n && r){
          v.push({n: n.name, nV: n.value, o: r.name, oV: r.value});
        }
      });

      const r0 = g.length ? g[0].querySelector('input[type="radio"]:checked') : null;
      const l = r0 ? r0.parentNode : null;
      const cur = this.c.getAttribute('data-currency') || '';
      let pr = l ? l.getAttribute('data-price') : '';
      if(pr){
        if(this.ps.length > 1){
          this.ps[0].textContent = `${l.getAttribute('data-price-old') || ''} ${cur}`;
          this.ps[1].textContent = `${pr} ${cur}`;
        }
        const pI = this.f ? this.f.querySelector('input[name="price"]') : null;
        if(pI){
          pI.value = pr;
        }
      } else {
        pr = this.c.getAttribute('data-price') || '';
      }
      if(g.length){
        this.sI(l ? l.getAttribute('data-image') : '');
      }

      // The order form's price: "2 × 1250 ₴ = 2500 ₴" for more than one item
      const q = this.qI ? this.qC(this.qI.value) : 1;
      const qH = this.f ? this.f.querySelector('input[name="quantity"]') : null;
      if(qH){
        qH.value = q;
      }
      const pT = this.f ? this.f.querySelector('p[data-order-price]') : null;
      if(pT && pr){
        const t = Math.round(parseFloat(pr) * q * 100) / 100;
        pT.textContent = q > 1 ? `${q} × ${pr} ${cur} = ${t} ${cur}` : `${pr} ${cur}`;
      }

      if(this.f){
        this.f.querySelectorAll('input[data-variation-value]').forEach((el) => el.remove());
        v.forEach((x) => {
          [[x.n, x.nV], [x.o, x.oV]].forEach(([name, value]) => {
            const i = document.createElement('input');
            i.type = 'hidden';
            i.name = name;
            i.value = value;
            i.setAttribute('data-variation-value', '');
            this.f.appendChild(i);
          });
        });
        const s = this.f.querySelector('p[data-variations-summary]');
        if(s){
          s.textContent = v.map((x) => `${x.nV}: ${x.oV}`).join(', ');
        }
      }
    }

    // Shows the option's own photo instead of the product photos ('' - back to them)
    sI(u){
      let o = this.w.querySelector('[data-slide-option]');
      if(!u){
        if(o){
          o.remove();
        }
        this.w.classList.remove(this.vC);
        return;
      }
      if(!o){
        o = document.createElement('div');
        o.setAttribute('data-slide-option', '');
        o.appendChild(document.createElement('img'));
        this.w.appendChild(o);
      }
      const img = o.querySelector('img');
      if(img.getAttribute('src') !== u){
        img.setAttribute('src', u);
        img.setAttribute('alt', '');
        o.classList.add(this.aC);
        setTimeout(() => {
          o.classList.remove(this.aC);
        }, 500);
      }
      this.w.classList.add(this.vC);
    }

    iP(){
      let s=this.w.querySelectorAll(this.sS);
      if(s.length>1){
        s.forEach((el,i)=>{
          let pEl = document.createElement('span');
          pEl.setAttribute(this.pElS, i);
          pEl.addEventListener('click', this.pC.bind(this));
          if(i===0){
            pEl.classList.add(this.pElCA);
          } else {
            el.classList.add(this.hC);
          }
          this.p.appendChild(pEl);

        });

        setInterval(()=>{
          if(!this.nPBl){
            this.nP();
          }
        }, 5000);
      }
    }

    pC(e){
      let el = e.target;
      const elI = parseInt(el.getAttribute(this.pElS));
      el.classList.add(this.pElCA)

      const p = this.p.querySelectorAll('span');
      if(p.length>1){
        p.forEach((pEl, i) => {
          if(i!==elI){
            pEl.classList.remove(this.pElCA);
          }
        });
      }

      let s=this.w.querySelectorAll(this.sS);
      if(s.length>1){
        s.forEach((sEl,i)=>{
          if(i===elI){
            sEl.classList.remove(this.hC);
            sEl.classList.add(this.aC);
            setTimeout(() => {
              sEl.classList.remove(this.aC);
            }, 500);
          } else {
            sEl.classList.remove(this.aC);
            sEl.classList.add(this.hC);
          }
        });
      }
    }

    nP(d='f'){
      const p = this.p.querySelectorAll('span');
      if(p.length>1){
        let clI=0;
        p.forEach((pEl, i) => {
          if(pEl.classList.contains(this.pElCA)){
            if(d==='b'){
              if(i===0){
                clI=(p.length-1);
              } else {
                clI=i-1;
              }
            } else {
              if((i+1)===p.length){
                clI=0;
              } else {
                clI=i+1;
              }
            }
          }
        });
        p[clI].click();
      }
    }

    iBc(){
      this.bc = this.c.querySelector(`${this.cS} > ${this.bcS}`);
      this.bc4 = this.c.querySelector(`${this.cS} > ${this.bc4S}`);
      this.bc5 = this.c.querySelector(`${this.cS} > ${this.bc5S}`);
      this.bc.addEventListener('click', this.bcC.bind(this));
    }

    bcC(e){
      e.preventDefault();
      this.bc = this.c.querySelector(`${this.cS} > ${this.bcS}`);
      if(this.bc.classList.contains(this.cC)){
        this.bc.classList.remove(this.cC);
        this.bc4.classList.remove(this.cC);
        this.bc5.classList.remove(this.cC);
      } else {
        this.bc.classList.add(this.cC);
        this.bc4.classList.add(this.cC);
        this.bc5.classList.add(this.cC)
      }
    }

    iM(){
      this.m = this.c.querySelector(`${this.cS} > ${this.mS}`);
      this.bm = this.c.querySelector(`${this.cS} > ${this.bmS}`);
      if(this.bm){
        this.bm.addEventListener('click',this.xC.bind(this));
      }
      let x = this.c.querySelector(`${this.cS} > ${this.mS} > ${this.xS}`);
      if(x){
        x.addEventListener('click', this.xC.bind(this));
      }
    }

    xC(e){
      this.m.classList.toggle('active');
    }

    iSc(){
      let s=this.w.querySelectorAll(this.sS);
      if(s.length>1){
        this.w.addEventListener('touchstart', this.sc0.bind(this));
        this.w.addEventListener('touchend', this.sc1.bind(this));
      }
    }

    sc0(e){
      this.sc0X=e.changedTouches[0].screenX;
    }

    sc1(e){
      this.nPBl=true;
      this.sc1X=e.changedTouches[0].screenX;
      const d = this.sc1X < this.sc0X ? 'f' : (
        this.sc1X > this.sc0X ? 'b' : null
      );
      if(d){
        this.nP(d);
      }
    }
  }

  const catalogueT14V49B17 = new CatalogueT14V49B17();

/* "How to contact you?" - the buttons of the order forms (set by the form's
   gear in the editor). Shared: identical text in every order form variant's
   script, a guarded singleton (safe twice on one page and in an editor's
   frame). A click picks one (a second click - none); the picked one's
   data-prefix starts the order's comment: "[<prefix>] <comment>", 500
   characters at most. A form sent natively gets it as its "comment" for the
   time of the submit; the cart's script asks for it (compose / clear). The
   picked button takes the colours of its form's order button. The
   catalogue's order popups get a copy of its <template data-ew-contact-tpl>. */
window.EWContact = window.EWContact || (function () {
  var d = document;

  function group(scope) {
    return scope && scope.querySelector ? scope.querySelector('[data-ew-contact]') : null;
  }

  function shown(el) {
    return !!el && window.getComputedStyle(el).display !== 'none';
  }

  // The picked button of a form (none when the settings hide it)
  function picked(scope) {
    var g = group(scope);
    var b = g ? g.querySelector('button[data-m][aria-pressed="true"]') : null;
    return b && shown(g) && shown(b) ? b : null;
  }

  function compose(scope, text) {
    var b = picked(scope);
    text = String(text == null ? '' : text).trim();
    if (!b) { return text; }
    var prefix = String(b.getAttribute('data-prefix') || b.textContent || '').trim();
    return ('[' + prefix + ']' + (text ? ' ' + text : '')).slice(0, 500);
  }

  function reset(g) {
    var buttons = g ? g.querySelectorAll('button[data-m]') : [];
    for (var i = 0; i < buttons.length; i++) { buttons[i].setAttribute('aria-pressed', 'false'); }
  }

  function clear(scope) {
    reset(group(scope));
  }

  // The colours of the form's order button (its own colours set in the editor too)
  function paint(g) {
    var box = g.closest('form, [data-cart-panel]');
    var order = box ? box.querySelector('button[type="submit"], [data-cart-order]') : null;
    if (!order) { return; }
    var style = window.getComputedStyle(order);
    var bg = style.backgroundColor || '';
    if (!bg || bg === 'transparent' || /^rgba\(.*,\s*0\)$/.test(bg)) { return; }
    g.style.setProperty('--ew-on-bg', bg);
    g.style.setProperty('--ew-on-fg', style.color);
  }

  d.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-ew-contact] button[data-m]') : null;
    if (!b) { return; }
    e.preventDefault();
    var g = b.closest('[data-ew-contact]');
    var on = b.getAttribute('aria-pressed') !== 'true';
    reset(g);
    paint(g);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });

  // A form sent natively: its comment with the choice, for the time of the
  // submit (the form data is taken right after this event)
  d.addEventListener('submit', function (e) {
    var f = e.target;
    var b = f && f.querySelector ? picked(f) : null;
    if (e.defaultPrevented || !b) { return; }
    var area = f.querySelector('textarea[name="comment"]');
    var field = d.createElement('input');
    field.type = 'hidden';
    field.name = 'comment';
    field.value = compose(f, area ? area.value : '');
    f.appendChild(field);
    if (area) { area.removeAttribute('name'); }
    setTimeout(function () {
      if (area) { area.setAttribute('name', 'comment'); }
      if (field.parentNode) { field.parentNode.removeChild(field); }
    }, 0);
  });

  // The catalogue: every product's order form gets the block's buttons (not
  // in the editor - data-editable: its frame's markup is the editor's own)
  function fill() {
    var templates = d.querySelectorAll('template[data-ew-contact-tpl]');
    for (var i = 0; i < templates.length; i++) {
      var t = templates[i];
      var source = t.content && t.content.firstElementChild ? t.content.firstElementChild : null;
      var section = t.parentNode;
      var forms = section && source && !section.querySelector('[data-editable]') ? section.querySelectorAll('aside[data-product-form] form') : [];
      for (var j = 0; j < forms.length; j++) {
        var phone = forms[j].querySelector('input[name="phone"]');
        var box = phone ? phone.closest('fieldset') : null;
        if (box && !group(forms[j])) { box.appendChild(source.cloneNode(true)); }
      }
    }
  }
  if (d.readyState === 'loading') { d.addEventListener('DOMContentLoaded', fill); }
  else { fill(); }

  return { compose: compose, clear: clear, fill: fill };
})(); // Catalogue
  class CatalogueT14V49B18 {
    cS='.section-14-49-18';
    pS='[data-product]';
    constructor(){
      this.c = document.querySelector(this.cS);
      this.p = this.c.querySelectorAll(this.pS);

      this.pO = [];
      if(this.p.length>0){
        this.p.forEach((p,i) => {
          this.pO.push(
            new ProductT14V49B18(i+1)
          );
        });
      }
    }
  }

  // Product
  class ProductT14V49B18 {
    cS='.section-14-49-18 > div > div:nth-of-type';
    pS='[data-slider-points]';
    pElA='data-index';
    pElCA='active';
    wS='[data-slider]';
    sS='[data-slide]';
    hC='hidden';
    aC='animation';
    cC='collapsed';
    bcS='div:last-of-type > button:first-of-type';
    bc4S='div:nth-of-type(4)';
    bc5S='div:nth-of-type(5)';
    mS='aside[data-product-form]';
    xS='form > span:last-of-type';
    nPBl=false;
    bmS='div:last-of-type > button:last-of-type';
    vS='form[data-variations]';
    vC='variant';
    constructor(index){
      this.cS=`${this.cS}(${index})`;
      this.c = document.querySelector(this.cS);
      this.p = this.c.querySelector(this.pS);
      this.w = this.c.querySelector(this.wS);
      this.iP();
      this.iBc();
      this.iM();
      this.iSc();
      this.iV();
    }

    // Variations and the quantity are picked right on the card; the order form
    // gets them as hidden fields (+ a text summary under the price), the
    // leading (first) variation's option sets the card's and the form's price
    // and the card's photo, the form shows the price x quantity
    iV(){
      this.vf = this.c.querySelector(`${this.cS} > ${this.vS}`);
      if(!this.vf){
        return;
      }
      this.f = this.m ? this.m.querySelector('form') : null;
      this.ps = this.c.querySelectorAll(`${this.cS} > div:nth-of-type(3) > aside > span`);
      this.vf.addEventListener('submit', (e) => e.preventDefault());
      this.vf.addEventListener('change', this.aV.bind(this));
      this.iQ();
      this.aV();
    }

    // Quantity: digits only, 1..99, the -/+ buttons
    qC(value){
      const n = parseInt(String(value).replace(/\D+/g, ''), 10);
      return isNaN(n) ? 1 : Math.min(99, Math.max(1, n));
    }

    iQ(){
      const q = this.vf.querySelector('[data-quantity]');
      this.qI = q ? q.querySelector('input') : null;
      if(!this.qI){
        return;
      }
      q.querySelectorAll('[data-step]').forEach((b) => {
        b.addEventListener('click', (e) => {
          e.preventDefault();
          this.qI.value = this.qC(this.qC(this.qI.value) + parseInt(b.getAttribute('data-step'), 10));
          this.aV();
        });
      });
      this.qI.addEventListener('input', () => {
        const d = this.qI.value.replace(/\D+/g, '').slice(0, 2);
        if(d !== this.qI.value){
          this.qI.value = d;
        }
        if(d !== ''){
          this.aV();
        }
      });
      this.qI.addEventListener('blur', () => {
        this.qI.value = this.qC(this.qI.value);
        this.aV();
      });
    }

    aV(){
      const g = this.vf.querySelectorAll('[data-variation]');
      const v = [];
      g.forEach((d) => {
        const n = d.querySelector('input[name$="[name]"]');
        const r = d.querySelector('input[type="radio"]:checked');
        if(n && r){
          v.push({n: n.name, nV: n.value, o: r.name, oV: r.value});
        }
      });

      const r0 = g.length ? g[0].querySelector('input[type="radio"]:checked') : null;
      const l = r0 ? r0.parentNode : null;
      const cur = this.c.getAttribute('data-currency') || '';
      let pr = l ? l.getAttribute('data-price') : '';
      if(pr){
        if(this.ps.length > 1){
          this.ps[0].textContent = `${l.getAttribute('data-price-old') || ''} ${cur}`;
          this.ps[1].textContent = `${pr} ${cur}`;
        }
        const pI = this.f ? this.f.querySelector('input[name="price"]') : null;
        if(pI){
          pI.value = pr;
        }
      } else {
        pr = this.c.getAttribute('data-price') || '';
      }
      if(g.length){
        this.sI(l ? l.getAttribute('data-image') : '');
      }

      // The order form's price: "2 × 1250 ₴ = 2500 ₴" for more than one item
      const q = this.qI ? this.qC(this.qI.value) : 1;
      const qH = this.f ? this.f.querySelector('input[name="quantity"]') : null;
      if(qH){
        qH.value = q;
      }
      const pT = this.f ? this.f.querySelector('p[data-order-price]') : null;
      if(pT && pr){
        const t = Math.round(parseFloat(pr) * q * 100) / 100;
        pT.textContent = q > 1 ? `${q} × ${pr} ${cur} = ${t} ${cur}` : `${pr} ${cur}`;
      }

      if(this.f){
        this.f.querySelectorAll('input[data-variation-value]').forEach((el) => el.remove());
        v.forEach((x) => {
          [[x.n, x.nV], [x.o, x.oV]].forEach(([name, value]) => {
            const i = document.createElement('input');
            i.type = 'hidden';
            i.name = name;
            i.value = value;
            i.setAttribute('data-variation-value', '');
            this.f.appendChild(i);
          });
        });
        const s = this.f.querySelector('p[data-variations-summary]');
        if(s){
          s.textContent = v.map((x) => `${x.nV}: ${x.oV}`).join(', ');
        }
      }
    }

    // Shows the option's own photo instead of the product photos ('' - back to them)
    sI(u){
      let o = this.w.querySelector('[data-slide-option]');
      if(!u){
        if(o){
          o.remove();
        }
        this.w.classList.remove(this.vC);
        return;
      }
      if(!o){
        o = document.createElement('div');
        o.setAttribute('data-slide-option', '');
        o.appendChild(document.createElement('img'));
        this.w.appendChild(o);
      }
      const img = o.querySelector('img');
      if(img.getAttribute('src') !== u){
        img.setAttribute('src', u);
        img.setAttribute('alt', '');
        o.classList.add(this.aC);
        setTimeout(() => {
          o.classList.remove(this.aC);
        }, 500);
      }
      this.w.classList.add(this.vC);
    }

    iP(){
      let s=this.w.querySelectorAll(this.sS);
      if(s.length>1){
        s.forEach((el,i)=>{
          let pEl = document.createElement('span');
          pEl.setAttribute(this.pElS, i);
          pEl.addEventListener('click', this.pC.bind(this));
          if(i===0){
            pEl.classList.add(this.pElCA);
          } else {
            el.classList.add(this.hC);
          }
          this.p.appendChild(pEl);

        });

        setInterval(()=>{
          if(!this.nPBl){
            this.nP();
          }
        }, 5000);
      }
    }

    pC(e){
      let el = e.target;
      const elI = parseInt(el.getAttribute(this.pElS));
      el.classList.add(this.pElCA)

      const p = this.p.querySelectorAll('span');
      if(p.length>1){
        p.forEach((pEl, i) => {
          if(i!==elI){
            pEl.classList.remove(this.pElCA);
          }
        });
      }

      let s=this.w.querySelectorAll(this.sS);
      if(s.length>1){
        s.forEach((sEl,i)=>{
          if(i===elI){
            sEl.classList.remove(this.hC);
            sEl.classList.add(this.aC);
            setTimeout(() => {
              sEl.classList.remove(this.aC);
            }, 500);
          } else {
            sEl.classList.remove(this.aC);
            sEl.classList.add(this.hC);
          }
        });
      }
    }

    nP(d='f'){
      const p = this.p.querySelectorAll('span');
      if(p.length>1){
        let clI=0;
        p.forEach((pEl, i) => {
          if(pEl.classList.contains(this.pElCA)){
            if(d==='b'){
              if(i===0){
                clI=(p.length-1);
              } else {
                clI=i-1;
              }
            } else {
              if((i+1)===p.length){
                clI=0;
              } else {
                clI=i+1;
              }
            }
          }
        });
        p[clI].click();
      }
    }

    iBc(){
      this.bc = this.c.querySelector(`${this.cS} > ${this.bcS}`);
      this.bc4 = this.c.querySelector(`${this.cS} > ${this.bc4S}`);
      this.bc5 = this.c.querySelector(`${this.cS} > ${this.bc5S}`);
      this.bc.addEventListener('click', this.bcC.bind(this));
    }

    bcC(e){
      e.preventDefault();
      this.bc = this.c.querySelector(`${this.cS} > ${this.bcS}`);
      if(this.bc.classList.contains(this.cC)){
        this.bc.classList.remove(this.cC);
        this.bc4.classList.remove(this.cC);
        this.bc5.classList.remove(this.cC);
      } else {
        this.bc.classList.add(this.cC);
        this.bc4.classList.add(this.cC);
        this.bc5.classList.add(this.cC)
      }
    }

    iM(){
      this.m = this.c.querySelector(`${this.cS} > ${this.mS}`);
      this.bm = this.c.querySelector(`${this.cS} > ${this.bmS}`);
      if(this.bm){
        this.bm.addEventListener('click',this.xC.bind(this));
      }
      let x = this.c.querySelector(`${this.cS} > ${this.mS} > ${this.xS}`);
      if(x){
        x.addEventListener('click', this.xC.bind(this));
      }
    }

    xC(e){
      this.m.classList.toggle('active');
    }

    iSc(){
      let s=this.w.querySelectorAll(this.sS);
      if(s.length>1){
        this.w.addEventListener('touchstart', this.sc0.bind(this));
        this.w.addEventListener('touchend', this.sc1.bind(this));
      }
    }

    sc0(e){
      this.sc0X=e.changedTouches[0].screenX;
    }

    sc1(e){
      this.nPBl=true;
      this.sc1X=e.changedTouches[0].screenX;
      const d = this.sc1X < this.sc0X ? 'f' : (
        this.sc1X > this.sc0X ? 'b' : null
      );
      if(d){
        this.nP(d);
      }
    }
  }

  const catalogueT14V49B18 = new CatalogueT14V49B18();

/* "How to contact you?" - the buttons of the order forms (set by the form's
   gear in the editor). Shared: identical text in every order form variant's
   script, a guarded singleton (safe twice on one page and in an editor's
   frame). A click picks one (a second click - none); the picked one's
   data-prefix starts the order's comment: "[<prefix>] <comment>", 500
   characters at most. A form sent natively gets it as its "comment" for the
   time of the submit; the cart's script asks for it (compose / clear). The
   picked button takes the colours of its form's order button. The
   catalogue's order popups get a copy of its <template data-ew-contact-tpl>. */
window.EWContact = window.EWContact || (function () {
  var d = document;

  function group(scope) {
    return scope && scope.querySelector ? scope.querySelector('[data-ew-contact]') : null;
  }

  function shown(el) {
    return !!el && window.getComputedStyle(el).display !== 'none';
  }

  // The picked button of a form (none when the settings hide it)
  function picked(scope) {
    var g = group(scope);
    var b = g ? g.querySelector('button[data-m][aria-pressed="true"]') : null;
    return b && shown(g) && shown(b) ? b : null;
  }

  function compose(scope, text) {
    var b = picked(scope);
    text = String(text == null ? '' : text).trim();
    if (!b) { return text; }
    var prefix = String(b.getAttribute('data-prefix') || b.textContent || '').trim();
    return ('[' + prefix + ']' + (text ? ' ' + text : '')).slice(0, 500);
  }

  function reset(g) {
    var buttons = g ? g.querySelectorAll('button[data-m]') : [];
    for (var i = 0; i < buttons.length; i++) { buttons[i].setAttribute('aria-pressed', 'false'); }
  }

  function clear(scope) {
    reset(group(scope));
  }

  // The colours of the form's order button (its own colours set in the editor too)
  function paint(g) {
    var box = g.closest('form, [data-cart-panel]');
    var order = box ? box.querySelector('button[type="submit"], [data-cart-order]') : null;
    if (!order) { return; }
    var style = window.getComputedStyle(order);
    var bg = style.backgroundColor || '';
    if (!bg || bg === 'transparent' || /^rgba\(.*,\s*0\)$/.test(bg)) { return; }
    g.style.setProperty('--ew-on-bg', bg);
    g.style.setProperty('--ew-on-fg', style.color);
  }

  d.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-ew-contact] button[data-m]') : null;
    if (!b) { return; }
    e.preventDefault();
    var g = b.closest('[data-ew-contact]');
    var on = b.getAttribute('aria-pressed') !== 'true';
    reset(g);
    paint(g);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });

  // A form sent natively: its comment with the choice, for the time of the
  // submit (the form data is taken right after this event)
  d.addEventListener('submit', function (e) {
    var f = e.target;
    var b = f && f.querySelector ? picked(f) : null;
    if (e.defaultPrevented || !b) { return; }
    var area = f.querySelector('textarea[name="comment"]');
    var field = d.createElement('input');
    field.type = 'hidden';
    field.name = 'comment';
    field.value = compose(f, area ? area.value : '');
    f.appendChild(field);
    if (area) { area.removeAttribute('name'); }
    setTimeout(function () {
      if (area) { area.setAttribute('name', 'comment'); }
      if (field.parentNode) { field.parentNode.removeChild(field); }
    }, 0);
  });

  // The catalogue: every product's order form gets the block's buttons (not
  // in the editor - data-editable: its frame's markup is the editor's own)
  function fill() {
    var templates = d.querySelectorAll('template[data-ew-contact-tpl]');
    for (var i = 0; i < templates.length; i++) {
      var t = templates[i];
      var source = t.content && t.content.firstElementChild ? t.content.firstElementChild : null;
      var section = t.parentNode;
      var forms = section && source && !section.querySelector('[data-editable]') ? section.querySelectorAll('aside[data-product-form] form') : [];
      for (var j = 0; j < forms.length; j++) {
        var phone = forms[j].querySelector('input[name="phone"]');
        var box = phone ? phone.closest('fieldset') : null;
        if (box && !group(forms[j])) { box.appendChild(source.cloneNode(true)); }
      }
    }
  }
  if (d.readyState === 'loading') { d.addEventListener('DOMContentLoaded', fill); }
  else { fill(); }

  return { compose: compose, clear: clear, fill: fill };
})(); // Catalogue
  class CatalogueT14V49B19 {
    cS='.section-14-49-19';
    pS='[data-product]';
    constructor(){
      this.c = document.querySelector(this.cS);
      this.p = this.c.querySelectorAll(this.pS);

      this.pO = [];
      if(this.p.length>0){
        this.p.forEach((p,i) => {
          this.pO.push(
            new ProductT14V49B19(i+1)
          );
        });
      }
    }
  }

  // Product
  class ProductT14V49B19 {
    cS='.section-14-49-19 > div > div:nth-of-type';
    pS='[data-slider-points]';
    pElA='data-index';
    pElCA='active';
    wS='[data-slider]';
    sS='[data-slide]';
    hC='hidden';
    aC='animation';
    cC='collapsed';
    bcS='div:last-of-type > button:first-of-type';
    bc4S='div:nth-of-type(4)';
    bc5S='div:nth-of-type(5)';
    mS='aside[data-product-form]';
    xS='form > span:last-of-type';
    nPBl=false;
    bmS='div:last-of-type > button:last-of-type';
    vS='form[data-variations]';
    vC='variant';
    constructor(index){
      this.cS=`${this.cS}(${index})`;
      this.c = document.querySelector(this.cS);
      this.p = this.c.querySelector(this.pS);
      this.w = this.c.querySelector(this.wS);
      this.iP();
      this.iBc();
      this.iM();
      this.iSc();
      this.iV();
    }

    // Variations and the quantity are picked right on the card; the order form
    // gets them as hidden fields (+ a text summary under the price), the
    // leading (first) variation's option sets the card's and the form's price
    // and the card's photo, the form shows the price x quantity
    iV(){
      this.vf = this.c.querySelector(`${this.cS} > ${this.vS}`);
      if(!this.vf){
        return;
      }
      this.f = this.m ? this.m.querySelector('form') : null;
      this.ps = this.c.querySelectorAll(`${this.cS} > div:nth-of-type(3) > aside > span`);
      this.vf.addEventListener('submit', (e) => e.preventDefault());
      this.vf.addEventListener('change', this.aV.bind(this));
      this.iQ();
      this.aV();
    }

    // Quantity: digits only, 1..99, the -/+ buttons
    qC(value){
      const n = parseInt(String(value).replace(/\D+/g, ''), 10);
      return isNaN(n) ? 1 : Math.min(99, Math.max(1, n));
    }

    iQ(){
      const q = this.vf.querySelector('[data-quantity]');
      this.qI = q ? q.querySelector('input') : null;
      if(!this.qI){
        return;
      }
      q.querySelectorAll('[data-step]').forEach((b) => {
        b.addEventListener('click', (e) => {
          e.preventDefault();
          this.qI.value = this.qC(this.qC(this.qI.value) + parseInt(b.getAttribute('data-step'), 10));
          this.aV();
        });
      });
      this.qI.addEventListener('input', () => {
        const d = this.qI.value.replace(/\D+/g, '').slice(0, 2);
        if(d !== this.qI.value){
          this.qI.value = d;
        }
        if(d !== ''){
          this.aV();
        }
      });
      this.qI.addEventListener('blur', () => {
        this.qI.value = this.qC(this.qI.value);
        this.aV();
      });
    }

    aV(){
      const g = this.vf.querySelectorAll('[data-variation]');
      const v = [];
      g.forEach((d) => {
        const n = d.querySelector('input[name$="[name]"]');
        const r = d.querySelector('input[type="radio"]:checked');
        if(n && r){
          v.push({n: n.name, nV: n.value, o: r.name, oV: r.value});
        }
      });

      const r0 = g.length ? g[0].querySelector('input[type="radio"]:checked') : null;
      const l = r0 ? r0.parentNode : null;
      const cur = this.c.getAttribute('data-currency') || '';
      let pr = l ? l.getAttribute('data-price') : '';
      if(pr){
        if(this.ps.length > 1){
          this.ps[0].textContent = `${l.getAttribute('data-price-old') || ''} ${cur}`;
          this.ps[1].textContent = `${pr} ${cur}`;
        }
        const pI = this.f ? this.f.querySelector('input[name="price"]') : null;
        if(pI){
          pI.value = pr;
        }
      } else {
        pr = this.c.getAttribute('data-price') || '';
      }
      if(g.length){
        this.sI(l ? l.getAttribute('data-image') : '');
      }

      // The order form's price: "2 × 1250 ₴ = 2500 ₴" for more than one item
      const q = this.qI ? this.qC(this.qI.value) : 1;
      const qH = this.f ? this.f.querySelector('input[name="quantity"]') : null;
      if(qH){
        qH.value = q;
      }
      const pT = this.f ? this.f.querySelector('p[data-order-price]') : null;
      if(pT && pr){
        const t = Math.round(parseFloat(pr) * q * 100) / 100;
        pT.textContent = q > 1 ? `${q} × ${pr} ${cur} = ${t} ${cur}` : `${pr} ${cur}`;
      }

      if(this.f){
        this.f.querySelectorAll('input[data-variation-value]').forEach((el) => el.remove());
        v.forEach((x) => {
          [[x.n, x.nV], [x.o, x.oV]].forEach(([name, value]) => {
            const i = document.createElement('input');
            i.type = 'hidden';
            i.name = name;
            i.value = value;
            i.setAttribute('data-variation-value', '');
            this.f.appendChild(i);
          });
        });
        const s = this.f.querySelector('p[data-variations-summary]');
        if(s){
          s.textContent = v.map((x) => `${x.nV}: ${x.oV}`).join(', ');
        }
      }
    }

    // Shows the option's own photo instead of the product photos ('' - back to them)
    sI(u){
      let o = this.w.querySelector('[data-slide-option]');
      if(!u){
        if(o){
          o.remove();
        }
        this.w.classList.remove(this.vC);
        return;
      }
      if(!o){
        o = document.createElement('div');
        o.setAttribute('data-slide-option', '');
        o.appendChild(document.createElement('img'));
        this.w.appendChild(o);
      }
      const img = o.querySelector('img');
      if(img.getAttribute('src') !== u){
        img.setAttribute('src', u);
        img.setAttribute('alt', '');
        o.classList.add(this.aC);
        setTimeout(() => {
          o.classList.remove(this.aC);
        }, 500);
      }
      this.w.classList.add(this.vC);
    }

    iP(){
      let s=this.w.querySelectorAll(this.sS);
      if(s.length>1){
        s.forEach((el,i)=>{
          let pEl = document.createElement('span');
          pEl.setAttribute(this.pElS, i);
          pEl.addEventListener('click', this.pC.bind(this));
          if(i===0){
            pEl.classList.add(this.pElCA);
          } else {
            el.classList.add(this.hC);
          }
          this.p.appendChild(pEl);

        });

        setInterval(()=>{
          if(!this.nPBl){
            this.nP();
          }
        }, 5000);
      }
    }

    pC(e){
      let el = e.target;
      const elI = parseInt(el.getAttribute(this.pElS));
      el.classList.add(this.pElCA)

      const p = this.p.querySelectorAll('span');
      if(p.length>1){
        p.forEach((pEl, i) => {
          if(i!==elI){
            pEl.classList.remove(this.pElCA);
          }
        });
      }

      let s=this.w.querySelectorAll(this.sS);
      if(s.length>1){
        s.forEach((sEl,i)=>{
          if(i===elI){
            sEl.classList.remove(this.hC);
            sEl.classList.add(this.aC);
            setTimeout(() => {
              sEl.classList.remove(this.aC);
            }, 500);
          } else {
            sEl.classList.remove(this.aC);
            sEl.classList.add(this.hC);
          }
        });
      }
    }

    nP(d='f'){
      const p = this.p.querySelectorAll('span');
      if(p.length>1){
        let clI=0;
        p.forEach((pEl, i) => {
          if(pEl.classList.contains(this.pElCA)){
            if(d==='b'){
              if(i===0){
                clI=(p.length-1);
              } else {
                clI=i-1;
              }
            } else {
              if((i+1)===p.length){
                clI=0;
              } else {
                clI=i+1;
              }
            }
          }
        });
        p[clI].click();
      }
    }

    iBc(){
      this.bc = this.c.querySelector(`${this.cS} > ${this.bcS}`);
      this.bc4 = this.c.querySelector(`${this.cS} > ${this.bc4S}`);
      this.bc5 = this.c.querySelector(`${this.cS} > ${this.bc5S}`);
      this.bc.addEventListener('click', this.bcC.bind(this));
    }

    bcC(e){
      e.preventDefault();
      this.bc = this.c.querySelector(`${this.cS} > ${this.bcS}`);
      if(this.bc.classList.contains(this.cC)){
        this.bc.classList.remove(this.cC);
        this.bc4.classList.remove(this.cC);
        this.bc5.classList.remove(this.cC);
      } else {
        this.bc.classList.add(this.cC);
        this.bc4.classList.add(this.cC);
        this.bc5.classList.add(this.cC)
      }
    }

    iM(){
      this.m = this.c.querySelector(`${this.cS} > ${this.mS}`);
      this.bm = this.c.querySelector(`${this.cS} > ${this.bmS}`);
      if(this.bm){
        this.bm.addEventListener('click',this.xC.bind(this));
      }
      let x = this.c.querySelector(`${this.cS} > ${this.mS} > ${this.xS}`);
      if(x){
        x.addEventListener('click', this.xC.bind(this));
      }
    }

    xC(e){
      this.m.classList.toggle('active');
    }

    iSc(){
      let s=this.w.querySelectorAll(this.sS);
      if(s.length>1){
        this.w.addEventListener('touchstart', this.sc0.bind(this));
        this.w.addEventListener('touchend', this.sc1.bind(this));
      }
    }

    sc0(e){
      this.sc0X=e.changedTouches[0].screenX;
    }

    sc1(e){
      this.nPBl=true;
      this.sc1X=e.changedTouches[0].screenX;
      const d = this.sc1X < this.sc0X ? 'f' : (
        this.sc1X > this.sc0X ? 'b' : null
      );
      if(d){
        this.nP(d);
      }
    }
  }

  const catalogueT14V49B19 = new CatalogueT14V49B19();

/* "How to contact you?" - the buttons of the order forms (set by the form's
   gear in the editor). Shared: identical text in every order form variant's
   script, a guarded singleton (safe twice on one page and in an editor's
   frame). A click picks one (a second click - none); the picked one's
   data-prefix starts the order's comment: "[<prefix>] <comment>", 500
   characters at most. A form sent natively gets it as its "comment" for the
   time of the submit; the cart's script asks for it (compose / clear). The
   picked button takes the colours of its form's order button. The
   catalogue's order popups get a copy of its <template data-ew-contact-tpl>. */
window.EWContact = window.EWContact || (function () {
  var d = document;

  function group(scope) {
    return scope && scope.querySelector ? scope.querySelector('[data-ew-contact]') : null;
  }

  function shown(el) {
    return !!el && window.getComputedStyle(el).display !== 'none';
  }

  // The picked button of a form (none when the settings hide it)
  function picked(scope) {
    var g = group(scope);
    var b = g ? g.querySelector('button[data-m][aria-pressed="true"]') : null;
    return b && shown(g) && shown(b) ? b : null;
  }

  function compose(scope, text) {
    var b = picked(scope);
    text = String(text == null ? '' : text).trim();
    if (!b) { return text; }
    var prefix = String(b.getAttribute('data-prefix') || b.textContent || '').trim();
    return ('[' + prefix + ']' + (text ? ' ' + text : '')).slice(0, 500);
  }

  function reset(g) {
    var buttons = g ? g.querySelectorAll('button[data-m]') : [];
    for (var i = 0; i < buttons.length; i++) { buttons[i].setAttribute('aria-pressed', 'false'); }
  }

  function clear(scope) {
    reset(group(scope));
  }

  // The colours of the form's order button (its own colours set in the editor too)
  function paint(g) {
    var box = g.closest('form, [data-cart-panel]');
    var order = box ? box.querySelector('button[type="submit"], [data-cart-order]') : null;
    if (!order) { return; }
    var style = window.getComputedStyle(order);
    var bg = style.backgroundColor || '';
    if (!bg || bg === 'transparent' || /^rgba\(.*,\s*0\)$/.test(bg)) { return; }
    g.style.setProperty('--ew-on-bg', bg);
    g.style.setProperty('--ew-on-fg', style.color);
  }

  d.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-ew-contact] button[data-m]') : null;
    if (!b) { return; }
    e.preventDefault();
    var g = b.closest('[data-ew-contact]');
    var on = b.getAttribute('aria-pressed') !== 'true';
    reset(g);
    paint(g);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });

  // A form sent natively: its comment with the choice, for the time of the
  // submit (the form data is taken right after this event)
  d.addEventListener('submit', function (e) {
    var f = e.target;
    var b = f && f.querySelector ? picked(f) : null;
    if (e.defaultPrevented || !b) { return; }
    var area = f.querySelector('textarea[name="comment"]');
    var field = d.createElement('input');
    field.type = 'hidden';
    field.name = 'comment';
    field.value = compose(f, area ? area.value : '');
    f.appendChild(field);
    if (area) { area.removeAttribute('name'); }
    setTimeout(function () {
      if (area) { area.setAttribute('name', 'comment'); }
      if (field.parentNode) { field.parentNode.removeChild(field); }
    }, 0);
  });

  // The catalogue: every product's order form gets the block's buttons (not
  // in the editor - data-editable: its frame's markup is the editor's own)
  function fill() {
    var templates = d.querySelectorAll('template[data-ew-contact-tpl]');
    for (var i = 0; i < templates.length; i++) {
      var t = templates[i];
      var source = t.content && t.content.firstElementChild ? t.content.firstElementChild : null;
      var section = t.parentNode;
      var forms = section && source && !section.querySelector('[data-editable]') ? section.querySelectorAll('aside[data-product-form] form') : [];
      for (var j = 0; j < forms.length; j++) {
        var phone = forms[j].querySelector('input[name="phone"]');
        var box = phone ? phone.closest('fieldset') : null;
        if (box && !group(forms[j])) { box.appendChild(source.cloneNode(true)); }
      }
    }
  }
  if (d.readyState === 'loading') { d.addEventListener('DOMContentLoaded', fill); }
  else { fill(); }

  return { compose: compose, clear: clear, fill: fill };
})(); 