const MONTHS = [ 
 {name:"January",file:"january.jpg",artist:"Indusavi",title:"Let’s Protect the Beauty of Nature",age:"To be confirmed",motion:"motion-drift",quote:"Protecting wildlife and natural habitats keeps our world beautiful.",video:"assets/video/january.mp4"},
 {name:"February",file:"february.jpg",artist:"Risindee",title:"Let’s Protect the Beauty of Nature",age:"To be confirmed",motion:"motion-float",quote:"Like raindrops, little acts of kindness help our world grow.",video:"assets/video/february.mp4"},
 {name:"March",file:"march.jpg",artist:"Kushani",title:"Let’s Protect the Beauty of Nature",age:"To be confirmed",motion:"motion-sway",quote:"Let the wind remind us that change can bring new life.",video:"assets/video/march.mp4"},
 {name:"April",file:"april.jpg",artist:"Manuthmi",title:"Let’s Protect the Beauty of Nature",age:"To be confirmed",motion:"motion-zoom",quote:"A greener tomorrow begins with the seeds we plant today.",video:"assets/video/april.mp4"},
 {name:"May",file:"may.jpg",artist:"Chamathsara",title:"Let’s Protect the Beauty of Nature",age:"To be confirmed",motion:"motion-pan",quote:"The beauty of nature is a gift worth protecting together.",video:"assets/video/may.mp4"},
 {name:"June",file:"june.jpg",artist:"Sivakumar Prannavi",featuredBy:"Sivakumar",title:"Let’s Protect the Beauty of Nature",age:"To be confirmed",motion:"motion-drift",quote:"Keep our rivers flowing clear, and life will continue to flourish.",video:"assets/video/june.mp4"},
 {name:"July",file:"july.jpg",artist:"Sujath",title:"Let’s Protect the Beauty of Nature",age:"To be confirmed",motion:"motion-float",quote:"Reach for the sky while keeping your roots close to nature.",video:"assets/video/july.mp4"},
 {name:"August",file:"august.jpg",artist:"Semina",title:"Let’s Protect the Beauty of Nature",age:"To be confirmed",motion:"motion-sway",quote:"Every leaf tells a story; let us make it one of renewal.",video:"assets/video/august.mp4"},
 {name:"September",file:"september.jpg",artist:"Maneesha",title:"Let’s Protect the Beauty of Nature",age:"To be confirmed",motion:"motion-zoom",quote:"A world full of colour begins with a healthy natural world.",video:"assets/video/september.mp4"},
 {name:"October",file:"october.jpg",artist:"Senuka",title:"Let’s Protect the Beauty of Nature",age:"To be confirmed",motion:"motion-pan",quote:"Protect the places where wildlife, wonder and imagination belong.",video:"assets/video/october.mp4"},
 {name:"November",file:"november.jpg",artist:"Savidya",title:"Let’s Protect the Beauty of Nature",age:"To be confirmed",motion:"motion-drift",quote:"The earth is our shared home; let every choice show that we care.",video:"assets/video/november.mp4"},
 {name:"December",file:"december.jpg",artist:"Chanudi",title:"Let’s Protect the Beauty of Nature",age:"To be confirmed",motion:"motion-float",quote:"Carry the beauty of nature into every new beginning.",video:"assets/video/december.mp4"},
];  

