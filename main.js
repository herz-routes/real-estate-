(function(){
"use strict";
var S=window.SITE,$=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function wa(t){return "https://wa.me/"+S.WHATSAPP+"?text="+encodeURIComponent(t||S.WHATSAPP_TEXT)}
function mail(sub,body){return "mailto:"+S.EMAIL+"?subject="+encodeURIComponent(sub||"Investment inquiry")+(body?"&body="+encodeURIComponent(body):"")}
function toast(t){var d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},5000)}
$$("[data-wa]").forEach(function(a){a.href=wa();a.target="_blank";a.rel="noopener"});
$$("[data-mail]").forEach(function(a){a.href=mail()});
$$("[data-tg]").forEach(function(b){
  if(/^https:\/\/t\.me\//.test(S.TELEGRAM_URL)){b.addEventListener("click",function(){window.open(S.TELEGRAM_URL,"_blank","noopener")})}
  else{b.setAttribute("aria-disabled","true");b.title="Telegram link coming soon";b.addEventListener("click",function(){toast("Our Telegram link is not available yet. Please use WhatsApp or email.")})}
});
var m=$(".menu"),n=$("#nav");
function closeMenu(){n.classList.remove("open");m.setAttribute("aria-expanded","false")}
m.addEventListener("click",function(){var o=n.classList.toggle("open");m.setAttribute("aria-expanded",o)});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeMenu()});
if("IntersectionObserver" in window){document.documentElement.classList.add("js");var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -5% 0px"});$$(".reveal").forEach(function(el){io.observe(el)})}

/* listings */
var grid=$("#cards");
if(grid&&window.LISTINGS){
  var f=$("#filters"),fixed=grid.getAttribute("data-category"),all=window.LISTINGS;
  var el=function(t,x,c){var e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
  if(f){
    ["location","category","type","potential"].forEach(function(k){var s=f.elements[k];all.map(function(l){return l[k]}).filter(function(v,i,a){return a.indexOf(v)===i}).sort().forEach(function(v){var o=el("option",v);o.value=v;s.appendChild(o)})});
    var q=new URLSearchParams(location.search);["location","category"].forEach(function(k){var v=q.get(k);if(v)f.elements[k].value=v});
    f.addEventListener("input",render);f.addEventListener("submit",function(e){e.preventDefault()});f.addEventListener("reset",function(){setTimeout(render)});
  }
  var dlg=$("#gallery"),imgs=[],idx=0,title="";
  function show(){var i=$("img",dlg);i.src=PHOTO(imgs[idx],1600);i.alt="Illustrative photo "+(idx+1)+" for "+title;$("#gcap").textContent="Illustrative photo "+(idx+1)+" of "+imgs.length+" – not an offered property"}
  if(dlg){$("#gprev").onclick=function(){idx=(idx+imgs.length-1)%imgs.length;show()};$("#gnext").onclick=function(){idx=(idx+1)%imgs.length;show()};$("#gclose").onclick=function(){dlg.close()}}
  function inRange(v,r){if(!r)return true;if(r==="req")return v==null;if(v==null)return false;var p=r.split("-");return v>=+p[0]&&(!p[1]||v<+p[1])}
  function render(){
    var list=all.filter(function(l){
      if(fixed&&fixed.split("|").indexOf(l.category)<0)return false;
      if(!f)return true;var e=f.elements,t=e.search.value.trim().toLowerCase();
      if(t&&[l.title,l.location,l.category,l.type,l.potential,l.desc].join(" ").toLowerCase().indexOf(t)<0)return false;
      if(["location","category","type","potential"].some(function(k){return e[k].value&&l[k]!==e[k].value}))return false;
      return inRange(l.price,e.price.value)&&inRange(l.size,e.size.value);
    });
    if(f){var s=f.elements.sort.value;if(s)list.sort(function(a,b){
      if(s==="title"||s==="location")return a[s].localeCompare(b[s]);
      var k=s.split("-")[0],d=s.indexOf("desc")>0?-1:1;if(a[k]==null)return b[k]==null?0:1;if(b[k]==null)return -1;return (a[k]-b[k])*d})}
    grid.textContent="";
    list.forEach(function(l){
      var c=el("article",null,"card"),fig=el("figure"),b=el("button");b.type="button";b.setAttribute("aria-label","Open image gallery: "+l.title);
      var im=el("img");im.src=PHOTO(l.images[0],800);im.alt=(l.demo?"Illustrative photo for ":"")+l.title;im.loading="lazy";im.width=800;im.height=500;b.appendChild(im);
      b.onclick=function(){imgs=l.images;idx=0;title=l.title;show();dlg.showModal()};
      fig.appendChild(b);if(l.demo)fig.appendChild(el("span","DEMO TEMPLATE","badge"));
      var body=el("div",null,"body");body.appendChild(el("h3",l.title));
      var dl=el("dl");[["Location",l.location],["Category",l.category],["Type",l.type],["Potential",l.potential],["Size",l.size==null?"To be confirmed":l.size.toLocaleString("en")+" m²"],["Price",l.price==null?"Price on Request":"€"+l.price.toLocaleString("en")]].forEach(function(r){dl.appendChild(el("dt",r[0]));dl.appendChild(el("dd",r[1]))});
      body.appendChild(dl);body.appendChild(el("p",l.desc));var ul=el("ul");l.highlights.forEach(function(h){ul.appendChild(el("li",h))});body.appendChild(ul);
      var bs=el("div",null,"btns"),ref=(l.demo?"the category shown as: ":"")+l.title+" ("+l.location+")";
      var a=el("a","Contact","btn");a.href=wa("Hello, I am interested in "+ref+". Please share further information.");a.target="_blank";a.rel="noopener";
      var e2=el("a","Email","btn ghost");e2.href=mail("Inquiry: "+l.title+" – "+l.location);bs.appendChild(a);bs.appendChild(e2);body.appendChild(bs);
      c.appendChild(fig);c.appendChild(body);grid.appendChild(c);
    });
    var cnt=$("#count");if(cnt)cnt.textContent=list.length?list.length+" result"+(list.length>1?"s":""):"No matching entries. Reset the filters or send us your criteria.";
  }
  render();
}

/* map */
var info=$("#mapinfo");
if(info){
  var R=JSON.parse($("#regions").textContent);
  var pick=function(k){var r=R[k];if(!r)return;$("h3",info).textContent=r[0];$("p",info).textContent=r[1];$("a",info).href="investment-opportunities.html"+(r[2]?"?location="+encodeURIComponent(r[2]):"");
    $$("[data-region]").forEach(function(e){var on=e.getAttribute("data-region")===k;if(e.tagName==="BUTTON")e.setAttribute("aria-pressed",on);else e.classList.toggle("on",on)})};
  $$("[data-region]").forEach(function(e){e.addEventListener("click",function(){pick(e.getAttribute("data-region"))})});
  pick("bar");
}

/* form */
var form=$("#inquiry");
if(form){
  var box=$("#formmsg"),btn=$("button[type=submit]",form);
  var say=function(ok,t,link){box.className="msg "+(ok?"ok":"bad");box.textContent=t;if(link){var a=document.createElement("a");a.href=link;a.textContent=" Send it by email instead.";box.appendChild(a)}};
  form.noValidate=true;
  form.addEventListener("submit",function(ev){
    ev.preventDefault();box.className="msg";var bad=null;
    $$("[required]",form).forEach(function(i){
      var ok=i.type==="checkbox"?i.checked:i.value.trim()!=="";if(ok&&i.type==="email")ok=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim());
      i.setAttribute("aria-invalid",!ok);var e=$("#"+i.id+"-err");if(e)e.textContent=ok?"":(i.type==="checkbox"?"Consent is required.":i.type==="email"?"Enter a valid email address.":"This field is required.");
      if(!ok&&!bad)bad=i});
    if(bad){bad.focus();say(false,"Please complete the highlighted fields.");return}
    var data={};new FormData(form).forEach(function(v,k){data[k]=v});
    var text=Object.keys(data).filter(function(k){return k.charAt(0)!=="_"}).map(function(k){return k+": "+data[k]}).join("\n");
    btn.disabled=true;btn.textContent="Sending…";
    var ctl=new AbortController(),timer=setTimeout(function(){ctl.abort()},20000);
    fetch(S.FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data),signal:ctl.signal})
      .then(function(r){return r.json().then(function(j){if(!r.ok||String(j.success)!=="true")throw new Error(j.message||"Rejected")})})
      .then(function(){form.reset();say(true,"Thank you. Your inquiry has been sent. We will reply to the email address you provided.")})
      .catch(function(){say(false,"Your inquiry could not be sent. Please use WhatsApp or email.",mail("Investment inquiry",text))})
      .then(function(){clearTimeout(timer);btn.disabled=false;btn.textContent="Send inquiry"});
  });
}
})();
