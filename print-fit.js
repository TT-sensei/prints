/* TT-sensei PRINTS: fit every worksheet inside A4 above its reflection footer. */
(function(){
  'use strict';
  function prepare(){
    document.querySelectorAll('.sheet').forEach(function(sheet){
      if(sheet.querySelector(':scope > .sheet-content')) return;
      var footer=Array.prototype.find.call(sheet.children,function(el){return el.classList.contains('foot')});
      if(!footer) return;
      var content=document.createElement('div');
      content.className='sheet-content';
      while(sheet.firstElementChild && sheet.firstElementChild!==footer){
        content.appendChild(sheet.firstElementChild);
      }
      sheet.insertBefore(content,footer);
    });
  }
  function fitOne(sheet){
    var content=sheet.querySelector(':scope > .sheet-content');
    var footer=Array.prototype.find.call(sheet.children,function(el){return el.classList.contains('foot')});
    if(!content || !footer) return;
    content.style.zoom='1';
    content.classList.remove('fit-compact','fit-dense');
    var available=footer.offsetTop-content.offsetTop-8;
    if(available<=0) return;
    var natural=content.getBoundingClientRect().height;
    var keepWritingSpace=sheet.classList.contains('fit-writing');
    if(!keepWritingSpace && natural>available){
      content.classList.add('fit-compact');
      natural=content.getBoundingClientRect().height;
    }
    if(!keepWritingSpace && natural>available){
      content.classList.add('fit-dense');
      natural=content.getBoundingClientRect().height;
    }
    var scale=natural>0?Math.min(1,available/natural):1;
    content.style.zoom=String(Math.max(.5,scale));
    sheet.setAttribute('data-print-fit',Math.round(scale*100)+'%');
  }
  function fitAll(){
    prepare();
    document.querySelectorAll('.sheet').forEach(fitOne);
  }
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',fitAll,{once:true});
  }else{
    fitAll();
  }
  window.addEventListener('load',fitAll);
  window.addEventListener('resize',fitAll);
  window.addEventListener('beforeprint',fitAll);
  window.addEventListener('afterprint',fitAll);
  if(document.fonts && document.fonts.ready){
    document.fonts.ready.then(fitAll);
  }
  document.querySelectorAll('.sheet img').forEach(function(img){
    if(!img.complete) img.addEventListener('load',fitAll,{once:true});
  });
})();