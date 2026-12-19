// Set this to the studio's email address to enable email handoff.
const inbox = '';
const gardens = [
 ['The Glasshouse','Surrey','568.webp','A softly lit flight of limestone steps connects the garden room with the lawn. Bands of lavender and feather grass spill over the edges, softening the straight lines of the glass pavilion.'],
 ['Millbrook Manor','Cotswolds','657.webp','A narrow reflecting pool draws the eye back to the stone façade. Clipped evergreens keep the garden structured through winter, while white roses bring scent to the paths in summer.'],
 ['Olive Courtyard','London','e01.webp','A built-in bench makes room for a group of friends in a compact city garden. Low lighting beneath the olive trees turns the brick walls into a warm backdrop for evenings outside.']
];
const $ = s => document.querySelector(s);
const arrow = '<svg class="up"><use href="#arrow"/></svg>';
let index=0;
function show(n){
 index=(n+gardens.length)%gardens.length;
 document.querySelectorAll('.background img').forEach((img,i)=>img.classList.toggle('current',i===index));
 $('#num').textContent='0'+(index+1);
 $('.track div').style.width=(index+1)*100/gardens.length+'%';
 $('#caption').innerHTML='<span><strong>'+gardens[index][0]+'</strong><span class="location">'+gardens[index][1]+'</span></span>'+arrow;
}
show(0);
document.querySelectorAll('.circle').forEach((b,i)=>b.onclick=()=>show(index+(i?1:-1)));
function view(i){
 const [name,area,img,story]=gardens[i];
 $('#title').textContent=name;
 $('#place').textContent=area;
 $('#photo').src=img;
 $('#story').textContent=story;
 $('#project').showModal();
 $('#project').scrollTop=0;
}
$('#caption').onclick=()=>view(index);
gardens.forEach(([name,area,img],i)=>{
 const b=document.createElement('button');
 b.innerHTML='<figure><img loading="lazy" alt="" src="'+img+'"></figure><h3>'+name+arrow+'</h3><span class="location">'+area+'</span>';
 b.onclick=()=>view(i);
 $('#gallery').append(b);
});
function menu(open){
 $('#nav').classList.toggle('open',open);
 $('#menu').setAttribute('aria-expanded',open);
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu')) menu(false)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape') menu(false);
 if($('dialog[open]')||$('#home').getBoundingClientRect().bottom<100)return;
 if(e.key==='ArrowRight') show(index+1);
 if(e.key==='ArrowLeft') show(index-1);
});
document.querySelectorAll('.start').forEach(b=>b.onclick=()=>{
 $('#project').close();
 $('#contact').showModal();
});
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d)d.close()};
});
$('#notice').textContent=inbox?'Review your enquiry before sending it from your email app.':'Demo only. Your details stay on this page and will not be sent.';
$('form').onsubmit=e=>{
 e.preventDefault();
 const data=new FormData(e.target);
 const message=['Name: '+data.get('name'),'Email: '+data.get('email'),'Location: '+data.get('location'),'','Project brief:',data.get('brief')].join('\n');
 $('#summary').textContent=message+(inbox?'':'\n\nDemo preview · Nothing has been sent.');
 $('#mail').hidden=!inbox;
 if(inbox)$('#mail').href='mailto:'+inbox+'?subject=Garden%20consultation&body='+encodeURIComponent(message);
 e.target.hidden=true;$('#draft').hidden=false;$('#edit').focus();
};
$('#edit').onclick=()=>{$('#draft').hidden=true;$('form').hidden=false;$('input').focus()};
