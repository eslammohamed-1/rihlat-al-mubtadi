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
    if(bar) bar.style.transform='scaleX('+(h>0?Math.min(1,root.scrollTop/h):0)+')';
    ticking=false;
  }
  addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
  onScroll();

  // Center the active chip inside the sticky bar only. Never call scrollIntoView:
  // on a position:sticky overflow bar that jumps the whole page back to the top.
  function scrollChipInBar(chip){
    var scroller=chip.parentElement;
    if(!scroller) return;
    var br=scroller.getBoundingClientRect();
    var cr=chip.getBoundingClientRect();
    var delta=(cr.left+cr.width/2)-(br.left+br.width/2);
    if(Math.abs(delta)<2) return;
    scroller.scrollLeft+=delta;
  }
  var chips={};[].forEach.call(d.querySelectorAll('.chip'),function(c){chips[c.getAttribute('href').slice(1)]=c});
  if('IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){Object.keys(chips).forEach(function(k){chips[k].classList.remove('on')});var c=chips[e.target.id];if(c){c.classList.add('on');scrollChipInBar(c)}}
    })},{rootMargin:'-40% 0px -55% 0px'});
    [].forEach.call(d.querySelectorAll('.book'),function(b){so.observe(b)});
  }
})();
