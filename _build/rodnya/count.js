/* Visit counter of Rodnya: the site's own GoatCounter account, without cookies and without loading a third-party script.
   Sends only the page address without #… , a utm_… label, the site the visitor came from and the screen size. Never names, e-mail, tree data or invitation links. */
{const go=(p,t,e)=>{try{if(!/(^|\.)nikolayshcherbakov\.com$/.test(location.hostname)&&!window.rodnyaCountTest||localStorage.skipgc==='t'||navigator.webdriver&&!window.rodnyaCountTest)return;
const q=[...new URLSearchParams(location.search)].filter(([k])=>/^utm_(source|medium|campaign)$/.test(k)).map(([k,v])=>k+'='+encodeURIComponent(v.slice(0,60))).join('&');
let r='';try{const u=new URL(document.referrer);if(u.host!==location.host&&!/supabase\.co$|^accounts\.google\./.test(u.host))r=u.origin+u.pathname}catch{}
const d=new URLSearchParams({p,t,r,s:[screen.width,screen.height,devicePixelRatio||1].join(),rnd:Math.random().toString(36).slice(2,9)});if(q)d.set('q','?'+q);if(e)d.set('e','true');
fetch('https://nikolayshcherbakov.goatcounter.com/count?'+d,{mode:'no-cors',keepalive:true,credentials:'omit'}).catch(()=>{})}catch{}};
window.rodnyaCount=e=>go('rodnya-'+e,'Rodnya: '+e,1);
go(location.pathname,document.title);
addEventListener('click',e=>{const a=e.target.closest?.('#start,#nArt,#artH,.cta a');if(a)rodnyaCount(a.id==='start'?'start-button':a.closest('.cta')?'article-to-tree':'articles-menu')})}
