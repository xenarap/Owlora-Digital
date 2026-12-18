(function(){
var root=document.documentElement,btn=document.getElementById('th');
var saved=null;try{saved=localStorage.getItem('owlora-theme')}catch(e){}
function dark(){return root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches}
function sync(){root.classList.toggle('is-dark',dark())}
if(saved)root.dataset.theme=saved;sync();
btn.addEventListener('click',function(){var n=dark()?'light':'dark';root.dataset.theme=n;try{localStorage.setItem('owlora-theme',n)}catch(e){}sync()});

var pg=document.getElementById('pg');
function prog(){var h=document.documentElement.scrollHeight-innerHeight;pg.style.transform='scaleX('+(h>0?scrollY/h:0)+')'}
addEventListener('scroll',prog,{passive:true});prog();

var isHome=document.body.dataset.page==='home';
function topState(){document.body.classList.toggle('at-top',isHome&&scrollY<innerHeight-120)}
addEventListener('scroll',topState,{passive:true});topState();

var navLinks=[].slice.call(document.querySelectorAll('nav a[data-nav]')),ids=['home','about','services','packages','contact'];
function spy(){if(!isHome)return;var y=scrollY+170,cur='home';ids.forEach(function(i){var s=document.getElementById(i);if(s&&s.offsetTop<=y)cur=i});if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur='contact';navLinks.forEach(function(l){l.classList.toggle('active',l.dataset.nav===cur)})}
addEventListener('scroll',spy,{passive:true});spy();

var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(el){rv.observe(el)});

var wp=document.getElementById('wp');if(wp){var wd='M0 0V30Q50 -10 100 30';for(var j=2;j<=24;j++)wd+='T'+(j*100)+' 30';wp.setAttribute('d',wd+'V0Z')}
var layer=document.getElementById('sparkles');
if(layer&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var n=innerWidth<=760?10:18;for(var i=0;i<n;i++){var s=document.createElement('span');s.className='sp'+(i%3===2?' dk':'');var seg=100/n;s.style.left=Math.min(seg*i+Math.random()*seg,98)+'vw';s.style.setProperty('--s',(9+Math.random()*14)+'px');s.style.animationDuration=(8+Math.random()*8)+'s';s.style.animationDelay=(Math.random()*8)+'s';layer.appendChild(s)}}

/* animated counters */
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function cFmt(v,d){return d?v.toFixed(d):String(Math.round(v))}
function cHtml(el,v){var s=el.dataset.suffix||'',p=el.dataset.prefix||'';return p+'<b class="nm">'+v+'</b>'+(s?'<i class="sx">'+s+'</i>':'')}
function cBuild(el){var d=+(el.dataset.dec||0),fin=el.textContent.trim();el._to=parseFloat(el.dataset.to);el._d=d;el.innerHTML='<span class="sr">'+fin+'</span><span class="cg" aria-hidden="true">'+cHtml(el,cFmt(el._to,d))+'</span><span class="cl" aria-hidden="true">'+cHtml(el,cFmt(0,d))+'</span>';el._live=el.querySelector('.cl')}
function cRun(el){var t0=null,dur=1800;function step(t){if(t0===null)t0=t;var k=Math.min((t-t0)/dur,1),e=1-Math.pow(1-k,3);el._live.innerHTML=cHtml(el,cFmt(el._to*e,el._d));if(k<1)requestAnimationFrame(step)}requestAnimationFrame(step)}
var cnts=[].slice.call(document.querySelectorAll('.cnt'));
if(cnts.length&&'IntersectionObserver' in window&&!reduce){
cnts.forEach(cBuild);
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){[].forEach.call(e.target.querySelectorAll('.cnt'),cRun);co.unobserve(e.target)}})},{threshold:.35});
[].forEach.call(document.querySelectorAll('[data-counters]'),function(g){co.observe(g)})}

