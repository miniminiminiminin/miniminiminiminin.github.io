const $ = s => document.querySelector(s);
const copy = $('#copy'), face = $('#face'), size = $('#size');
if (matchMedia('(max-width:760px)').matches) size.value=26;
function preview(){
  copy.style.fontFamily = face.value==='bang'?'Bang, sans-serif':'"Onmaru Text", sans-serif';
  copy.style.fontWeight = face.value==='bold'?700:400;
  copy.style.fontSize = $('output').textContent = size.value+'px';
}
face.onchange = size.oninput = preview;
preview();
$('#reset').onclick=()=>{copy.value=copy.defaultValue;preview()};
$('#dark').onclick=()=>$('#dark').setAttribute('aria-pressed',copy.classList.toggle('night'));
document.querySelectorAll('[data-font]').forEach(link=>link.onclick=()=>{
  face.value=link.dataset.font;preview();copy.focus({preventScroll:true});
});
const modal=$('dialog'), filter=$('#filter');
let visible=[], current=0;
function show(i){
  current=(i+visible.length)%visible.length;
  const item=visible[current];
  $('dialog img').src=$('dialog a').href=item.src;
  $('dialog img').alt=$('dialog strong').textContent=item.title;
  $('#prev').hidden=$('#next').hidden=visible.length<2;
  if(!modal.open) modal.showModal();
}
function render(){
  visible=samples.filter(s=>!filter.value||filter.value===s.font);
  $('#count').textContent=String(visible.length).padStart(2,'0');
  $('#list').replaceChildren(...visible.map((item,i)=>{
    const button=document.createElement('button'),img=new Image(),label=document.createElement('small');
    img.loading='lazy';img.alt='';img.src=item.src;
    label.textContent=item.font;
    button.append(img,item.title,label);
    button.onclick=()=>show(i);
    return button;
  }));
}
filter.onchange=render;
$('#prev').onclick=()=>show(current-1);
$('#next').onclick=()=>show(current+1);
modal.onkeydown=e=>{
  if(e.key==='ArrowRight')show(current+1);
  if(e.key==='ArrowLeft')show(current-1);
};
modal.onclick=e=>{if(e.target===modal)modal.close()};
render();
