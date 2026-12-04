(function(){
  var d=document, root=d.documentElement;
  var els=[].slice.call(d.querySelectorAll('.reveal'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(el){io.observe(el)});
  } else { els.forEach(function(el){el.classList.add('in')}); }
  var bar=d.getElementById('progress'), ticking=false;
  function onScroll(){
    var h=root.scrollHeight-root.clientHeight;
    bar.style.transform='scaleX('+(h>0?Math.min(1,root.scrollTop/h):0)+')';
    ticking=false;
  }
  addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
  onScroll();
  // highlight the active chip
  var chips={};[].forEach.call(d.querySelectorAll('.chip'),function(c){chips[c.getAttribute('href').slice(1)]=c});
  if('IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){Object.keys(chips).forEach(function(k){chips[k].classList.remove('on')});var c=chips[e.target.id];if(c){c.classList.add('on');
        c.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}}
    })},{rootMargin:'-40% 0px -55% 0px'});
    [].forEach.call(d.querySelectorAll('.book'),function(b){so.observe(b)});
  }
})();
