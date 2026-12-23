"use strict";
var CFG={api:"https://script.google.com/macros/s/AKfycbwdx1HadTitpGXy_qefae-zlK0DI0wTq4EgeLMvVjaiRAuOT4DjlYB_B1TgillZBJllZw/exec",survey:"https://vuw.au1.qualtrics.com/jfe/form/SV_8iXD6kONJpxpiaq",sid:"SV_8iXD6kONJpxpiaq",origin:"https://vuw.au1.qualtrics.com"};
var TX={
TH:{title:"บันทึกการทำงานรายวัน",hello:"สวัสดี มาเริ่มกันเลย",intro:"ตอบสั้น ๆ วันละ 2 ครั้ง เป็นเวลา 10 วันทำการ แอปจะแจ้งเตือนเมื่อถึงเวลา",nick:"ตั้งชื่อเล่นที่ไม่ใช่ชื่อจริง",ph:"เช่น มะม่วงหวาน",team:"รหัสทีม (ถ้ามี)",start:"เริ่มใช้งาน",once:"ตั้งครั้งเดียว ไม่ต้องกรอกอีก",have:"เคยสมัครแล้วในเครื่องอื่น",
 taken:"มีคนใช้ชื่อนี้แล้ว ลองชื่ออื่น หรือแตะชื่อด้านล่าง",short:"กรุณาตั้งชื่ออย่างน้อย 2 ตัวอักษร",busy:"ขณะนี้มีผู้สมัครจำนวนมาก กรุณาลองใหม่ภายหลัง",net:"เชื่อมต่อไม่ได้ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง",
 iosT:"ติดตั้งแอปก่อนเริ่ม",iosP:"iPhone และ iPad จะแจ้งเตือนได้เมื่อเพิ่มแอปไว้ที่หน้าจอโฮม",ios1:"แตะปุ่มแชร์ (สี่เหลี่ยมมีลูกศรชี้ขึ้น)",ios2:"เลือก “เพิ่มไปยังหน้าจอโฮม” แล้วแตะ “เพิ่ม”",ios3:"เปิดแอป Work Diary จากหน้าจอโฮม แล้วตั้งชื่อเล่น",iosSkip:"ใช้งานต่อโดยไม่ติดตั้ง (ไม่มีการแจ้งเตือน)",
 inapp:"กรุณาเปิดหน้านี้ใน Chrome หรือ Safari",inappP:"แตะเมนูของแอปนี้ แล้วเลือกเปิดในเบราว์เซอร์",
 inst:"ติดตั้งแอปในเครื่องนี้",instP:"จะมีไอคอนให้เปิดได้ทันที",
 alT:"เปิดการแจ้งเตือน",alP:"เราจะเตือนวันทำการละ 2 ครั้ง และเตือนซ้ำ 1 ครั้งถ้ายังไม่ได้ตอบ",alB:"เปิดการแจ้งเตือน",alDeny:"การแจ้งเตือนถูกปิดอยู่ กรุณาเปิดในการตั้งค่าของเครื่องสำหรับแอปนี้",alNo:"เบราว์เซอร์นี้แจ้งเตือนไม่ได้ กรุณาใช้การเตือนในปฏิทินแทน",alOn:"เปิดการแจ้งเตือนแล้ว กำลังส่งข้อความทดสอบ",
 day:"วันที่ {n} จาก 10 วัน",base:"แบบสอบถามครั้งแรก",baseP:"ตอบครั้งเดียว",go:"เริ่มตอบ",am:"ถึงเวลาตอบช่วงพักเที่ยง",pm:"ถึงเวลาตอบก่อนเลิกงาน",amN:"ช่วงพักเที่ยง",pmN:"ก่อนเลิกงาน",
 done:"เรียบร้อยแล้ว ขอบคุณ",next:"ครั้งต่อไป {d} เวลา {t} น.",wait:"ยังไม่ถึงเวลาตอบ",end:"ครบ 10 วันแล้ว ขอบคุณที่ร่วมบันทึก",prog:"ความคืบหน้าของท่าน",ams:"เที่ยง",pms:"เย็น",
 set:"ตั้งค่า",tAM:"เตือนช่วงเที่ยง",tPM:"เตือนก่อนเลิกงาน",saved:"บันทึกแล้ว",test:"ทดสอบการแจ้งเตือน",tested:"ส่งแล้ว ข้อความควรมาถึงภายในไม่กี่วินาที",cal:"เพิ่มการเตือนลงในปฏิทิน",other:"ใช้ในเครื่องอื่นด้วย",otherP:"ในเครื่องใหม่ เลือก “เคยสมัครแล้วในเครื่องอื่น” แล้วกรอกชื่อเล่นกับรหัสนี้ภายใน 10 นาที",
 pairT:"เชื่อมกับเครื่องเดิม",pairP:"ในเครื่องเดิม เปิด ตั้งค่า แล้วแตะ “ใช้ในเครื่องอื่นด้วย” เพื่อดูรหัส",pairC:"รหัส 6 หลัก",pairB:"เชื่อมต่อ",pairE:"ชื่อเล่นหรือรหัสไม่ถูกต้อง",back:"ย้อนกลับ",leave:"ถอนตัวจากการศึกษา",leaveQ:"แตะอีกครั้งเพื่อยืนยันการถอนตัว",left:"ท่านถอนตัวแล้ว จะไม่มีการแจ้งเตือนอีก ขอบคุณ",rejoin:"กลับมาเข้าร่วม",other_lang:"English",prev:"ยังไม่ได้เปิดใช้แบบสอบถาม"},
EN:{title:"Daily work diary",hello:"Hello, let's begin",intro:"Two short check-ins a day for 10 working days. The app reminds you when it is time.",nick:"Choose a nickname, not your real name",ph:"e.g. sweetmango",team:"Team code (if you have one)",start:"Start",once:"You only do this once.",have:"I already signed up on another device",
 taken:"Someone already uses this name. Try another, or tap one below.",short:"Please use at least 2 characters",busy:"Many people are signing up. Please try again later.",net:"No connection. Check your internet and try again.",
 iosT:"Install the app first",iosP:"iPhone and iPad can only remind you once the app is on the Home Screen.",ios1:"Tap the Share button (a square with an arrow pointing up)",ios2:"Choose “Add to Home Screen”, then tap “Add”",ios3:"Open Work Diary from the Home Screen and choose your nickname",iosSkip:"Continue without installing (no reminders)",
 inapp:"Please open this page in Chrome or Safari",inappP:"Tap this app's menu and choose to open in your browser.",
 inst:"Install the app on this device",instP:"You get an icon to open it straight away.",
 alT:"Turn on reminders",alP:"Two reminders each working day, and one more if you have not answered yet.",alB:"Turn on reminders",alDeny:"Notifications are blocked. Please allow them for this app in your device settings.",alNo:"This browser cannot send reminders. Please use calendar reminders instead.",alOn:"Reminders are on. Sending you a test now.",
 day:"Day {n} of 10",base:"First questions",baseP:"You answer these once.",go:"Start",am:"Time for your lunch check-in",pm:"Time for your end-of-work check-in",amN:"Lunch",pmN:"End of work",
 done:"All done, thank you",next:"Next: {d} at {t}",wait:"Not time yet",end:"All 10 days are finished. Thank you for keeping the diary.",prog:"Your progress",ams:"Lunch",pms:"End",
 set:"Settings",tAM:"Lunch reminder",tPM:"End-of-work reminder",saved:"Saved",test:"Send a test reminder",tested:"Sent. It should arrive in a few seconds.",cal:"Add reminders to my calendar",other:"Use on another device too",otherP:"On the new device, choose “I already signed up on another device” and enter your nickname and this code within 10 minutes.",
 pairT:"Connect to my other device",pairP:"On the first device, open Settings and tap “Use on another device too” to see the code.",pairC:"6-digit code",pairB:"Connect",pairE:"The nickname or code is not right",back:"Back",leave:"Stop taking part",leaveQ:"Tap again to confirm you want to stop",left:"You have stopped taking part. There will be no more reminders. Thank you.",rejoin:"Take part again",other_lang:"ภาษาไทย",prev:"The survey is not open yet"}};
