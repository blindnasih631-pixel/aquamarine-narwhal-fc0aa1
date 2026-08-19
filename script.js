const openButton=document.getElementById('openButton');
const envelope=document.querySelector('.envelope');
const intro=document.getElementById('intro');
const invitation=document.getElementById('invitation');
const music=document.getElementById('music');
const musicButton=document.getElementById('musicButton');

function openInvitation(){
  envelope.classList.add('open');
  setTimeout(()=>{intro.classList.add('hide');invitation.classList.add('show');invitation.setAttribute('aria-hidden','false');music.play().then(()=>musicButton.textContent='❚❚').catch(()=>{});},800);
}
openButton.addEventListener('click',openInvitation);
openButton.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')openInvitation()});
musicButton.addEventListener('click',()=>{if(music.paused){music.play();musicButton.textContent='❚❚'}else{music.pause();musicButton.textContent='♪'}});
