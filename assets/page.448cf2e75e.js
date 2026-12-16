/* not inside other sites' frames (clickjacking) */
(function(){try{if(window.top===window.self)return;}catch(e){}try{window.top.location.replace(window.location.href);}catch(e){}document.documentElement.style.display='none';})();
/* App, book and blog pages: open Google Play in the Play Store app on Android; close the language menu on outside tap; count clicks */
(function(){
  function gc(path,title){ try{ if(window.goatcounter&&window.goatcounter.count) window.goatcounter.count({path:path,title:title,event:true}); }catch(e){} }
  window.nsGo=window.nsGo||function(u){ location.href=u; };
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("a[href]"); if(!a) return;
    var u=a.href;
    if(/play\.google\.com\/store\/apps\/details/.test(u)){
      var m=u.match(/id=([\w.]+)/); gc("click/google-play/"+(m?m[1].replace(/^com\.(nikolay\.)?/,""):""),"Google Play · "+location.pathname);
      if(e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey) return;
      var ua=navigator.userAgent, isAndroid=/Android/i.test(ua)||(navigator.userAgentData&&navigator.userAgentData.platform==="Android")||(/Linux/i.test(ua)&&!/CrOS/i.test(ua)&&navigator.maxTouchPoints>0);
      if(!isAndroid||!m) return;
      e.preventDefault(); var left=false, onHide=function(){ if(document.hidden) left=true; };
      document.addEventListener("visibilitychange",onHide);
      var inApp=/FBAN|FBAV|FB_IAB|Instagram/i.test(ua);
      window.nsGo(inApp?"market://details?id="+m[1]:"intent://details?id="+m[1]+"#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url="+encodeURIComponent(u)+";end");
      setTimeout(function(){ document.removeEventListener("visibilitychange",onHide); if(!left&&!document.hidden) window.nsGo(u); },1600);
    } else if(/litres\.ru|amazon\.|a\.co\//.test(u)){
      gc("click/"+(/litres/.test(u)?"litres":"amazon")+location.pathname.replace(/\/$/,"").replace(/^\/[a-z]{2}\/books/,""),"Store · "+location.pathname);
    }
  });
  document.addEventListener("click",function(e){ var d=document.querySelector(".lsw[open]"); if(d&&!d.contains(e.target)) d.removeAttribute("open"); });
  document.querySelectorAll(".lsw-list a").forEach(function(a){ a.addEventListener("click",function(){ try{ localStorage.setItem("ns-lang",a.getAttribute("lang")); }catch(e){} }); });
})();

/* install as an app + new-article push notifications (card #app-promo, filled here) */
(function(){
  var PUSH_API="https://gxlsxsoclftzjpywuevl.supabase.co/functions/v1/site-push";
  var hasSW="serviceWorker" in navigator;
  if(hasSW){navigator.serviceWorker.register("/sw.js").catch(function(){});}
  var deferred=null;
  window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;render();});
  window.addEventListener("appinstalled",function(){deferred=null;render();});
  function standalone(){return (window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;}
  function ios(){return /iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);}
  function pushOk(){return hasSW&&"PushManager" in window&&"Notification" in window;}
  function keyBytes(s){s=s.replace(/-/g,"+").replace(/_/g,"/");s+="===".slice((s.length+3)%4);var r=atob(s),a=new Uint8Array(r.length);for(var i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a;}
  function b64(buf){var s="",a=new Uint8Array(buf);for(var i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}
  var box,T,lang,state="?",showHint=false;
  function api(o){return fetch(PUSH_API,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(o)});}
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
  function render(){
    if(!box)return;
    var canInstall=!standalone()&&(!!deferred||ios());
    if(!canInstall&&(state==="unsupported"))return void(box.hidden=true);
    box.hidden=false;box.textContent="";
    var head=el("div","ap-head"),ic=el("img","ap-ic");ic.src="/img/app/icon-192.png";ic.alt="";ic.width=44;ic.height=44;
    var tx=el("div","ap-tx");tx.appendChild(el("b",null,T.title));tx.appendChild(el("span",null,T.text));
    head.appendChild(ic);head.appendChild(tx);box.appendChild(head);
    var row=el("div","ap-btns");
    if(canInstall){var bi=el("button","btn gold sm",T.install);bi.type="button";bi.onclick=install;row.appendChild(bi);}
    if(state==="off"||state==="busy"){var bp=el("button","btn sm",T.pushOn);bp.type="button";bp.disabled=state==="busy";bp.onclick=enable;row.appendChild(bp);}
    if(state==="on"){var on=el("span","ap-on","\u2713 "+T.pushEnabled+" \u00b7 ");var off=el("button","ap-link",T.pushOff);off.type="button";off.onclick=disable;on.appendChild(off);row.appendChild(on);}
    if(row.childNodes.length)box.appendChild(row);
    if(showHint&&canInstall)box.appendChild(el("p","ap-note",T.iosHint));
    var note=state==="denied"?T.pushDenied:state==="ios"?T.pushIosHint:state==="fail"?T.pushFailed:"";
    if(note)box.appendChild(el("p","ap-note",note));
  }
  function install(){
    if(deferred){var p=deferred;deferred=null;p.prompt();p.userChoice.finally(render);}
    else if(ios()){showHint=true;render();}
  }
  function enable(){
    state="busy";render();
    Notification.requestPermission().then(function(p){
      if(p!=="granted"){state=p==="denied"?"denied":"off";return render();}
      return navigator.serviceWorker.ready.then(function(reg){
        return fetch(PUSH_API).then(function(r){return r.json();}).then(function(k){
          return reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:keyBytes(k.publicKey)});
        }).then(function(sub){
          return api({action:"subscribe",endpoint:sub.endpoint,keys:{p256dh:b64(sub.getKey("p256dh")),auth:b64(sub.getKey("auth"))},language:lang}).then(function(r){
            if(!r.ok)throw new Error("subscribe");
            state="on";render();
            reg.showNotification(T.welcomeTitle,{body:T.welcomeBody,icon:"/img/app/icon-192.png",badge:"/img/app/badge-96.png",tag:"ns-welcome"});
          });
        });
      });
    }).catch(function(){state="fail";render();});
  }
  function disable(){
    navigator.serviceWorker.getRegistration().then(function(reg){return reg&&reg.pushManager.getSubscription();}).then(function(sub){
      if(sub){api({action:"unsubscribe",endpoint:sub.endpoint}).catch(function(){});return sub.unsubscribe();}
    }).catch(function(){}).then(function(){state="off";render();});
  }
  function init(){
    box=document.getElementById("app-promo");if(!box)return;
    try{T=JSON.parse(box.getAttribute("data-t"));}catch(e){return;}
    lang=box.getAttribute("data-lang")||"en";
    if(!pushOk()){state=ios()&&!standalone()?"ios":"unsupported";return render();}
    if(Notification.permission==="denied"){state="denied";return render();}
    navigator.serviceWorker.getRegistration().then(function(reg){return reg&&reg.pushManager.getSubscription();}).then(function(sub){
      state=sub?"on":"off";render();
      if(sub){var k="ns-push-lang";try{if(localStorage.getItem(k)!==lang){api({action:"subscribe",endpoint:sub.endpoint,keys:{p256dh:b64(sub.getKey("p256dh")),auth:b64(sub.getKey("auth"))},language:lang}).then(function(){localStorage.setItem(k,lang);}).catch(function(){});}}catch(e){}}
    }).catch(function(){state="off";render();});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