/* pricing switch: monthly plan <-> one-time project */
var plans=document.getElementById('plans'),bill=document.getElementById('bill');
if(plans&&bill){
var pcards=[].slice.call(plans.querySelectorAll('.card')),PF=['ct','d1','pr','tag','d2','ul'];
var PRJ=[
{ct:'GOOD PLACE TO START',d1:'A one-time setup to get your business online.',pr:'Rp1,5jt <small class="per">/project</small>',tag:'Get online with a solid, professional foundation.',d2:'For businesses that need a professional first impression.',ul:'<li>1-page landing page, mobile-friendly</li><li>Basic SEO setup</li><li>Instagram profile and 8 starter post designs</li>'},
{ct:'CLIENT FAVORITE',d1:'A complete launch for businesses ready to attract customers.',pr:'Rp3,9jt <small class="per">/project</small>',tag:'Launch with traffic already on the way.',d2:'For businesses that want a website and ads working together.',ul:'<li>Website up to 5 pages, SEO-ready</li><li>Keyword research and page optimization</li><li>Instagram ads setup with 4 designs</li>'},
{ct:'THE COMPLETE PACKAGE',d1:'A complete, all-in-one setup so your business is ready to grow.',pr:'Rp6,9jt <small class="per">/project</small>',tag:'Build your full digital foundation at once, end to end.',d2:'For businesses that need everything ready from day one.',ul:'<li>Website up to 5 pages with WhatsApp form</li><li>SEO, Google Ads &amp; Instagram Ads setup</li><li>20 content designs and a launch report</li>'}];
function pRead(c){var o={};PF.forEach(function(k){o[k]=c.querySelector('[data-f="'+k+'"]').innerHTML});return o}
var MON=pcards.map(pRead),pmode='monthly',ptimer;
function pPaint(m){pcards.forEach(function(c,i){var d=m==='project'?PRJ[i]:MON[i];if(!d)return;PF.forEach(function(k){c.querySelector('[data-f="'+k+'"]').innerHTML=d[k]})})}
function pSet(m){if(m===pmode)return;pmode=m;bill.classList.toggle('proj',m==='project');[].forEach.call(bill.querySelectorAll('.bl'),function(b){b.setAttribute('aria-pressed',b.dataset.mode===m?'true':'false')});plans.classList.add('flipping');clearTimeout(ptimer);ptimer=setTimeout(function(){pPaint(m);plans.classList.remove('flipping')},reduce?0:230)}
[].forEach.call(bill.querySelectorAll('.bl'),function(b){b.addEventListener('click',function(){pSet(b.dataset.mode)})});
document.getElementById('bsw').addEventListener('click',function(){pSet(pmode==='project'?'monthly':'project')})}

/* live chat */
var box=document.getElementById('msgs'),inp=document.getElementById('cin');
var RULES=[
[/report|monthly/,'We send monthly reports on rankings and ad results, explained in plain language. The Pro plan includes weekly reports.'],
[/package|price|pricing|cost|plan|how much|starter|growth|\bpro\b/,'We have 3 monthly plans: Starter Rp750rb, Growth Rp1,8jt, and Pro Rp3,5jt. One-time project packages start at Rp1,5jt. Flip the switch in the Packages section to compare 😊'],
[/ads|instagram|\big\b|promo|advertis/,'We run Google and Instagram ads that reach the right people, with a daily budget that fits your business.'],
[/seo|google|keyword|rank|search|found/,'With SEO, we research the keywords your customers search for, then optimize your titles, descriptions, and pages so you show up on Google.'],
[/website|landing|\bsite\b|\bweb\b/,'We design clean, fast, mobile-friendly websites and landing pages that turn visitors into customers.'],
[/content|social|post|caption|media|video|photo/,'We create photos, short videos, and captions, and manage posting schedules, so you can focus on selling 😊'],
[/consult|whatsapp|\bwa\b|contact|talk|free|order|start/,'Sure! Fill in the form in the Contact section and we will reply on WhatsApp.'],
[/\b(hi|hello|hey)\b/,'Hi there! Ask us about SEO, ads, content, websites, or our plans.']
];
var FALL='Sorry, I didn’t quite get that. Try a button below, or ask about SEO, ads, content, websites, or pricing 😊';
function add(t,w,c){var d=document.createElement('div');d.className='m '+w+(c?' '+c:'');if(t)d.textContent=t;box.appendChild(d);box.scrollTop=box.scrollHeight;return d}
function say(t){var d=add('','sh','typing');d.innerHTML='<i></i><i></i><i></i>';setTimeout(function(){d.className='m sh';d.textContent=t;box.scrollTop=box.scrollHeight},700)}
function ask(q){q=q.trim();if(!q)return;add(q,'me');inp.value='';var a=FALL,l=q.toLowerCase();for(var i=0;i<RULES.length;i++){if(RULES[i][0].test(l)){a=RULES[i][1];break}}say(a)}
document.getElementById('csend').addEventListener('click',function(){ask(inp.value)});
inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();ask(inp.value)}});
[].forEach.call(document.querySelectorAll('#chips button'),function(b){b.addEventListener('click',function(){ask(b.textContent)})});
say('Hi! Welcome to Owlora Digital 😊 How can we help you today?');
var fab=document.getElementById('fab'),panel=document.getElementById('chat');
function tgl(o){panel.classList.toggle('open',o);fab.classList.toggle('open',o);fab.setAttribute('aria-expanded',o);fab.setAttribute('aria-label',o?'Close live chat':'Open live chat');if(o)setTimeout(function(){box.scrollTop=box.scrollHeight},260)}
fab.addEventListener('click',function(){tgl(!panel.classList.contains('open'))});
document.getElementById('cclose').addEventListener('click',function(){tgl(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')tgl(false)});
[].forEach.call(document.querySelectorAll('[data-chat]'),function(c){c.addEventListener('click',function(){tgl(true);if(c.dataset.q)ask(c.dataset.q)})});

/* contact form -> WhatsApp */
var f=document.getElementById('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var v=function(n){return f.elements[n].value.trim()};var t='Hi Owlora Digital, I\'d like to discuss a project.\n\nName: '+v('name')+'\nEmail: '+v('email')+'\nService: '+v('service')+'\nMessage: '+v('message');window.open('https://wa.me/6283164371120?text='+encodeURIComponent(t),'_blank');f.reset()});
})();
