for(let i=0;i<160;i++){
 let s=document.createElement('div');
 s.className='star';
 let size=Math.random()*3+1;
 s.style.width=size+'px';
 s.style.height=size+'px';
 s.style.left=Math.random()*100+'%';
 s.style.top=Math.random()*100+'%';
 s.style.animationDelay=Math.random()*2+'s';
 document.getElementById('stars').appendChild(s);
}

function go(id){
 document.querySelectorAll('section').forEach(x=>x.classList.add('hidden'));
 let el=document.getElementById(id);
 el.classList.remove('hidden');
 el.classList.add('fade');
 window.scrollTo(0,0);
}

const letters=[
"حقك عليا يا يويو. لو زعلتك وانا متعصب، ده مش معناه إني مش بحبك، معناه إني خفت أخسرك فاتكلمت غلط. متسبينيش ساكت، كلميني وهنصلحها.",
"ألف سلامة عليكي يا نور عيني. ارتاحي ومتفكريش في حاجة، أنا هنا وقلقان عليكي لحد ما تقوليلي إنك بقيتي كويسة.",
"لو حسيتي كده في يوم، ارجعي هنا وافتكري إني عملت ده كله عشانك انتي. انتي فارقة معايا أكتر ما بتتخيلي يا يارا.",
"أنا كمان وحشتيني. حتى لو مش بنتكلم، انتي في بالي على طول يا لوزة. ابعتيلي بس ايه يا باشا وأنا هفهم."
];

function openLetter(i){
 let l=document.getElementById('letter');
 l.textContent=letters[i];
 l.classList.remove('hidden');
}

function hearts(){
 document.getElementById('final').textContent='بحبك يا يارا 🤍🤍🤍';
 for(let i=0;i<35;i++){
  let h=document.createElement('div');
  h.textContent='🤍';
  h.style.cssText='position:fixed;bottom:0;font-size:28px;z-index:9;left:'+Math.random()*100+'%';
  document.body.appendChild(h);
  h.animate(
   [{transform:'translateY(0)',opacity:1},{transform:'translateY(-100vh)',opacity:0}],
   {duration:3000+Math.random()*2000}
  );
  setTimeout(()=>h.remove(),5000);
 }
}

const openDate=new Date("2027-01-01T00:00:00");

function updateCountdown(){
 const now=new Date();
 const diff=openDate-now;

 if(diff<=0){
  document.getElementById('lock').classList.add('hidden');
  let s1=document.getElementById('s1');
  s1.classList.remove('hidden');
  s1.classList.add('fade');
  return;
 }

 let days=Math.floor(diff/(1000*60*60*24));
 let hours=Math.floor(diff/(1000*60*60))%24;
 let mins=Math.floor(diff/(1000*60))%60;
 let secs=Math.floor(diff/1000)%60;

 document.getElementById('countdown').innerHTML=
 days+" يوم<br>"+
 String(hours).padStart(2,'0')+" : "+
 String(mins).padStart(2,'0')+" : "+
 String(secs).padStart(2,'0');
}

updateCountdown();
setInterval(updateCountdown,1000);