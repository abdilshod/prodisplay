/* =================================================================
   SHU YERGA O‘ZINGIZNING MA’LUMOTLARINGIZNI YOZING / ВПИШИТЕ СВОИ ДАННЫЕ
   ================================================================= */
var CONTACT = {
  phone: "+998909365656",
  telegram: "ProDispleyumid",
  instagram: "prodispley"
};

/* HAMKORLAR — yangi hamkor qo‘shish uchun bitta qator qo‘shing. */
var PARTNERS = [
  {name:"iMarkaz",         instagram:"imarkaz.uz",     site:"https://imarkaz.uz",     logo:"imarkaz.webp"},
  {name:"iMarkaz Academy", instagram:"imarkazacademy", site:"",                       logo:"imarkaz-academy.webp"},
  {name:"Mega Idea",       instagram:"mega_idea_plus", site:"",                       logo:"megaidea.webp"},
  {name:"Appleusta.uz",    instagram:"appleusta.uz",   site:"https://appleusta.uz",   logo:"appleusta.webp"},
  {name:"iXpert",          instagram:"gayratixpert",   site:"",                       logo:"ixpert.webp"},
  {name:"Promodul_uz",     instagram:"promodul_uz",    site:"",                       logo:"promodul.webp"},
  {name:"ifixitpro.uz",    instagram:"ifixitpro.uz",   site:"https://ifixitpro.uz",   logo:"ifixitpro.webp"},
  {name:"iproservice.uz",  instagram:"iproservice.uz", site:"https://iproservice.uz", logo:"iproservice.webp"},
  {name:"TehnoMobile",     instagram:"tehnmobile",     site:"https://www.tehnomobile.uz", telegram:"tehnomobile", extra:{label:"Dilshod", url:"https://instagram.com/dilshod.techexpert"}, logo:"tehnomobile.webp"}
];

var APP_BASE=(function(){
  var s=document.currentScript||(function(){var ss=document.getElementsByTagName("script");return ss[ss.length-1]})();
  return s.src.replace(/app\.js(\?.*)?$/,"");
})();

var ICON_IG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
var ICON_WEB='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>';
var ICON_TG='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 3.5 2.8 10.9c-1 .4-1 1.8.1 2.1l4.4 1.4 1.7 5.3c.2.6 1 .8 1.4.3l2.4-2.6 4.6 3.4c.6.4 1.5.1 1.6-.6l3-16.7c.2-.9-.7-1.6-1.5-1.3zM8.6 13.8l9.4-6.6c.3-.2.6.1.3.4l-7.8 7.5c-.3.3-.5.7-.5 1.1l-.2 2.5-1.2-4.9z"/></svg>';

function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function mono(n){var w=n.replace(/[._].*$/,"").split(/\s+/);return w.length>1?(w[0][0]+w[1][0]):w[0].slice(0,2)}

/* labels: {site:"Sayt"|"Сайт", tag:"Hamkor"|"Партнёр"} — joriy til uchun */
function renderPartners(labels){
  var g=document.getElementById("pg");if(!g)return;
  g.innerHTML=PARTNERS.map(function(p){
    var ig=(p.instagram||"").replace(/^@/,"").replace(/^https?:\/\/(www\.)?instagram\.com\//,"").replace(/\/$/,"");
    var site=p.site||"";var host=site.replace(/^https?:\/\//,"").replace(/\/$/,"");
    var links="";
    if(ig)links+='<a class="ig" href="https://www.instagram.com/'+encodeURIComponent(ig)+'/" target="_blank" rel="noopener">'+ICON_IG+'Instagram</a>';
    if(p.telegram)links+='<a href="https://t.me/'+encodeURIComponent(p.telegram.replace(/^@/,""))+'" target="_blank" rel="noopener">'+ICON_TG+'Telegram</a>';
    if(p.extra)links+='<a href="'+esc(p.extra.url)+'" target="_blank" rel="noopener">'+ICON_IG+esc(p.extra.label)+'</a>';
    if(site)links+='<a href="'+esc(site)+'" target="_blank" rel="noopener">'+ICON_WEB+esc(labels.site)+'</a>';
    var sub=ig?"@"+ig:(host||labels.tag);
    return '<article class="pc"><figure class="plogo"><span class="in"><span class="mono" aria-hidden="true">'+esc(mono(p.name))+'</span>'+
     (p.logo?'<img src="'+APP_BASE+'img/partners/'+esc(p.logo)+'" alt="'+esc(p.name)+'" loading="lazy" onload="this.classList.add(\'ok\')" onerror="this.remove()">':'')+
     '</span></figure><h3>'+esc(p.name)+'</h3><span class="handle">'+esc(sub)+'</span>'+(links?'<div class="plinks">'+links+'</div>':'')+'</article>';
  }).join("");
}

(function(){
  var p=CONTACT.phone.replace(/[^+\d]/g,""),t=CONTACT.telegram.replace(/^@/,""),ig=CONTACT.instagram.replace(/^@/,"");
  document.querySelectorAll("[data-tel]").forEach(function(a){if(p)a.href="tel:"+p});
  document.querySelectorAll("[data-tg]").forEach(function(a){if(t)a.href="https://t.me/"+t;else if(p)a.href="https://t.me/"+p;else a.style.display="none"});
  var A=document.getElementById("phoneA");
  if(A){if(p){A.href="tel:"+p;A.textContent=p.replace(/^(\+998)(\d{2})(\d{3})(\d{2})(\d{2})$/,"$1 $2 $3 $4 $5")}else{var r1=document.getElementById("r1");if(r1)r1.style.display="none"}}
  var B=document.getElementById("tgA");
  if(B&&t){B.href="https://t.me/"+t;B.textContent="@"+t;document.getElementById("r2").style.display="contents"}
  var C=document.getElementById("igA");
  if(C&&ig){C.href="https://www.instagram.com/"+ig+"/";C.textContent="@"+ig;document.getElementById("r4").style.display="contents"}
  if(!p)document.querySelectorAll("[data-call]").forEach(function(a){a.style.display="none"});
  var yr=document.getElementById("yr");if(yr)yr.textContent=new Date().getFullYear();
  renderPartners(window.LANG_LABELS||{site:"Site",tag:"Partner"});
})();