var A=document.getElementById("app"),mem={},me=null,vkey=null,inst=null,view="home",openS=null,skipIos=false;
function get(k){try{var v=localStorage.getItem("wd_"+k);return v===null?mem[k]||null:v;}catch(e){return mem[k]||null;}}
function put(k,v){mem[k]=v;try{v===null?localStorage.removeItem("wd_"+k):localStorage.setItem("wd_"+k,v);}catch(e){}}
var lk=new URLSearchParams(location.search).get("lang"),lang=(lk||get("lang")||"TH").toUpperCase()==="EN"?"EN":"TH";if(lk)put("lang",lang);
function t(k,o){var s=TX[lang][k];for(var x in o||{})s=s.replace("{"+x+"}",o[x]);return s;}
var ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),app=navigator.standalone===true||matchMedia("(display-mode: standalone)").matches,inapp=/ Line\/|FBAN|FBAV|Instagram|MicroMessenger/i.test(ua);
if(/ Line\//i.test(ua)&&location.search.indexOf("openExternalBrowser")<0)location.replace(location.pathname+(location.search?location.search+"&":"?")+"openExternalBrowser=1");
function E(tag,o,kids){var e=document.createElement(tag);o=o||{};for(var k in o){if(k==="text")e.textContent=o[k];else if(k==="on")e.onclick=o[k];else if(k==="cls")e.className=o[k];else e.setAttribute(k,o[k]);}(kids||[]).forEach(function(c){if(c)e.appendChild(c);});return e;}
function toast(x){var b=document.getElementById("toast");b.textContent=x;b.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(function(){b.style.display="none";},4200);}
function call(o){return fetch(CFG.api,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(o)}).then(function(r){return r.json();});}
function auth(op,o){o=o||{};o.op=op;o.token=get("token");return call(o);}
function clock(){var p={};new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value;});return{d:p.year+"-"+p.month+"-"+p.day,h:p.hour+":"+p.minute};}
function nice(iso){return new Intl.DateTimeFormat(lang==="TH"?"th-TH":"en-GB",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"}).format(new Date(iso+"T00:00:00Z"));}
function state(){var c=clock(),i=me.days.indexOf(c.d),k=function(s){return me.done[(i+1)+s];};
  if(i>=0){if(c.h>="11:00"&&c.h<"15:00"&&!k("AM"))return{s:"AM",i:i};if(c.h>="15:00"&&!k("PM"))return{s:"PM",i:i};}
  var n=null;if(i>=0&&c.h<"11:00")n=[c.d,me.am];else if(i>=0&&c.h<"15:00")n=[c.d,me.pm];else{var f=me.days.filter(function(d){return d>c.d;})[0];if(f)n=[f,me.am];}
  return{s:null,i:i,next:n,over:!n,did:i>=0&&(k("AM")||k("PM"))};}
function start(s,i){if(!/^https/.test(CFG.survey)){toast(t("prev"));return;}
  var q="?Session="+s+"&ParticipantID="+encodeURIComponent(me.id)+"&Cohort=1&Team="+encodeURIComponent(me.team||"")+"&DiaryStart="+me.days[0]+"&Q_Language="+lang;if(s!=="BASELINE")q+="&StudyDay="+(i+1)+"&DiaryDate="+me.days[i];
  openS={s:s,d:s==="BASELINE"?"":me.days[i]};var b=document.getElementById("sv"),f=b.querySelector("iframe");if(f)f.remove();b.appendChild(E("iframe",{src:CFG.survey+q,title:t("title")}));b.classList.add("on");}
function closeS(){var b=document.getElementById("sv"),f=b.querySelector("iframe");if(f)f.remove();b.classList.remove("on");}
document.getElementById("svx").onclick=function(){closeS();openS=null;refresh();};
addEventListener("message",function(e){if(e.origin!==CFG.origin||typeof e.data!=="string"||!openS)return;
  if(e.data==="diary:declined"){openS=null;auth("leave").then(function(r){if(r.ok)me=r;setTimeout(function(){closeS();draw();},1500);});return;}
  if(e.data.indexOf("QualtricsEOS|"+CFG.sid)===0){var o=openS;openS=null;put("pend",JSON.stringify(o));if(o.s==="BASELINE")me.baseline=true;else me.done[(me.days.indexOf(o.d)+1)+o.s]=1;flush();setTimeout(function(){closeS();draw();toast(t("done"));},900);}});
function flush(){var p=get("pend");if(!p||!get("token"))return;var o=JSON.parse(p);auth("done",{session:o.s,date:o.d}).then(function(r){if(r.ok||r.error==="day"){put("pend",null);if(r.ok)me=r;}}).catch(function(){});}
function b64(s){s=s.replace(/-/g,"+").replace(/_/g,"/");var r=atob(s+"===".slice((s.length+3)%4)),a=new Uint8Array(r.length);for(var i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a;}
function canPush(){return"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window;}
function alarms(btn){if(!canPush()){toast(t("alNo"));return;}btn.disabled=true;
  Notification.requestPermission().then(function(p){if(p!=="granted"){toast(t("alDeny"));throw 0;}return navigator.serviceWorker.ready;})
  .then(function(g){return g.pushManager.getSubscription().then(function(s){return s||g.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(vkey)});});})
  .then(function(s){return auth("sub",{endpoint:s.endpoint});}).then(function(r){if(!r.ok)throw 1;me=r;put("al","1");swState();draw();toast(t("alOn"));auth("test");})
  .catch(function(e){btn.disabled=false;if(e!==0)toast(t("net"));});}
function swState(){if("caches"in window)caches.open("wd-state").then(function(c){c.put("lang",new Response(lang));}).catch(function(){});}
function ics(){var L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Work Diary//TH"],u=location.origin+location.pathname;me.days.forEach(function(d,i){[["AM",me.am],["PM",me.pm]].forEach(function(x){var z=d.replace(/-/g,"")+"T"+x[1].replace(":","")+"00",w=new Date(d+"T"+x[1]+":00+07:00").toISOString().replace(/[-:]|\.\d+/g,"");
  L.push("BEGIN:VEVENT","UID:"+me.id+"-"+z+"@workdiary","DTSTAMP:"+w,"DTSTART:"+w,"DURATION:PT5M","SUMMARY:"+t("title")+" "+(i+1)+"/10","DESCRIPTION:"+u,"URL:"+u,"BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+t("title"),"TRIGGER:PT0M","END:VALARM","END:VEVENT");});});
  L.push("END:VCALENDAR");var a=E("a",{href:URL.createObjectURL(new Blob([L.join("\r\n")],{type:"text/calendar"})),download:"work-diary.ics"});document.body.appendChild(a);a.click();a.remove();}
function top_(){return E("header",{},[E("b",{text:me?me.nick:t("title")}),E("button",{cls:"lnk",text:t("other_lang"),on:function(){lang=lang==="TH"?"EN":"TH";put("lang",lang);if(location.search)try{history.replaceState(null,"",location.pathname);}catch(e){}swState();if(me)auth("lang",{lang:lang}).catch(function(){});draw();}})]);}
function card(cls,k){return E("section",{cls:"card "+(cls||"")},k);}
function draw(){document.documentElement.lang=lang.toLowerCase();A.innerHTML="";A.appendChild(top_());
  if(!me){if(inapp&&!/ Line\//i.test(ua))return A.appendChild(card("main",[E("h1",{text:t("inapp")}),E("p",{text:t("inappP")})]));if(ios&&!app&&!skipIos)return iosP();return view==="pair"?pair():sign();}
  if(me.left)return A.appendChild(card("",[E("h1",{text:t("left")}),E("button",{cls:"sec",text:t("rejoin"),on:function(){me.left=false;draw();}})]));home();}
function iosP(){A.appendChild(card("",[E("h1",{text:t("iosT")}),E("p",{text:t("iosP")}),E("ol",{cls:"steps"},["ios1","ios2","ios3"].map(function(k){return E("li",{},[E("span",{text:t(k)})]);})),E("button",{cls:"lnk",text:t("iosSkip"),on:function(){skipIos=true;draw();}})]));}
function sign(){var n=E("input",{type:"text",id:"n",maxlength:"20",autocomplete:"off",placeholder:t("ph")}),g=E("input",{type:"text",id:"g",maxlength:"12",autocomplete:"off"}),er=E("p",{cls:"err",role:"alert"}),ch=E("div",{cls:"chips"}),b=E("button",{cls:"big",text:t("start"),on:go});g.value=new URLSearchParams(location.search).get("team")||"";er.hidden=true;
  function go(){if(n.value.trim().length<2){er.hidden=false;er.textContent=t("short");n.focus();return;}b.disabled=true;er.hidden=true;ch.innerHTML="";
    call({op:"signup",nick:n.value,team:g.value,lang:lang}).then(function(r){b.disabled=false;if(r.ok){put("token",r.token);me=r;swState();draw();return;}er.hidden=false;er.textContent=t(r.error==="taken"?"taken":r.error==="short"?"short":"busy");(r.suggest||[]).forEach(function(s){ch.appendChild(E("button",{type:"button",text:s,on:function(){n.value=s;go();}}));});}).catch(function(){b.disabled=false;er.hidden=false;er.textContent=t("net");});}
  n.onkeydown=function(e){if(e.key==="Enter")go();};
  A.appendChild(card("",[E("h1",{text:t("hello")}),E("p",{text:t("intro")}),E("label",{for:"n",text:t("nick")}),n,er,ch,E("label",{for:"g",text:t("team")}),g,b,E("p",{cls:"mut",text:t("once"),style:"margin:12px 0 0;text-align:center"})]));
  A.appendChild(E("button",{cls:"lnk",text:t("have"),on:function(){view="pair";draw();}}));}
function pair(){var n=E("input",{type:"text",id:"n",maxlength:"20",autocomplete:"off"}),c=E("input",{type:"text",id:"c",inputmode:"numeric",maxlength:"6",autocomplete:"off"}),er=E("p",{cls:"err",role:"alert"}),b=E("button",{cls:"big",text:t("pairB"),on:function(){b.disabled=true;call({op:"pair",nick:n.value,code:c.value.trim()}).then(function(r){b.disabled=false;if(r.ok){put("token",r.token);me=r;view="home";swState();draw();}else{er.hidden=false;er.textContent=t("pairE");}}).catch(function(){b.disabled=false;er.hidden=false;er.textContent=t("net");});}});er.hidden=true;
  A.appendChild(card("",[E("h1",{text:t("pairT")}),E("p",{text:t("pairP")}),E("label",{for:"n",text:t("nick")}),n,E("label",{for:"c",text:t("pairC")}),c,er,b,E("button",{cls:"lnk",text:t("back"),on:function(){view="home";draw();}})]));}
function home(){var x=state(),bits=[];
  if(!me.baseline)bits=[E("h1",{text:t("base")}),E("p",{text:t("baseP")}),E("button",{cls:"big",text:t("go"),on:function(){start("BASELINE");}})];
  else if(x.s)bits=[E("p",{cls:"mut",text:t("day",{n:x.i+1})}),E("h1",{text:t(x.s.toLowerCase())}),E("button",{cls:"big",text:t("go"),on:function(){start(x.s,x.i);}})];
  else if(x.over)bits=[E("h1",{text:t("end")})];
  else bits=[E("h1",{text:x.did?t("done"):t("wait")}),E("p",{text:t("next",{d:nice(x.next[0]),t:x.next[1]}),style:"margin:0"})];
  A.appendChild(card("main",bits));
  if(inst)A.appendChild(card("",[E("h2",{text:t("inst")}),E("p",{text:t("instP")}),E("button",{cls:"sec",text:t("inst"),on:function(){inst.prompt();inst.userChoice.then(function(){inst=null;draw();});}})]));
  var on=canPush()&&Notification.permission==="granted"&&get("al")&&me.alarms;
  if(!on&&!x.over){var k=[E("h2",{text:t("alT")}),E("p",{text:canPush()?t("alP"):t("alNo")})];if(canPush()){var ab=E("button",{cls:"big",text:t("alB"),on:function(){alarms(ab);}});if(!vkey)ab.disabled=true;ab.id="ab";k.push(ab);}else k.push(E("button",{cls:"sec",text:t("cal"),on:ics}));A.appendChild(card("",k));}
  var g=E("div",{cls:"grid"}),c=clock();g.appendChild(E("span",{}));for(var i=1;i<=10;i++)g.appendChild(E("span",{text:String(i)}));["AM","PM"].forEach(function(s){g.appendChild(E("span",{text:t(s.toLowerCase()+"s")}));for(var i=1;i<=10;i++){var d=me.done[i+s];g.appendChild(E("i",{cls:(d?"on":"")+(me.days[i-1]===c.d?" now":""),text:d?"✓":"","aria-label":i+" "+t(s.toLowerCase()+"s")+(d?" ✓":"")}));}});
  A.appendChild(card("",[E("h2",{text:t("prog")}),g]));
  function sel(id,a,b,v){var s=E("select",{id:id});for(var m=a;m<=b;m+=30){var h=("0"+Math.floor(m/60)).slice(-2)+":"+("0"+m%60).slice(-2);s.appendChild(E("option",{value:h,text:h}));}s.value=v;s.onchange=function(){auth("times",{am:sa.value,pm:sp.value}).then(function(r){if(r.ok){me=r;toast(t("saved"));}}).catch(function(){toast(t("net"));});};return s;}
  var sa=sel("ta",660,840,me.am),sp=sel("tp",900,1200,me.pm),oc=E("div"),lv=E("button",{cls:"lnk",text:t("leave"),style:"color:#a3341c",on:function(){if(!lv.dataset.q){lv.dataset.q=1;lv.textContent=t("leaveQ");return;}auth("leave").then(function(r){if(r.ok){me=r;put("al",null);draw();}});}});
  A.appendChild(E("details",{cls:"card"},[E("summary",{text:t("set")}),E("div",{},[E("div",{cls:"row"},[E("div",{},[E("label",{for:"ta",text:t("tAM")}),sa]),E("div",{},[E("label",{for:"tp",text:t("tPM")}),sp])]),
    on?E("button",{cls:"sec",text:t("test"),on:function(){auth("test").then(function(){toast(t("tested"));}).catch(function(){toast(t("net"));});}}):null,E("button",{cls:"sec",text:t("cal"),on:ics}),
    E("button",{cls:"sec",text:t("other"),on:function(){auth("code").then(function(r){if(!r.ok)return;oc.innerHTML="";oc.appendChild(E("p",{cls:"code",text:r.code,style:"margin:14px 0 4px"}));oc.appendChild(E("p",{cls:"mut",text:t("otherP")}));}).catch(function(){toast(t("net"));});}}),oc,lv])]));}
function refresh(){if(!get("token"))return draw();return auth("me").then(function(r){if(r.ok){me=r;put("me",JSON.stringify(r));if(r.lang!==lang&&!get("lang"))lang=r.lang;}else if(r.error==="token"){put("token",null);me=null;}draw();}).catch(function(){var o=get("me");if(o&&!me)me=JSON.parse(o);draw();toast(t("net"));});}
addEventListener("beforeinstallprompt",function(e){e.preventDefault();inst=e;if(me)draw();});
document.addEventListener("visibilitychange",function(){if(!document.hidden&&!openS&&me)refresh();});
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});
if(get("me")&&get("token"))try{me=JSON.parse(get("me"));}catch(e){}
if(lk)swState();draw();if(get("token")){refresh();flush();}
call({op:"key"}).then(function(r){vkey=r.key;var b=document.getElementById("ab");if(b)b.disabled=false;}).catch(function(){});