const HOLIDAYS = {
 "2027-01-15":{name:"Tamil Thai Pongal Day",public:true,bank:true,mercantile:true},
 "2027-01-22":{name:"Duruthu Full Moon Poya Day",public:true,bank:true,poya:true},
 "2027-02-04":{name:"Independence Day",public:true,bank:true,mercantile:true},
 "2027-02-20":{name:"Nawam Full Moon Poya Day",public:true,bank:true,poya:true},
 "2027-03-06":{name:"Maha Sivarathri Day",public:true,bank:true},
 "2027-03-10":{name:"Id-Ul-Fitr (Ramazan Festival Day)",public:true,bank:true},
 "2027-03-22":{name:"Medin Full Moon Poya Day",public:true,bank:true,poya:true},
 "2027-03-26":{name:"Good Friday",public:true,bank:true},
 "2027-04-13":{name:"Day Prior to Sinhala and Tamil New Year Day",public:true,bank:true,mercantile:true},
 "2027-04-14":{name:"Sinhala and Tamil New Year Day",public:true,bank:true,mercantile:true},
 "2027-04-20":{name:"Bak Full Moon Poya Day",public:true,bank:true,poya:true},
 "2027-05-01":{name:"May Day (International Workers’ Day)",public:true,bank:true,mercantile:true},
 "2027-05-17":{name:"Id-Ul-Alha (Hadji Festival Day)",public:true,bank:true},
 "2027-05-19":{name:"Vesak Full Moon Poya Day",public:true,bank:true,poya:true},
 "2027-05-20":{name:"Day Following Vesak Full Moon Poya Day",public:true,bank:true,mercantile:true},
 "2027-06-18":{name:"Poson Full Moon Poya Day",public:true,bank:true,poya:true},
 "2027-07-18":{name:"Esala Full Moon Poya Day",public:true,bank:true,poya:true},
 "2027-08-15":{name:"Milad-Un-Nabi (Holy Prophet’s Birthday)",public:true,bank:true,mercantile:true},
 "2027-08-16":{name:"Nikini Full Moon Poya Day",public:true,bank:true,poya:true},
 "2027-09-15":{name:"Binara Full Moon Poya Day",public:true,bank:true,poya:true},
 "2027-10-15":{name:"Vap Full Moon Poya Day",public:true,bank:true,poya:true},
 "2027-10-28":{name:"Deepavali Festival Day",public:true,bank:true},
 "2027-11-13":{name:"Il Full Moon Poya Day",public:true,bank:true,poya:true},
 "2027-12-13":{name:"Unduvap Full Moon Poya Day",public:true,bank:true,poya:true},
 "2027-12-25":{name:"Christmas Day",public:true,bank:true,mercantile:true}
};

let pageIndex=0;
let deferredInstallPrompt=null;
let coverAutoplayBlocked=false;
const $=id=>document.getElementById(id);
const navigation=$("monthNavigation");
const TOTAL_PAGES=25;
// Bump this value whenever artwork files are replaced in the Vercel project.
const ARTWORK_CACHE_VERSION="20261216-monthly-videos-v16";

const MONTH_THEMES = {
 January:{colors:["#7acb86","#80dce3"],particles:["✦","❧","·","✧"]},
 February:{colors:["#82c5dc","#a7d9cb"],particles:["·","❧","✦","·"]},
 March:{colors:["#a7cf7a","#82d9c0"],particles:["❧","✧","·","✦"]},
 April:{colors:["#f1b94f","#e98c48"],particles:["✿","✦","❀","✧"]},
 May:{colors:["#f2d78d","#b7a4df"],particles:["✧","☼","✦","✧"]},
 June:{colors:["#63abc9","#75d0c0"],particles:["·","❧","·","✦"]},
 July:{colors:["#d69554","#c86a60"],particles:["✦","❧","✧","✦"]},
 August:{colors:["#dfba64","#86bd73"],particles:["❀","✦","❧","✧"]},
 September:{colors:["#e5b982","#82c9b7"],particles:["✧","❧","✦","·"]},
 October:{colors:["#e7a34d","#a883c3"],particles:["✦","✧","☼","✦"]},
 November:{colors:["#789cc0","#7ab9ac"],particles:["·","❧","✦","·"]},
 December:{colors:["#bd695d","#d4af64"],particles:["✦","✧","❀","✦"]}
};
const monthlyVideo=$("monthlyVideo");
const coverVideo=$("coverVideo");
const videoPlayToggle=$("videoPlayToggle");
const musicToggle=$("musicToggle");
const videoSoundToggle=$("videoSoundToggle");

MONTHS.forEach((month,index)=>{
 const button=document.createElement("button");
 button.type="button";button.className="month-tab";button.dataset.page=String(index*2+1);
 button.innerHTML=`<span class="tab-icon">❧</span><span>${month.name}</span>`;
 button.addEventListener("click",()=>showPage(index*2+1));
 navigation.appendChild(button);
});
navigation.querySelector('[data-page="0"]').addEventListener("click",()=>showPage(0));

