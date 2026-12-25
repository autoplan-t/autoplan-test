const DEFAULT_PROFILES=[
 {id:"me",name:"Ich",color:"#3977D5"},
 {id:"wife",name:"Meine Frau",color:"#A45BC7"},
 {id:"mother",name:"Meine Mutter",color:"#27966F"}
];
const KEYS={profiles:"autoplan.test.profiles",vehicle:"autoplan.test.vehicle",view:"autoplan.test.view",active:"autoplan.test.active"};
const $=id=>document.getElementById(id);
let profiles=readProfiles();
let activeId=localStorage.getItem(KEYS.active)||"me";
let vehicle=localStorage.getItem(KEYS.vehicle)||"Auto 1";
let view=localStorage.getItem(KEYS.view)||"week";
let selectedDate=new Date();
function readProfiles(){try{const p=JSON.parse(localStorage.getItem(KEYS.profiles));return Array.isArray(p)&&p.length===3?p:DEFAULT_PROFILES}catch{return DEFAULT_PROFILES}}
function saveProfiles(){localStorage.setItem(KEYS.profiles,JSON.stringify(profiles));$("savedMessage").classList.remove("hidden");setTimeout(()=>$("savedMessage").classList.add("hidden"),1500);renderProfiles()}
function renderProfiles(){
 const buttons=$("profileButtons");buttons.innerHTML="";
 profiles.forEach(p=>{const b=document.createElement("button");b.className="profile-btn"+(p.id===activeId?" active":"");b.innerHTML=`<span class="dot" style="background:${p.color}"></span>`;b.append(document.createTextNode(p.name));b.onclick=()=>{activeId=p.id;localStorage.setItem(KEYS.active,activeId);renderProfiles()};buttons.append(b)});
 $("activeName").textContent=(profiles.find(p=>p.id===activeId)||profiles[0]).name;
 const settings=$("profileSettings");settings.innerHTML="";
 profiles.forEach(p=>{const row=document.createElement("div");row.className="profile-edit";const name=document.createElement("input");name.type="text";name.maxLength=24;name.value=p.name;name.setAttribute("aria-label","Profilname");name.onchange=()=>{p.name=name.value.trim()||p.name;saveProfiles()};const color=document.createElement("input");color.type="color";color.value=p.color;color.setAttribute("aria-label","Profilfarbe");color.oninput=()=>{p.color=color.value;saveProfiles()};row.append(name,color);settings.append(row)});
}
function renderCalendar(){
 $("vehicleLabel").textContent=vehicle.toUpperCase();$("currentVehicle").textContent=vehicle;
 $("monthLabel").textContent=new Intl.DateTimeFormat("de-DE",{month:"long",year:"numeric"}).format(selectedDate);
 document.querySelectorAll(".vehicle-tab").forEach(b=>b.classList.toggle("active",b.dataset.vehicle===vehicle));
 document.querySelectorAll(".view-tabs button").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 const start=new Date(selectedDate);if(view==="week")start.setDate(start.getDate()-((start.getDay()+6)%7));
 const count=view==="week"?7:1;const days=$("days");days.innerHTML="";days.classList.toggle("single",view==="day");
 for(let i=0;i<count;i++){const d=new Date(start);d.setDate(start.getDate()+i);const el=document.createElement("button");el.type="button";el.className="day"+(d.toDateString()===new Date().toDateString()?" today":"");el.setAttribute("aria-label",new Intl.DateTimeFormat("de-DE",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(d));if(view==="week"){el.title="Tag öffnen";el.onclick=()=>{selectedDate=new Date(d);view="day";localStorage.setItem(KEYS.view,view);renderCalendar()}}else{el.disabled=true}const weekday=document.createElement("span");weekday.textContent=new Intl.DateTimeFormat("de-DE",{weekday:"short"}).format(d);const number=document.createElement("b");number.textContent=d.getDate();el.append(weekday,number);days.append(el)}
}
$("settingsBtn").onclick=()=>{const panel=$("settingsPanel");panel.classList.toggle("hidden");$("settingsBtn").setAttribute("aria-expanded",String(!panel.classList.contains("hidden")))};
document.querySelectorAll(".vehicle-tab").forEach(b=>b.onclick=()=>{vehicle=b.dataset.vehicle;localStorage.setItem(KEYS.vehicle,vehicle);renderCalendar()});
document.querySelectorAll(".view-tabs button").forEach(b=>b.onclick=()=>{view=b.dataset.view;localStorage.setItem(KEYS.view,view);renderCalendar()});
$("prevBtn").onclick=()=>{selectedDate.setDate(selectedDate.getDate()+(view==="week"?-7:-1));renderCalendar()};
$("nextBtn").onclick=()=>{selectedDate.setDate(selectedDate.getDate()+(view==="week"?7:1));renderCalendar()};
$("todayBtn").onclick=()=>{selectedDate=new Date();renderCalendar()};
renderProfiles();renderCalendar();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.error))}
if(!window.matchMedia("(display-mode: standalone)").matches && /Android/i.test(navigator.userAgent))$("installHint").classList.remove("hidden");
