(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var WA="919122878326";
function wa(t){return "https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
/* always open a page at the top */
try{if("scrollRestoration" in history)history.scrollRestoration="manual"}catch(e){}
function top(){window.scrollTo(0,0)}
top();window.addEventListener("pageshow",top);
/* booking forms -> WhatsApp */
$$("form[data-form]").forEach(function(f){f.addEventListener("submit",function(e){e.preventDefault();var d=new FormData(f),a=f.elements["a"];
var label=a&&a.tagName==="INPUT"?"Address":"Area";
window.open(wa("Hello Jalnex, I’d like to book a service.\nName: "+d.get("n")+"\nPhone: "+d.get("p")+"\n"+label+": "+d.get("a")+"\nService: "+d.get("s")),"_blank","noopener")})});
/* contact page: chips + dropdown stay in sync */
(function(){var f=$("#cf");if(!f)return;var box=$("#cs"),sel=$("#csel"),hid=f.elements["s"];
function pick(v){hid.value=v;sel.value=v;$$(".opt",box).forEach(function(o){o.setAttribute("aria-checked",o.textContent===v?"true":"false")})}
box.addEventListener("click",function(e){var b=e.target.closest(".opt");if(b)pick(b.textContent)});
sel.addEventListener("change",function(){pick(sel.value)});pick(hid.value)})();
/* brands: slide continuously */
(function(){var mq=$(".mq"),t=$(".mqt");if(!mq||!t||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var c=t.cloneNode(true);$$("li",c).forEach(function(l){l.setAttribute("aria-hidden","true");$$("img",l).forEach(function(i){i.alt="";i.removeAttribute("loading")})});
t.insertAdjacentHTML("beforeend",c.innerHTML);mq.classList.add("on")})();
/* install the site as an app */
(function(){var box=$("#getApp"),btn=$("#appBtn"),note=$("#appNote");if(!btn)return;var dp=null;
var standalone=window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true;if(standalone){box.hidden=true;return}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();dp=e});
window.addEventListener("appinstalled",function(){box.hidden=true});
function help(){var ua=navigator.userAgent||"";
if(/iPhone|iPad|iPod/i.test(ua))return "On iPhone: tap the Share button, then choose “Add to Home Screen”.";
if(/Android/i.test(ua))return "Tap the ⋮ menu in your browser, then choose “Install app” or “Add to Home screen”.";
return "Click the install icon in the address bar, or open the browser menu and choose “Install Jalnex”."}
btn.addEventListener("click",function(){if(dp){dp.prompt();dp.userChoice.then(function(){dp=null});return}note.textContent=help();note.hidden=false})})();
if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("/sw.js").catch(function(){})})}
/* TDS meter */
(function(){var sv=$("#tdsvg");if(!sv)return;var k=$("#tdk"),rp=$("#tdp"),rng=$("#tdr"),drag=false,v=320;
var L=[{k:"Excellent",ic:"✅",t:"Water is Excellent",d:"TDS level is very low ({v} ppm). Pure and safe for drinking.",b:"Ask us about your water"},{k:"Good",ic:"✅",t:"Water is Good to Drink",d:"TDS level is {v} ppm. Safe and ideal for daily use.",b:"Ask us about your water"},{k:"Average",ic:"⚠️",t:"Water is Average",d:"TDS level is {v} ppm. Generally safe, but not ideal. A purifier can improve the taste.",b:"Book a water test"},{k:"Unsafe",ic:"⚠️",t:"Water is Unsafe to Drink",d:"TDS level is too high ({v} ppm). It may contain harmful dissolved solids and is not suitable for direct drinking.",b:"Book a water test"}];
var mobile=function(){return window.matchMedia("(max-width:900px)").matches};
function lvl(x){return x<=50?0:x<=150?1:x<=300?2:3}
function show(){var i=lvl(v);rp.classList.add("on");$("#tdal").className="al l"+i;$("#tdi2").textContent=L[i].ic;$("#tdt").textContent=L[i].t;$("#tdd").textContent=L[i].d.replace("{v}",v);$$(".lv").forEach(function(e,j){e.classList.toggle("act",j===i)});var c=$("#tdc");c.style.display=i<2?"none":"";c.textContent=L[i].b;c.href=wa("Hello Jalnex, my water TDS is "+v+" ppm ("+L[i].k+"). I’d like advice and a water test.")}
function set(x){v=Math.max(0,Math.min(500,Math.round(x/5)*5));var i=lvl(v);$("#tdn").textContent=v;var a=(135+270*v/500)*Math.PI/180;k.setAttribute("cx",150+120*Math.cos(a));k.setAttribute("cy",150+120*Math.sin(a));k.setAttribute("aria-valuenow",v);if(rng){rng.value=v;rng.style.setProperty("--p",v/500)}var st=$("#tds-st");st.textContent=L[i].k;st.className="st l"+i;if(rp.classList.contains("on"))show()}
function pt(e){var r=sv.getBoundingClientRect();return[(e.clientX-r.left)*300/r.width-150,(e.clientY-r.top)*270/r.height-150]}
function fromPt(e){var p=pt(e),a=(Math.atan2(p[1],p[0])*180/Math.PI-135+360)%360;if(a>270)a=a>315?0:270;set(a/270*500)}
function reveal(){var first=!rp.classList.contains("on");show();if(first&&mobile())setTimeout(function(){rp.scrollIntoView({behavior:"smooth",block:"start"})},220)}
sv.addEventListener("pointerdown",function(e){if(mobile())return;var p=pt(e);if(Math.hypot(p[0],p[1])<70)return;drag=true;sv.setPointerCapture(e.pointerId);fromPt(e);e.preventDefault()});
sv.addEventListener("pointermove",function(e){if(drag)fromPt(e)});
function end(){if(drag){drag=false;reveal()}}
sv.addEventListener("pointerup",end);sv.addEventListener("pointercancel",end);
if(rng){rng.addEventListener("input",function(){set(+rng.value)});rng.addEventListener("change",reveal)}
k.addEventListener("keydown",function(e){var d={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5,PageUp:50,PageDown:-50}[e.key];if(d){e.preventDefault();set(v+d);show()}else if(e.key==="Home"){e.preventDefault();set(0);show()}else if(e.key==="End"){e.preventDefault();set(500);show()}});
set(v)})();
})();