function dateKey(year,month,day){return `${year}-${String(month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;}
function holidayMarkers(info,isWeekend){
 const markers=[];
 if(info?.public)markers.push({symbol:"*",label:"Public holiday"});
 if(info?.bank&&!isWeekend)markers.push({symbol:"†",label:"Bank holiday"});
 if(info?.mercantile)markers.push({symbol:"‡",label:"Mercantile holiday"});
 if(info?.poya)markers.push({symbol:"●",label:"Full Moon Poya"});
 return markers;
}
function buildCalendar(monthIndex){
 const year=2027, firstDay=new Date(year,monthIndex,1).getDay();
 const daysInMonth=new Date(year,monthIndex+1,0).getDate(), offset=(firstDay+6)%7;
 const grid=$("calendarGrid");grid.innerHTML="";
 ["MON","TUE","WED","THU","FRI","SAT","SUN"].forEach(label=>{
  const cell=document.createElement("div");cell.className="weekday";cell.textContent=label;grid.appendChild(cell);
 });
 for(let i=0;i<offset;i++){const empty=document.createElement("div");empty.className="date-cell empty";grid.appendChild(empty);}
 const monthHolidays=[];
 for(let day=1;day<=daysInMonth;day++){
  const date=new Date(year,monthIndex,day), weekday=(date.getDay()+6)%7,isWeekend=weekday>=5;
  const info=HOLIDAYS[dateKey(year,monthIndex,day)],markers=holidayMarkers(info,isWeekend);
  const cell=document.createElement("div");cell.className="date-cell"+(isWeekend?" weekend":"")+(info?" holiday":"")+(info?.poya?" poya-day":"");
  const number=document.createElement("span");number.className="date-number";number.textContent=day;cell.appendChild(number);
  const markerRow=document.createElement("span");markerRow.className="date-markers";
  markers.forEach(marker=>{const mark=document.createElement("span");mark.textContent=marker.symbol;if(marker.symbol==="●")mark.className="poya-marker";markerRow.appendChild(mark);});
  cell.appendChild(markerRow);
  if(info){const markerText=markers.map(m=>m.label).join(", ");cell.title=`${info.name} — ${markerText}`;cell.setAttribute("aria-label",`${day}: ${info.name}. ${markerText}.`);monthHolidays.push({day,name:info.name,poya:!!info.poya});}
  else if(isWeekend){cell.title=weekday===5?"Saturday":"Sunday";cell.setAttribute("aria-label",`${day}: ${weekday===5?"Saturday":"Sunday"}`);}
  grid.appendChild(cell);
 }
 const list=$("holidayList");list.innerHTML="";
 if(monthHolidays.length){
  monthHolidays.forEach(item=>{const card=document.createElement("div");card.className="holiday-item"+(item.poya?" poya-holiday":"");
   const day=document.createElement("strong");day.className="holiday-day";day.textContent=String(item.day).padStart(2,"0");
   const name=document.createElement("span");name.textContent=item.name;card.append(day,name);list.appendChild(card);});
 }else{const empty=document.createElement("div");empty.className="holiday-item no-holiday";empty.textContent="No additional public or Poya holidays listed for this month.";list.appendChild(empty);}
}

function animateQuote(text){
 const quote=$("artworkPage").querySelector(".artwork-meta blockquote");
 const quoteText=$("quoteText");
 if(!quote || !quoteText)return;
 quote.classList.remove("quote-reveal");
 quoteText.replaceChildren();
 quoteText.setAttribute("aria-label",text);
 quoteText.setAttribute("aria-live","polite");
 const words=text.split(/(\s+)/);
 let wordIndex=0;
 words.forEach(part=>{
  if(!part)return;
  if(/^\s+$/.test(part)){
   quoteText.appendChild(document.createTextNode(part));
   return;
  }
  const word=document.createElement("span");
  word.className="quote-word";
  word.textContent=part;
  word.style.setProperty("--word-index",String(wordIndex++));
  quoteText.appendChild(word);
 });
 void quote.offsetWidth;
 quote.classList.add("quote-reveal");
}


function animateArtworkDetails(){
 const meta=$("artworkPage").querySelector(".artwork-meta");
 if(!meta)return;
 meta.classList.remove("details-reveal");
 void meta.offsetWidth;
 meta.classList.add("details-reveal");
}

function ensureArtworkAtmosphere(frame,month){
 const existing=frame.querySelector(".artwork-atmosphere");
 if(existing)existing.remove();
 const theme=MONTH_THEMES[month.name]||MONTH_THEMES.January;
 const atmosphere=document.createElement("div");
 atmosphere.className="artwork-atmosphere";
 atmosphere.setAttribute("aria-hidden","true");
 atmosphere.dataset.month=month.name.toLowerCase();
 const particles=[
  ["❧","12%","78%","0s","11s"],
  ["✦","82%","20%","1.4s","8s"],
  ["❧","88%","68%","2.2s","12s"],
  ["✧","22%","18%","3s","9s"],
  ["·","65%","84%","1s","7s"],
  ["❧","43%","10%","4s","13s"],
  ["✦","8%","45%","2.8s","10s"]
 ];
 particles.forEach(([symbol,left,top,delay,duration],index)=>{
  const particle=document.createElement("span");
  particle.className=`artwork-particle particle-${index+1}`;
  particle.textContent=theme.particles[index%theme.particles.length]||symbol;
  particle.style.left=left;
  particle.style.top=top;
  particle.style.animationDelay=delay;
  particle.style.animationDuration=duration;
  atmosphere.appendChild(particle);
 });
 frame.appendChild(atmosphere);
}


function mountJanuaryMotionLayers(frame, month){
 const existing=frame.querySelector(".january-motion-layers");
 if(existing)existing.remove();
 if(!month || month.name!=="January")return;

 const layerFiles=[
  ["elephant-left.png","layer-elephant-left"],
  ["elephant-right.png","layer-elephant-right"],
  ["deer-left.png","layer-deer-left"],
  ["deer-right.png","layer-deer-right"],
  ["water-lilies-and-pads.png","layer-water-lilies"],
  ["left-flower-patch.png","layer-flower-patch"]
 ];
 const wrapper=document.createElement("div");
 wrapper.className="january-motion-layers";
 wrapper.setAttribute("aria-hidden","true");
 let loaded=0;
 layerFiles.forEach(([file,className])=>{
  const layer=document.createElement("img");
  layer.className=`january-motion-layer ${className}`;
  layer.alt="";
  layer.draggable=false;
  layer.decoding="async";
  layer.src=`assets/animations/${file}?v=${ARTWORK_CACHE_VERSION}`;
  layer.onload=()=>{
   loaded++;
   if(loaded===layerFiles.length)wrapper.classList.add("layers-ready");
  };
  layer.onerror=()=>{
   layer.remove();
   console.warn(`January animation layer unavailable: ${file}`);
  };
  wrapper.appendChild(layer);
 });
 frame.appendChild(wrapper);
}

function mountJanuaryWaterRipples(frame,month){
 const existing=frame.querySelector(".january-water-ripples");
 if(existing)existing.remove();
 if(!month||month.name!=="January")return;
 const ripples=document.createElement("div");
 ripples.className="january-water-ripples";
 ripples.setAttribute("aria-hidden","true");
 [[39,"59","0s"],[52,"56","1.1s"],[77,"63",".6s"],[86,"58","1.7s"]].forEach(([left,top,delay],index)=>{
  const ring=document.createElement("span");
  ring.className=`water-ripple ripple-${index+1}`;
  ring.style.left=`${left}%`;
  ring.style.top=`${top}%`;
  ring.style.animationDelay=delay;
  ripples.appendChild(ring);
 });
 frame.appendChild(ripples);
}

function animatePageTurn(forward){
 const card=$("calendarCard");
 // Remove an interrupted flip before capturing the page currently underneath.
 card.querySelectorAll(".page-flip-overlay").forEach(node=>node.remove());
 const activePage=Array.from(card.children).find(node=>
  ["coverPage","artworkPage","monthlyVideoPage","monthPage"].includes(node.id) && !node.hidden
 );
 if(!activePage)return;
 const overlay=document.createElement("div");
 overlay.className=`page-flip-overlay ${forward?"turn-forward":"turn-backward"}`;
 const snapshot=activePage.cloneNode(true);
 snapshot.removeAttribute("hidden");
 snapshot.setAttribute("aria-hidden","true");
 snapshot.querySelectorAll("button,a,input,select,textarea").forEach(control=>{
  control.setAttribute("tabindex","-1");
 });
 overlay.appendChild(snapshot);
 card.appendChild(overlay);
 overlay.addEventListener("animationend",()=>overlay.remove(),{once:true});
}

function ensureCoverPlayback(){
 if($("coverPage").hidden||document.visibilityState==="hidden")return;
 if(coverVideo.ended)coverVideo.currentTime=0;
 coverVideo.muted=localStorage.getItem("vidullanka-calendar-video-sound")==="muted";
 coverVideo.play().then(()=>{
  coverAutoplayBlocked=false;
  updateVideoSoundControl();
 }).catch(async error=>{
  // Keep the visual autoplay working when mobile browsers block audible autoplay.
  // Offer a visible voice-over button when audible autoplay is blocked.
  coverAutoplayBlocked=true;
  coverVideo.muted=true;
  try{await coverVideo.play();}
  catch(retryError){console.warn("Cover video playback could not be resumed.",retryError);}
  updateVideoSoundControl();
  console.warn("Cover video autoplay with sound was blocked.",error);
 });
}

function showPage(nextPage){
 const previousPageIndex=pageIndex;
 const hasVisiblePage=Array.from($("calendarCard").children).some(node=>
  ["coverPage","artworkPage","monthlyVideoPage","monthPage"].includes(node.id) && !node.hidden
 );
 if(nextPage!==previousPageIndex && hasVisiblePage &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  const movingForward = nextPage>previousPageIndex ||
   (previousPageIndex===TOTAL_PAGES-1 && nextPage===0);
  animatePageTurn(movingForward);
 }
 pageIndex=((nextPage%TOTAL_PAGES)+TOTAL_PAGES)%TOTAL_PAGES;
 const isCover=pageIndex===0,isArtwork=!isCover&&pageIndex%2===1,isMonth=!isCover&&!isArtwork;
 const monthIndex=isCover?-1:Math.floor((pageIndex-1)/2),month=monthIndex>=0?MONTHS[monthIndex]:null;
 const hasMonthlyVideo=isArtwork&&!!month?.video;
 document.body.classList.toggle("monthly-cinema",hasMonthlyVideo);
 if(!isCover)coverVideo.pause();
 if(!hasMonthlyVideo){
  monthlyVideo.pause();
  // Keep the artwork narration silent on the calendar page until the
  // visitor explicitly taps the sound control.
  if(isMonth)monthlyVideo.muted=true;
  if(document.fullscreenElement===monthlyVideo)document.exitFullscreen().catch(()=>{});
 }
 $("coverPage").hidden=!isCover;
 $("artworkPage").hidden=!isArtwork||hasMonthlyVideo;
 $("monthlyVideoPage").hidden=!hasMonthlyVideo;
 $("monthPage").hidden=!isMonth;
 if(isCover)ensureCoverPlayback();
 if(month){
  $("monthPage").style.setProperty("--month-artwork", `url("/assets/artworks/${encodeURIComponent(month.file)}?v=${ARTWORK_CACHE_VERSION}")`);
  const title=`${month.name} <small>2027</small>`;
  $("monthTitle").innerHTML=title;
  if(hasMonthlyVideo){
   $("videoMonthTitle").innerHTML=title;
   $("monthlyVideoPage").style.setProperty("--video-backdrop",
    `url("/assets/artworks/${encodeURIComponent(month.file)}?v=${ARTWORK_CACHE_VERSION}")`);
   $("videoMonthDescription").textContent=`Featuring ${month.featuredBy||month.artist}`;
   $("videoPageNumber").textContent=`${String(pageIndex+1).padStart(2,"0")} / ${TOTAL_PAGES}`;
   $("videoNextBtn").textContent=`View ${month.name} Calendar ›`;
   const nextVideoPath=new URL(month.video,document.baseURI).href;
   if(monthlyVideo.dataset.loadedVideo!==nextVideoPath){
    monthlyVideo.pause();
    monthlyVideo.src=month.video;
    monthlyVideo.dataset.loadedVideo=nextVideoPath;
    monthlyVideo.load();
   }
   videoPlayToggle.textContent=monthlyVideo.paused?"▶":"Ⅱ";
   videoPlayToggle.setAttribute("aria-label",monthlyVideo.paused?"Play video":"Pause video");
   const soundWasMuted=localStorage.getItem("vidullanka-calendar-video-sound")==="muted";
   monthlyVideo.muted=soundWasMuted;
   monthlyVideo.play().catch(error=>{
    // Browsers may block sound until the visitor interacts with the page.
    // Keep the film playing silently so the sound button can enable it later.
    monthlyVideo.muted=true;
    updateVideoSoundControl();
    console.warn(`${month.name} video autoplay with sound was blocked; continuing muted.`,error);
   });
   updateVideoSoundControl();
  }
  if(!hasMonthlyVideo){
  $("artPageMonth").innerHTML=title;
  $("artworkTitle").textContent=month.title;$("artistCredit").textContent=month.artist;
  $("ageCategory").textContent=month.age;$("quoteText").textContent=month.quote;
  const frame=$("artworkFrame"),image=$("artworkImage");
  frame.dataset.month=month.name.toLowerCase();
  $("artworkPage").dataset.month=month.name.toLowerCase();
  const placeholder=$("artworkPlaceholder");
  frame.style.setProperty("--artwork-backdrop", `url("/assets/artworks/${encodeURIComponent(month.file)}?v=${ARTWORK_CACHE_VERSION}")`);

  // Apply the selected month's motion style to the portrait artwork stage.
  frame.classList.remove("motion-drift","motion-float","motion-sway","motion-zoom","motion-pan","has-image");
  frame.classList.add(month.motion || "motion-drift");
  ensureArtworkAtmosphere(frame,month);
  mountJanuaryMotionLayers(frame, month);
  mountJanuaryWaterRipples(frame,month);

  // Animate the quote, artist name and age category on every artwork visit.
  animateQuote(month.quote);
  animateArtworkDetails();

  // Reset the image before loading the selected month.
  image.className = "artwork-image";
  image.alt = `${month.name} 2027 featured artwork by ${month.artist}`;
  image.decoding = "async";
  image.loading = "eager";
  image.style.display = "block";
  image.style.visibility = "visible";
  image.style.opacity = "1";
  if ("fetchPriority" in image) image.fetchPriority = "high";

  placeholder.hidden = false;
  placeholder.style.display = "flex";

  const encodedFile = encodeURIComponent(month.file);
  const artworkSources = [
    `assets/artworks/${encodedFile}?v=${ARTWORK_CACHE_VERSION}`,
    `/assets/artworks/${encodedFile}?v=${ARTWORK_CACHE_VERSION}`
  ];
  let artworkSourceIndex = 0;

  const revealArtwork = () => {
    if (!image.naturalWidth) return;
    placeholder.hidden = true;
    placeholder.style.display = "none";
    frame.classList.add("has-image");
    image.style.display = "block";
    image.style.visibility = "visible";
    image.style.opacity = "1";
    image.classList.remove("artwork-motion-active");
    void image.offsetWidth;
    image.classList.add("artwork-motion-active");
  };

  image.onload = revealArtwork;
  image.onerror = () => {
    artworkSourceIndex += 1;
    if (artworkSourceIndex < artworkSources.length) {
      image.src = artworkSources[artworkSourceIndex];
      return;
    }
    frame.classList.remove("has-image");
    image.classList.remove("artwork-motion-active");
    image.style.display = "none";
    placeholder.hidden = false;
    placeholder.style.display = "flex";
    const placeholderText = placeholder.querySelector("span:not(.placeholder-leaf)");
    if (placeholderText) placeholderText.textContent = `Artwork could not be loaded: ${month.file}`;
    console.error(`Could not load artwork from: ${artworkSources.join(" or ")}`);
  };

  // Relative path first supports deployments hosted below a domain root.
  image.src = artworkSources[0];
  if (image.complete && image.naturalWidth > 0) revealArtwork();

  $("pageNumber").textContent=`${String(pageIndex+1).padStart(2,"0")} / ${TOTAL_PAGES}`;
  $("monthPageNumber").textContent=`${String(pageIndex+1).padStart(2,"0")} / ${TOTAL_PAGES}`;
  $("nextBtn").textContent=`View ${month.name} Calendar ›`;
  }
  $("monthNextBtn").textContent=monthIndex===11?"Back to Cover ›":"Next month ›";
  $("monthPrevBtn").textContent=`‹ ${month.name} Artwork`;
  if(isMonth)buildCalendar(monthIndex);
 }
 document.querySelectorAll(".month-tab").forEach(button=>{
  const selected=Number(button.dataset.page)===0?isCover:Math.floor((Number(button.dataset.page)-1)/2)===monthIndex;
  button.classList.toggle("active",selected);
 });
 updateVideoSoundControl();
 $("calendarCard").style.animation="none";
 requestAnimationFrame(()=>$("calendarCard").style.animation="");
}
$("exploreBtn").addEventListener("click",()=>showPage(1));
$("homeLink").addEventListener("click",event=>{event.preventDefault();showPage(0);});
$("prevBtn").addEventListener("click",()=>showPage(pageIndex-1));
$("nextBtn").addEventListener("click",()=>showPage(pageIndex+1));
$("videoPrevBtn").addEventListener("click",()=>showPage(pageIndex-1));
$("videoNextBtn").addEventListener("click",()=>showPage(pageIndex+1));
function activeVideo(){
 if(!$('coverPage').hidden)return coverVideo;
 if(!$('monthlyVideoPage').hidden)return monthlyVideo;
 // The calendar page keeps the artwork narration available by request,
 // while it remains paused and muted when the page first opens.
 if(!$('monthPage').hidden&&monthlyVideo.dataset.loadedVideo)return monthlyVideo;
 return null;
}
function updateVideoSoundControl(){
 const video=activeVideo();
 const isMuted=video?video.muted:localStorage.getItem("vidullanka-calendar-video-sound")==="muted";
 musicToggle.textContent=isMuted?"♪":"♫";
 musicToggle.setAttribute("aria-label",isMuted?"Enable audio":"Mute audio");
 musicToggle.title=isMuted?"Enable audio":"Mute audio";
 musicToggle.setAttribute("aria-pressed",String(!isMuted));
 videoSoundToggle.textContent=isMuted?"♪":"♫";
 videoSoundToggle.setAttribute("aria-label",isMuted?"Enable audio":"Mute audio");
 videoSoundToggle.title=isMuted?"Enable audio":"Mute audio";
 videoSoundToggle.setAttribute("aria-pressed",String(!isMuted));
 $("coverSoundPrompt").hidden=!(video===coverVideo&&coverAutoplayBlocked&&!$("coverPage").hidden);
}
async function setVideoSound(enabled){
 const video=activeVideo();
 localStorage.setItem("vidullanka-calendar-video-sound",enabled?"enabled":"muted");
 if(video){
  video.muted=!enabled;
  if(enabled){
   try{await video.play();if(video===coverVideo)coverAutoplayBlocked=false;}catch(error){video.muted=true;if(video===coverVideo)coverAutoplayBlocked=true;console.warn("Video sound could not be enabled.",error);}
  }else if(video===monthlyVideo&&!$("monthPage").hidden){
   video.pause();
  }else if(video===coverVideo){
   coverAutoplayBlocked=false;
  }
 }
 updateVideoSoundControl();
}
musicToggle.addEventListener("click",()=>setVideoSound(activeVideo()?.muted??(localStorage.getItem("vidullanka-calendar-video-sound")==="muted")));
videoSoundToggle.addEventListener("click",()=>setVideoSound(activeVideo()?.muted??true));
$("coverSoundPrompt").addEventListener("click",()=>setVideoSound(true));
monthlyVideo.addEventListener("volumechange",updateVideoSoundControl);
coverVideo.addEventListener("volumechange",updateVideoSoundControl);
coverVideo.addEventListener("ended",()=>{
 if(!$('coverPage').hidden){coverVideo.currentTime=0;ensureCoverPlayback();}
});
window.addEventListener("pageshow",ensureCoverPlayback);
window.addEventListener("orientationchange",()=>setTimeout(ensureCoverPlayback,150));
document.addEventListener("visibilitychange",()=>{
 if(document.visibilityState==="visible")ensureCoverPlayback();
 else if(!$('coverPage').hidden)coverVideo.pause();
});
videoPlayToggle.addEventListener("click",async()=>{
 if(monthlyVideo.paused){
  try{await monthlyVideo.play();}catch(error){console.warn("Monthly video could not be played.",error);}
 }else monthlyVideo.pause();
});
monthlyVideo.addEventListener("play",()=>{
 videoPlayToggle.textContent="Ⅱ";videoPlayToggle.setAttribute("aria-label","Pause video");
});
monthlyVideo.addEventListener("pause",()=>{
 videoPlayToggle.textContent="▶";videoPlayToggle.setAttribute("aria-label","Play video");
});
$("videoFullscreenBtn").addEventListener("click",async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else if(monthlyVideo.requestFullscreen)await monthlyVideo.requestFullscreen();
  else if(monthlyVideo.webkitEnterFullscreen)monthlyVideo.webkitEnterFullscreen();
 }catch(error){console.warn("Video full screen is not available.",error);}
});
$("monthPrevBtn").addEventListener("click",()=>showPage(pageIndex-1));
$("monthNextBtn").addEventListener("click",()=>showPage(pageIndex===24?0:pageIndex+1));
$("fullBtn").addEventListener("click",async()=>{
 try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen();}
 catch(error){console.warn("Fullscreen is not available.",error);}
});
const installModal=$("installModal");
function openInstallHelp(){installModal.hidden=false;document.body.classList.add("modal-open");}
function closeInstallHelp(){installModal.hidden=true;document.body.classList.remove("modal-open");}
async function installCalendar(){
 if(deferredInstallPrompt){
  try{deferredInstallPrompt.prompt();const choice=await deferredInstallPrompt.userChoice;
   if(choice?.outcome==="accepted")closeInstallHelp();
  }catch(error){console.warn("Install prompt could not be opened.",error);openInstallHelp();}
  deferredInstallPrompt=null;return;
 }
 openInstallHelp();
}
["installBtn","sidebarInstallBtn"].forEach(id=>$(id).addEventListener("click",installCalendar));
$("installClose").addEventListener("click",closeInstallHelp);
$("installContinue").addEventListener("click",closeInstallHelp);
installModal.addEventListener("click",event=>{if(event.target===installModal)closeInstallHelp();});
document.addEventListener("keydown",event=>{
 if(event.key==="Escape")closeInstallHelp();
 if(event.key==="ArrowRight")showPage(pageIndex+1);
 if(event.key==="ArrowLeft")showPage(pageIndex-1);
 if(event.key==="Home")showPage(0);
 if(event.key==="End")showPage(TOTAL_PAGES-1);
});
window.addEventListener("beforeinstallprompt",event=>{
 event.preventDefault();deferredInstallPrompt=event;
 $("installBtn").classList.add("install-ready");$("sidebarInstallBtn").classList.add("install-ready");
 $("installBtn").title="Install Vidullanka Digital Calendar";
});
window.addEventListener("appinstalled",()=>{deferredInstallPrompt=null;closeInstallHelp();});
let touchStartX=0;
$("calendarCard").addEventListener("touchstart",event=>{touchStartX=event.changedTouches[0].screenX;},{passive:true});
$("calendarCard").addEventListener("touchend",event=>{
 const delta=event.changedTouches[0].screenX-touchStartX;if(Math.abs(delta)>65)showPage(pageIndex+(delta<0?1:-1));
},{passive:true});
// Register the Service Worker and actively check for updates on iOS and Android.
if (
  "serviceWorker" in navigator &&
  (location.protocol === "https:" ||
    location.hostname === "localhost" ||
    location.hostname === "127.0.0.1")
) {
  let refreshingAfterServiceWorkerUpdate = false;

  // Reload once when a newly activated Service Worker takes control.
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (refreshingAfterServiceWorkerUpdate) return;
    refreshingAfterServiceWorkerUpdate = true;
    window.location.reload();
  });

  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register(
        `./sw.js?v=${ARTWORK_CACHE_VERSION}`,
        { updateViaCache: "none" }
      );

      // Check the deployed version whenever the installed app is opened.
      await registration.update();

      // Check again when connectivity returns.
      window.addEventListener("online", () => {
        registration.update().catch(error =>
          console.warn("Service Worker online update check failed.", error)
        );
      });

      // Check when the user returns to the app.
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
          registration.update().catch(error =>
            console.warn("Service Worker foreground update check failed.", error)
          );
        }
      });

      console.log("Vidullanka Calendar Service Worker is registered.");
    } catch (error) {
      console.warn("Service Worker registration failed.", error);
    }
  });
}
showPage(0);
