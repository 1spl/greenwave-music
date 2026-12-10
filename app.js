const picker=document.getElementById('filePicker'), audio=document.getElementById('audio'), tracksEl=document.getElementById('tracks');
let library=[], current=-1;
const $=id=>document.getElementById(id);
function fmt(s){if(!Number.isFinite(s))return'0:00';return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')}
function addFiles(files){for(const f of files){if(!f.type.startsWith('audio/'))continue;library.push({file:f,url:URL.createObjectURL(f),name:f.name.replace(/\.[^.]+$/,''),artist:'On this device'});}render();}
function render(){const q=$('search').value.toLowerCase();tracksEl.innerHTML='';$('trackCount').textContent=library.length+' track'+(library.length===1?'':'s');$('empty').style.display=library.length?'none':'block';library.forEach((t,i)=>{if(!t.name.toLowerCase().includes(q))return;const li=document.createElement('li');li.className='track';li.innerHTML='<div class="cover">♫</div><div class="trackinfo"><b></b><small>On this device</small></div><button aria-label="Play track">▶</button>';li.querySelector('b').textContent=t.name;li.querySelector('button').onclick=()=>play(i);li.onclick=e=>{if(e.target.tagName!=='BUTTON')play(i)};tracksEl.appendChild(li);});}
function play(i){if(!library.length)return;current=(i+library.length)%library.length;audio.src=library[current].url;audio.play().catch(()=>{});$('nowTitle').textContent=library[current].name;$('nowArtist').textContent='On this device';$('play').textContent='Ⅱ';}
$('addBtn').onclick=$('importBtn').onclick=()=>picker.click();picker.onchange=e=>addFiles(e.target.files);$('search').oninput=render;
$('play').onclick=()=>{if(!audio.src){if(library.length)play(0);return;}if(audio.paused){audio.play();$('play').textContent='Ⅱ';}else{audio.pause();$('play').textContent='▶';}};
$('prev').onclick=()=>{if(library.length)play(current<=0?library.length-1:current-1)};$('next').onclick=()=>{if(library.length)play(current+1)};
audio.ontimeupdate=()=>{$('seek').value=audio.duration?audio.currentTime/audio.duration*100:0;$('elapsed').textContent=fmt(audio.currentTime);$('duration').textContent=fmt(audio.duration)};
$('seek').oninput=()=>{if(audio.duration)audio.currentTime=audio.duration*Number($('seek').value)/100};
audio.onended=()=>{if(library.length)play(current+1);};
if('serviceWorker'in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
