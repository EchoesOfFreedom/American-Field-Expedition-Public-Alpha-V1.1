
// BUILD 1.4 — GitHub Pages / service worker update safety.
window.EOF_BUILD="N64-1.6";
if("serviceWorker" in navigator){
  window.addEventListener("load",()=>{
    navigator.serviceWorker.register("./sw.js?v=1.6",{updateViaCache:"none"})
      .then(reg=>{
        reg.update();
        setInterval(()=>reg.update(),60000);
      })
      .catch(err=>console.warn("Service worker registration",err));
  });
}

(function(){
"use strict";
if(typeof THREE==="undefined"){alert("3D engine failed to load. Please check your internet connection.");return}

// Official source imagery and embedded NPS videos.
const LANDMARKS=[
{id:"lee",name:"Lee's Headquarters & Seminary Ridge",x:-67,z:-28,era:"JULY 1–3 • CONFEDERATE LINE",
 photo:"https://www.battlefields.org/sites/default/files/GettysburgLeesHQ_LynnLightHeller_IMG_1578%20%2077%20.jpg",
 credit:"Mary Thompson House / Lee's Headquarters • American Battlefield Trust",
 writeup:[
 "The small stone Mary Thompson House stood on Seminary Ridge along the Chambersburg Pike. Fighting swept around this property on July 1 as Union troops made one of their final stands west of Gettysburg. After Federal forces withdrew through town, Robert E. Lee established his headquarters in this area.",
 "Its location mattered because Seminary Ridge gave Confederate commanders a central position along their line. Lee's staff received messages here and nearby fields became artillery positions on July 2 and July 3. The property was also a civilian home: Mary Thompson remained near the battlefield and the house became associated with wounded soldiers as well as command decisions.",
 "When you study this site, do not think of 'headquarters' as a modern office. It was a working command point inside an active battlefield landscape of roads, fences, fields, artillery, couriers, staff officers, wounded men, and civilians."
 ],prompt:"Why was Seminary Ridge a useful headquarters area, and how did the battle transform Mary Thompson's civilian property?",video:""},
{id:"pickett",name:"Pickett's Charge / Virginia Memorial",x:-47,z:8,era:"JULY 3 • CONFEDERATE ASSAULT",
 photo:"https://www.nps.gov/common/uploads/cropped_image/primary/535CD850-FD93-000D-5896BF9FC38598EA.jpg?mode=crop&quality=90&width=1600",
 credit:"Virginia Memorial overlooking the Pickett's Charge field • NPS",
 writeup:[
 "On July 3, after a massive artillery bombardment, roughly 12,000 Confederate soldiers advanced from the Seminary Ridge area across open fields toward the Union center. The assault is commonly called Pickett's Charge, although troops from several Confederate divisions participated.",
 "The distance and exposure were crucial. The attackers had to maintain formations while crossing open ground, passing fences and the Emmitsburg Road, and moving under Union artillery and rifle fire. The assault reached portions of the Union line around the Angle and Copse of Trees but was repulsed.",
 "The Virginia Memorial stands on the Confederate side of the field and visually helps players understand the enormous space involved. The landscape itself is part of the evidence: stand here, look east, and imagine coordinating thousands of people across that distance without radios."
 ],prompt:"What physical obstacles and tactical problems made the July 3 assault so difficult?",video:"https://www.nps.gov/media/video/embed.htm?id=FDB2A880-DD56-11FB-3EFF8204A0D5D9FC"},
{id:"ridge",name:"Cemetery Ridge & High Water Mark",x:7,z:18,era:"JULY 2–3 • UNION CENTER",
 photo:"https://www.nps.gov/common/uploads/structured_data/3C819787-1DD8-B71B-0B0D052F23017472.jpg?maxHeight=800&maxWidth=1200&quality=90",
 credit:"Abraham Brian Farm landscape on Cemetery Ridge • NPS",
 writeup:[
 "Cemetery Ridge formed the long center of the Union army's fishhook-shaped defensive line. By the evening of July 1, Union troops occupied high ground extending from Culp's Hill and Cemetery Hill southward along Cemetery Ridge toward the Round Tops.",
 "On July 3 the ridge became the target of the Confederate assault. Around the Copse of Trees, the Angle, and nearby farm buildings, Union infantry and artillery met the advancing formations. The High Water Mark monument was erected decades later and helped shape how Americans remembered the assault.",
 "This is also a place to distinguish battle history from memory. The Copse of Trees became famous as a symbolic landmark after the battle, while monuments and preservation efforts later transformed the landscape into a commemorative space."
 ],prompt:"Why did Cemetery Ridge work as a defensive line, and what is the difference between an 1863 battlefield feature and a later memorial landmark?",video:"https://www.nps.gov/media/video/embed.htm?id=FE8F578F-909A-2620-EC15BB8DA9BC288E"},
{id:"roundtop",name:"Little Round Top",x:54,z:44,era:"JULY 2 • UNION LEFT",
 photo:"https://www.nps.gov/common/uploads/structured_data/3C81933E-1DD8-B71B-0B1D3D82C99E2A6E.jpg?maxHeight=800&maxWidth=1200&quality=90",
 credit:"View from Little Round Top • NPS",
 writeup:[
 "Little Round Top is a rocky hill at the southern end of the Union line. During the afternoon of July 2, Brigadier General Gouverneur K. Warren recognized that the position was dangerously exposed and helped alert commanders to the Confederate threat.",
 "Federal troops were hurried toward the hill. Fighting developed on its western and southern slopes, including the famous defense by the 20th Maine and other Union regiments. The importance of the hill was not that it was the tallest point on the battlefield, but that it anchored the Union left and provided observation over approaches below.",
 "The modern landscape also teaches preservation. Trails, monuments, stonework, vegetation, and reconstructed breastworks shape how visitors experience the hill today. A historian must separate wartime features from later commemorative additions."
 ],prompt:"What did Warren recognize from Little Round Top, and why did control of this high ground matter to the Union left?",video:"https://www.nps.gov/media/video/embed.htm?id=2E954317-E4C4-5E2D-32D891A6C3A0F630"},
{id:"devils",name:"Devil's Den",x:42,z:4,era:"JULY 2 • BROKEN GROUND",
 photo:"https://www.nps.gov/common/uploads/cropped_image/primary/1E993F92-F072-1C71-5D8B80E410EE9E9C.jpg?mode=crop&quality=90&width=1600",
 credit:"Historic Devil's Den photograph • Library of Congress / NPS page",
 writeup:[
 "Devil's Den sits below Little Round Top and is defined by massive diabase boulders. Heavy fighting occurred here during Longstreet's July 2 attack against the Union left.",
 "The boulders created cover but also broke up lines of sight and movement. Soldiers could not simply move as they would across a flat field. The geology of Gettysburg mattered: shallow soil and exposed rock made digging defensive works difficult in many places, forcing soldiers to use natural cover and existing stone walls.",
 "Devil's Den is especially useful for learning how terrain changes tactics. A map can show where units moved, but standing among—or virtually exploring—the rocks helps explain why formations became disorganized and why visibility could change over only a short distance."
 ],prompt:"How did the boulders and geology at Devil's Den change movement, cover, and visibility during the fighting?",video:""},
{id:"peach",name:"The Peach Orchard",x:25,z:-20,era:"JULY 2 • SICKLES' SALIENT",
 photo:"https://www.nps.gov/common/uploads/cropped_image/primary/FB3F6446-A348-7732-2E97706E11A0D88A.jpg?mode=crop&quality=90&width=1600",
 credit:"Peach Orchard • Gettysburg National Military Park / NPS",
 writeup:[
 "The Peach Orchard stood near the intersection of Emmitsburg Road and Wheatfield Road. On July 2, Major General Daniel Sickles moved the Union III Corps forward from the main Cemetery Ridge line and occupied this higher ground.",
 "The movement created a long, exposed salient: the line bent around the Peach Orchard with portions stretching toward Devil's Den and northward along Emmitsburg Road. Confederate attacks struck this position from multiple directions. Union artillery fired from the orchard, but by roughly 6:30 p.m. the position was overrun and III Corps fell back.",
 "The Peach Orchard is an ideal place to ask whether 'higher ground' is automatically better ground. A position can appear attractive locally but still create dangerous gaps, exposed flanks, or a line too long to defend."
 ],prompt:"Why did Sickles move forward, and why did the Peach Orchard position become difficult to defend despite its elevation?",video:"https://www.nps.gov/media/video/embed.htm?id=32407436-F8F6-72C9-F7B4127C9BC9C11F"},
{id:"farm",name:"Civilian Farms & Battlefield Landscape",x:-15,z:-8,era:"JULY 1–3 • CIVILIANS",
 photo:"https://www.nps.gov/common/uploads/structured_data/3C819787-1DD8-B71B-0B0D052F23017472.jpg?maxHeight=800&maxWidth=1200&quality=90",
 credit:"Gettysburg farm landscape • NPS",
 writeup:[
 "Gettysburg was a working agricultural community before it became a battlefield. Families lived in the houses and worked the fields that armies suddenly occupied in July 1863.",
 "Farm lanes, fences, barns, orchards and buildings became military landmarks. Some homes became headquarters; others became hospitals. Crops were trampled, fences disappeared for firewood or tactical movement, livestock was lost, and civilians returned to damaged property surrounded by the physical aftermath of battle.",
 "This matters because battles do not occur on empty maps. Civilian landscapes shape military action, while military action permanently changes civilian communities. The surviving farms allow historians to study both stories at the same time."
 ],prompt:"Give two ways the civilian farm landscape influenced the battle, and two ways the battle changed civilian life.",video:""},
{id:"cemetery",name:"Soldiers' National Cemetery & Gettysburg Address",x:-22,z:47,era:"NOVEMBER 19, 1863 • MEMORY",
 photo:"https://www.nps.gov/common/uploads/grid_builder/gett/crop16_9/F737E372-CCC1-D446-628C2D4195B5ACAC.jpg?format=webp&mode=crop&quality=80&width=640",
 credit:"Gettysburg National Cemetery • NPS",
 writeup:[
 "After the battle, thousands of dead had to be buried. The Soldiers' National Cemetery was created for Union dead, transforming part of the battlefield into a permanent landscape of mourning and national memory.",
 "On November 19, 1863, Abraham Lincoln attended the cemetery dedication and delivered the Gettysburg Address. In a few minutes, Lincoln connected the sacrifices at Gettysburg to the Declaration of Independence, democratic government, and what he called a 'new birth of freedom.'",
 "The cemetery changes the question from 'What happened here?' to 'What did Americans decide this sacrifice meant?' That is historical memory: later generations interpreting an event, building monuments, holding ceremonies, preserving landscapes, and debating meaning."
 ],prompt:"How did the National Cemetery and Gettysburg Address change the meaning of Gettysburg after the battle?",video:""}
];

const RELICS=[
{id:"drum",name:"Soldier's Snare Drum",x:-58,z:24,img:"https://www.nps.gov/gett/learn/historyculture/images/GETT_026045_Drum-v2.jpg?autorotate=false&maxwidth=650",text:"Gettysburg National Military Park preserves a wooden snare drum carried by Henry Mayo of Company F, 147th New York Infantry. Drums and bugles communicated military routines and commands. This is an actual museum-object photograph from the NPS collection."},
{id:"canteen",name:"Union Canteen Evidence",x:31,z:30,img:"assets/artifact_piece.jpg",text:"The Gettysburg museum collection includes a canteen used by a Union soldier at Gettysburg. Personal equipment helps historians study the daily needs of soldiers—water, marching, camp life, and the human scale of battle."},
{id:"shell",name:"Artillery Shell Evidence",x:-3,z:31,img:"assets/artifact_piece.jpg",text:"NPS collections include an artillery shell uncovered by a farmer. Artillery evidence can help historians investigate firing positions, ammunition types, trajectories, and the battle's impact on farms long after 1863."},
{id:"belt",name:"Bullet-Damaged Belt Plate",x:28,z:-31,img:"assets/artifact_piece.jpg",text:"The NPS museum collection documents a bullet-shattered belt plate found near the Peach Orchard. Objects like this connect a named battlefield location to the material reality of combat."},
{id:"rafter",name:"Battle-Damaged Building Material",x:-38,z:-19,img:"assets/document_piece.jpg",text:"Gettysburg collections preserve battle-damaged rafters from a town home. Buildings can become artifacts: bullet damage and repairs reveal how civilians experienced combat inside their own community."},
{id:"photo",name:"Historic Little Round Top Photograph",x:49,z:26,img:"https://www.nps.gov/gett/learn/historyculture/images/gett-Tipton-1901-summit-of-Little-Round-Top.jpg?autorotate=false&maxwidth=650",text:"Gettysburg's archives preserve historic battlefield photography. Comparing older photographs with today's landscape helps historians track monuments, vegetation, preservation, tourism, and changes in how the field is interpreted."}
];

const QUESTIONS=[
["Which ridge formed the main center of the Union line on July 2 and 3?",["Cemetery Ridge","Seminary Ridge","Warfield Ridge","Oak Ridge"],0],
["Why was Little Round Top important on July 2?",["It anchored the Union left and offered observation over approaches","It was Lee's headquarters","It was the main Confederate artillery park","It contained the National Cemetery"],0],
["What made Devil's Den tactically distinctive?",["Large boulders disrupted movement and provided natural cover","It was completely flat","It was heavily fortified before the battle","It was inside Gettysburg town"],0],
["Why was the Peach Orchard position dangerous for Sickles' III Corps?",["It created an exposed salient and lengthened the line","It was lower than every surrounding point","There was no artillery there","It was behind the Confederate line"],0],
["Where did Lee establish his headquarters area during the battle?",["Seminary Ridge near the Mary Thompson House","Little Round Top","Cemetery Hill","The Peach Orchard"],0],
["What was one major obstacle facing troops in Pickett's Charge?",["Crossing a long stretch of exposed ground under fire","Crossing the Potomac River","Climbing Big Round Top","Attacking at night"],0],
["What later event transformed Gettysburg into a landscape of national memory?",["Dedication of the Soldiers' National Cemetery and Lincoln's address","The Louisiana Purchase","The Constitutional Convention","Washington's inauguration"],0],
["Why are Gettysburg's farms important historical evidence?",["They shaped troop movement and show the battle's impact on civilians","They were built after the battle as museums","They had no effect on military movement","All farmers had evacuated years earlier"],0],
["What should historians do with battlefield relics and artifacts?",["Study provenance and context; protected-site artifacts should not be removed","Collect anything they find","Assume every metal object is from 1863","Ignore where the artifact was found"],0],
["What is the High Water Mark primarily associated with today?",["Memory of the July 3 assault against the Union center","The first shot of the battle","Lee's retreat route","The defense of Little Round Top"],0],
["What shape is often used to describe the Union defensive line at Gettysburg?",["A fishhook","A triangle","A straight east-west line","A circle"],0],
["Why can high ground be useful but not automatically superior?",["Its value depends on connections, flanks, routes, and the larger defensive line","High ground always guarantees victory","Artillery cannot operate on high ground","Infantry cannot climb hills"],0],
["Which day saw the major attacks at Devil's Den, Little Round Top and Peach Orchard?",["July 2","July 1","July 3","July 4"],0],
["What does historical memory mean in the Gettysburg level?",["How later generations interpret, commemorate, preserve, and debate the battle","Remembering only unit names","Ignoring monuments","Only reading eyewitness accounts"],0],
["What does the distance between Seminary and Cemetery Ridge help explain?",["The difficulty of coordinating and crossing open ground during the July 3 assault","Why Lee used naval forces","Why the battle lasted one hour","Why there were no artillery duels"],0]
];

let state;
try{state=JSON.parse(localStorage.getItem("eof_gettysburg_v8")||"null")}catch(e){state=null}
if(!state)state={xp:0,landmarks:[],notes:{},relics:[],deposited:[],evidenceSolved:false,triviaWon:false,audio:true,lastSaved:null};
if(!state.tools)state.tools={camera:true,flashlight:true,shovel:true,brush:true,glass:true,binoculars:true};
if(!state.tool)state.tool="camera"; if(!state.cleaned)state.cleaned=[]; if(!state.photos)state.photos=[];if(!state.upgrades)state.upgrades={};if(!state.interiors)state.interiors=[];

function save(){
 state.lastSaved=new Date().toISOString();
 try{localStorage.setItem("eof_gettysburg_v8",JSON.stringify(state))}catch(e){}
 document.getElementById("saveState").textContent="✓ SAVED";
 updateHud();
}
function updateHud(){
 document.getElementById("xp").textContent=state.xp+" XP";document.getElementById("tokens").textContent="🪙 "+state.tokens+" TOKENS";
 document.getElementById("learned").textContent=state.landmarks.length+"/8 LANDMARKS";
 document.getElementById("relicCount").textContent=state.relics.length+"/6 RELICS";
 let phase=state.landmarks.length<8?1:state.deposited.length<6?2:!state.evidenceSolved?3:!state.triviaWon?4:5;
 const phaseNames=["","PART I • BATTLEFIELD SCHOOL","PART II • RELIC RECOVERY","PART III • EVIDENCE TENT","PART IV • TRIVIA SHOWDOWN","GETTYSBURG COMPLETE"];
 const msg=["","Visit all eight landmark stations. Read the full field write-up, watch available ranger videos, and save a note at each location.","Find six evidence relics across the battlefield and carry them back to the Expedition Tent.","Deposit all six relics and reconstruct the evidence sequence at the tent.","Return to the game-show podium beside the tent. Get 10 questions correct before losing all 3 lives.","Free roam, review your Field Journal, or replay the trivia challenge."];
 document.getElementById("phaseTitle").textContent=phaseNames[phase];
 document.getElementById("missionText").textContent=msg[phase];
}
updateHud();

// AUDIO
const music=document.getElementById("music"),pickupSound=document.getElementById("pickupSound"),successSound=document.getElementById("successSound"),clickSound=document.getElementById("clickSound");
const allGameAudio=[music,pickupSound,successSound,clickSound];
music.volume=.18;pickupSound.volume=.4;successSound.volume=.4;clickSound.volume=.35;
allGameAudio.forEach(a=>{a.preload="auto";a.load()});
let audioUnlocked=false;
async function unlockAudio(){
  if(audioUnlocked)return true;
  // Safari/iOS/Chrome require playback to begin directly from a user gesture.
  // Briefly start each element muted, then stop it; this unlocks later SFX playback.
  for(const a of allGameAudio){
    try{
      const wasMuted=a.muted;a.muted=true;
      await a.play();
      a.pause();a.currentTime=0;a.muted=wasMuted;
    }catch(err){console.warn("Audio unlock:",a.id,err)}
  }
  audioUnlocked=true;
  return true;
}
async function playMusic(){
  if(!state.audio)return;
  try{
    music.muted=false;
    await music.play();
  }catch(err){
    console.warn("Music playback blocked:",err);
    toast("TAP AUDIO ON TO ENABLE SOUND");
  }
}
async function sfx(a){
  if(!state.audio||!a)return;
  try{
    a.pause();a.currentTime=0;a.muted=false;
    await a.play();
  }catch(err){console.warn("SFX playback blocked:",a.id,err)}
}
const audioToggle=document.getElementById("audioToggle");
audioToggle.textContent=state.audio?"🔊 AUDIO ON":"🔇 AUDIO OFF";
audioToggle.onclick=async function(){
  state.audio=!state.audio;
  this.textContent=state.audio?"🔊 AUDIO ON":"🔇 AUDIO OFF";
  if(state.audio){await unlockAudio();await playMusic()}else music.pause();
  save();
};


// FIELD KIT
const TOOLS={
 camera:{icon:"📷",name:"Field Camera",desc:"Document landmarks and discoveries. Photos are recorded in your journal."},
 flashlight:{icon:"🔦",name:"Flashlight",desc:"Illuminate dark investigation zones and inspect shadowed structures."},
 shovel:{icon:"⛏️",name:"Field Shovel",desc:"Used only at designated simulated excavation sites. Never dig on protected battlefield land."},
 brush:{icon:"🖌️",name:"Artifact Brush",desc:"Carefully clean simulated recovered evidence so markings can be studied."},
 glass:{icon:"🔎",name:"Magnifying Glass",desc:"Inspect dates, inscriptions, construction details, documents and artifact markings."},
 binoculars:{icon:"🔭",name:"Binoculars",desc:"Study terrain and distant positions from observation points."}
};
function equipTool(id){if(!state.tools[id])return;state.tool=id;document.body.classList.toggle("flashlight-on",id==="flashlight");document.querySelectorAll("#toolbelt [data-tool]").forEach(b=>b.classList.toggle("active",b.dataset.tool===id));save();toast(TOOLS[id].icon+" "+TOOLS[id].name.toUpperCase()+" EQUIPPED")}
document.querySelectorAll("#toolbelt [data-tool]").forEach(b=>b.onclick=()=>equipTool(b.dataset.tool));
function openKit(){let g=document.getElementById("kitGrid");g.innerHTML=Object.entries(TOOLS).map(([id,t])=>`<div class="kit-card ${state.tools[id]?"":"locked"}"><b>${t.icon} ${t.name}</b><p>${t.desc}</p>${state.tools[id]?`<button data-equip="${id}">${state.tool===id?"EQUIPPED":"EQUIP"}</button>`:"<small>LOCKED</small>"}</div>`).join("");document.getElementById("packStatus").textContent=`${state.relics.length}/6 evidence objects recovered • ${state.deposited.length}/6 deposited at Expedition Tent`;show("fieldKit");document.querySelectorAll("[data-equip]").forEach(b=>b.onclick=()=>{equipTool(b.dataset.equip);hide("fieldKit")})}
document.getElementById("fieldKitBtn").onclick=openKit;if(document.getElementById("touchKit"))document.getElementById("touchKit").onclick=openKit;
let pendingRelic=null,toolSteps=0;
const RELIC_TOOL={button:"shovel",bullet:"brush",map:"glass",photo:"camera",letter:"glass",buckle:"brush"};
function beginToolChallenge(r){
 pendingRelic=r;toolSteps=0;let need=RELIC_TOOL[r.id]||"glass",t=TOOLS[need];
 document.getElementById("toolEyebrow").textContent="FIELD KIT • "+t.name.toUpperCase();
 document.getElementById("toolTitle").textContent="Recover "+r.name;
 document.getElementById("toolText").textContent=need==="shovel"?"This is a designated simulated dig site. Excavate carefully, then catalog the evidence.":need==="brush"?"The object is obscured by soil. Clean it carefully without damaging its surface.":need==="camera"?"Document the evidence in place before it enters the Field Pack.":"Inspect the evidence closely and identify useful details.";
 document.getElementById("toolHint").textContent=state.tool===need?"Correct tool equipped. Complete the investigation.":`Equip ${t.icon} ${t.name} from the Field Kit or hotbar.`;
 document.getElementById("toolProgress").firstElementChild.style.width="0%";document.getElementById("toolAction").textContent=t.icon+" USE "+t.name.toUpperCase();show("toolChallenge")
}
document.getElementById("toolAction").onclick=function(){
 if(!pendingRelic)return;let need=RELIC_TOOL[pendingRelic.id]||"glass";
 if(state.tool!==need){document.getElementById("toolHint").textContent="Wrong tool. You need "+TOOLS[need].icon+" "+TOOLS[need].name+".";sfx(clickSound);return}
 toolSteps++;let pct=Math.min(100,toolSteps*20);document.getElementById("toolProgress").firstElementChild.style.width=pct+"%";
 document.getElementById("toolTarget").style.filter=`brightness(${1+toolSteps*.12}) contrast(${1+toolSteps*.06})`;
 if(toolSteps>=5){if(need==="camera"&&!state.photos.includes(pendingRelic.id))state.photos.push(pendingRelic.id);if(!state.cleaned.includes(pendingRelic.id))state.cleaned.push(pendingRelic.id);state.xp+=75;save();hide("toolChallenge");openRelic(pendingRelic.id)}
};
document.getElementById("toolCancel").onclick=()=>{pendingRelic=null;hide("toolChallenge")};
equipTool(state.tool);

const SHOP=[{id:"light2",name:"Explorer Flashlight",cost:350},{id:"case2",name:"Field Case Upgrade",cost:500},{id:"lens2",name:"Long-Range Camera Lens",cost:600},{id:"binos2",name:"Survey Binoculars",cost:700},{id:"map2",name:"1863 Map Overlay",cost:900}];


// BETA 2.2 — third-person historical adventure systems
if(!document.getElementById("reticle")){let r=document.createElement("div");r.id="reticle";document.querySelector(".game-wrap")?.appendChild(r);let l=document.createElement("div");l.id="lockTarget";document.querySelector(".game-wrap")?.appendChild(l)}
if(!state.quest)state.quest="camp";if(state.interior==="shop")state.interior="world";
if(!state.sidequests)state.sidequests={};
if(!state.npcTalks)state.npcTalks=[];
if(!state.secrets)state.secrets=[];
if(typeof state.tokens!=="number")state.tokens=0;
if(!state.upgrades)state.upgrades={};
if(!state.interior)state.interior="world";
const QUESTS={
 camp:"Report to the Expedition Camp and inspect your Field Kit.",
 explore:"Explore the battlefield. Investigate a landmark, relic, or historic structure.",
 hq:"Find Lee's Headquarters near the Chambersburg Pike and investigate the interior.",
 relic:"Recover historical evidence with the correct Field Kit tool.",
 finale:"Return to Expedition Camp and prepare for the Field Historian Showdown."
};
function updateQuest(q){state.quest=q;let e=document.getElementById("questText");if(e)e.textContent=QUESTS[q]||q;save()}
updateQuest(state.quest||"camp");

// Interaction cooldown prevents repeated E presses / modal stacking that could freeze movement.
let interactCooldown=0;
function safeInteract(target){
 if(modal||!target||performance.now()<interactCooldown)return;
 interactCooldown=performance.now()+450;
 interact(target);
 setTimeout(syncModal,0);
}


if(!document.getElementById("adventureCompass")){
 let c=document.createElement("div");c.id="adventureCompass";c.textContent="W  •  GETTYSBURG  •  E";document.getElementById("game").appendChild(c);
 let il=document.createElement("div");il.id="interiorLabel";document.getElementById("game").appendChild(il);
}

// THREE setup
const canvas=document.getElementById("c"),renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.25));
document.body.classList.add("n64-mode");
let n64Badge=document.createElement("div");n64Badge.id="n64Badge";n64Badge.textContent="N64 VISUAL DEV • LOW-RES MODE";document.getElementById("game").appendChild(n64Badge);renderer.shadowMap.enabled=true;renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
const scene=new THREE.Scene();
const visualLoader=new THREE.GLTFLoader(),VISUAL_CACHE={};
function visualAsset(url,parent,scale=1,ry=0){
 return new Promise((resolve,reject)=>{
  const finish=root=>{
   let o=root.clone(true);o.scale.setScalar(scale);o.rotation.y=ry;
   o.traverse(n=>{if(n.isMesh){n.castShadow=true;n.receiveShadow=true;n.frustumCulled=false}});
   parent.add(o);resolve(o)
  };
  if(VISUAL_CACHE[url])return finish(VISUAL_CACHE[url]);
  visualLoader.load(url,g=>{let root=g.scene||g.scenes[0];VISUAL_CACHE[url]=root;finish(root)},undefined,reject)
 })
}
scene.background=new THREE.Color(0x91a9b9);scene.fog=new THREE.FogExp2(0xaab7b2,.0058);
const camera=new THREE.PerspectiveCamera(58,2,.1,300);
scene.add(new THREE.HemisphereLight(0xe9f4ff,0x4b5937,1.7));
const sun=new THREE.DirectionalLight(0xffe8c3,1.9);sun.position.set(-55,70,20);sun.castShadow=true;scene.add(sun);
let v61Fill=new THREE.DirectionalLight(0x9fc7df,.45);v61Fill.position.set(35,25,-30);scene.add(v61Fill);
let v61Warm=new THREE.HemisphereLight(0xeaf4ff,0x4d5a3d,.35);scene.add(v61Warm);

const loader=new THREE.TextureLoader();
function tx(p,rx=1,ry=1){let t=loader.load(p);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.encoding=THREE.sRGBEncoding;return t}
const T={grass:tx("assets/grass.jpg",22,18),dirt:tx("assets/dirt.jpg",8,18),stone:tx("assets/stone.jpg",4,3),wood:tx("assets/wood.jpg",4,4),brick:tx("assets/brick.jpg",4,4)};
function mat(t,c=0xffffff){return new THREE.MeshStandardMaterial({map:t||null,color:c,roughness:.93})}
function toon(c){return new THREE.MeshToonMaterial({color:c})}
function toonMesh(g,c){let o=new THREE.Mesh(g,toon(c));o.castShadow=o.receiveShadow=true;return o}
function M(g,m){let o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;return o}
function box(x,y,z,sx,sy,sz,m){let o=M(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(x,y,z);scene.add(o);return o}
function terrainH(x,z){let h=1.1*Math.sin(x*.05)+.8*Math.cos(z*.045);if(x>38&&z>15)h+=(x-38)*.07;return h}
let geo=new THREE.PlaneGeometry(190,160,70,60),pos=geo.attributes.position;
for(let i=0;i<pos.count;i++){let x=pos.getX(i),y=pos.getY(i);pos.setZ(i,terrainH(x,-y))}geo.computeVertexNormals();
let ground=M(geo,mat(T.grass));ground.rotation.x=-Math.PI/2;scene.add(ground);
function tree(x,z,s=1){box(x,1.4*s,z,.5*s,2.8*s,.5*s,new THREE.MeshStandardMaterial({color:0x583b27}));let c=M(new THREE.IcosahedronGeometry(2.2*s,1),new THREE.MeshStandardMaterial({color:0x355f39}));c.position.set(x,4.3*s,z);scene.add(c)}
for(let i=0;i<125;i++){let x=-88+(i*37)%176,z=-72+(i*61)%144;if(Math.abs(x)<30&&Math.abs(z)<55)continue;tree(x,z,.7+(i%4)*.12)}
function road(x,z,w,d,rot=0){let r=box(x,.08,z,w,.08,d,mat(T.dirt));r.rotation.y=rot}
road(-4,0,8,145,-.06);road(-20,-6,110,6,.24);
function fence(x,z,len,rot=0){let g=new THREE.Group();for(let i=-len/2;i<=len/2;i+=5){let p=M(new THREE.BoxGeometry(.3,2,.3),mat(T.wood));p.position.set(i,1,0);g.add(p)}for(let r=0;r<3;r++){let rail=M(new THREE.BoxGeometry(len,.17,.24),mat(T.wood));rail.position.set(0,.6+r*.55,0);g.add(rail)}g.position.set(x,0,z);g.rotation.y=rot;scene.add(g)}
function wall(x,z,len,rot=0){let g=new THREE.Group();for(let i=-len/2;i<len/2;i+=2){let b=M(new THREE.BoxGeometry(2.1,.8,1),mat(T.stone));b.position.set(i,.42,0);g.add(b)}g.position.set(x,0,z);g.rotation.y=rot;scene.add(g)}
fence(-45,-5,70,.08);fence(34,-19,54,-.18);wall(8,18,70,.05);
function building(x,z,w,d,h,kind="brick"){let g=new THREE.Group();let b=M(new THREE.BoxGeometry(w,h,d),mat(kind==="brick"?T.brick:T.wood));b.position.y=h/2;g.add(b);let r=M(new THREE.ConeGeometry(Math.max(w,d)*.7,3.5,4),mat(T.wood));r.rotation.y=Math.PI/4;r.position.y=h+1.8;g.add(r);g.position.set(x,0,z);scene.add(g)}
building(-67,-31,12,9,6,"stone");building(-19,-8,15,11,6,"wood");building(-30,-18,10,8,5,"brick");
for(let i=0;i<38;i++){let a=i*.81,r=3+(i%8)*1.2;let b=M(new THREE.DodecahedronGeometry(1.2+(i%4)*.35),mat(T.stone));b.position.set(42+Math.cos(a)*r,.75+(i%3)*.25,4+Math.sin(a)*r);b.scale.y=.7;scene.add(b)}
for(let i=0;i<25;i++){let a=i*.79,r=4+(i%6)*1.4;let b=M(new THREE.DodecahedronGeometry(1.3+(i%4)*.3),mat(T.stone));b.position.set(54+Math.cos(a)*r,1+(i%3)*.3,44+Math.sin(a)*r);b.scale.y=.75;scene.add(b)}
for(let x=-30;x<-12;x+=3)for(let z=42;z<57;z+=3.2)box(x,.5,z,.7,1,.18,mat(T.stone));

// Expedition Tent visual
let tent=M(new THREE.ConeGeometry(7,7,4),new THREE.MeshStandardMaterial({color:0xb7a073,roughness:1}));tent.rotation.y=Math.PI/4;tent.scale.z=.7;tent.position.set(0,3.3,-38);scene.add(tent);
box(0,.5,-31,14,1,5,mat(T.wood));

// player

// N64-STYLE ARTICULATED PLAYER — gameplay position remains this Group.
function n64Mat(c){return new THREE.MeshLambertMaterial({color:c,flatShading:true})}
function n64Mesh(g,c){let o=new THREE.Mesh(g,n64Mat(c));o.castShadow=true;o.receiveShadow=true;return o}
function makeFaceTexture(){
 let cv=document.createElement("canvas");cv.width=cv.height=32;let c=cv.getContext("2d");
 c.imageSmoothingEnabled=false;c.fillStyle="#d5aa80";c.fillRect(0,0,32,32);
 c.fillStyle="#4a3124";c.fillRect(6,10,7,3);c.fillRect(19,10,7,3);
 c.fillStyle="#f6f0df";c.fillRect(8,13,5,4);c.fillRect(19,13,5,4);
 c.fillStyle="#20323c";c.fillRect(10,14,2,3);c.fillRect(20,14,2,3);
 c.fillStyle="#a96e52";c.fillRect(14,19,4,2);
 c.fillStyle="#704536";c.fillRect(11,24,10,2);
 let t=new THREE.CanvasTexture(cv);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;return t
}
const n64FaceTex=makeFaceTexture();
function makeN64Human(colors={}){
 const C={coat:colors.coat||0x79543a,pants:colors.pants||0x263343,skin:colors.skin||0xd5aa80,hat:colors.hat||0x5b3b24,shirt:colors.shirt||0xd8c7a5,boot:0x2f241d,bag:0x654225};
 let root=new THREE.Group();root.userData.limbs={};
 // legs are proper separate pivots
 [-1,1].forEach((s,i)=>{
   let hip=new THREE.Group();hip.position.set(.23*s,1.05,0);root.add(hip);
   let thigh=n64Mesh(new THREE.CylinderGeometry(.17,.20,.82,6),C.pants);thigh.position.y=-.36;hip.add(thigh);
   let shinPivot=new THREE.Group();shinPivot.position.y=-.78;hip.add(shinPivot);
   let shin=n64Mesh(new THREE.CylinderGeometry(.145,.17,.72,6),C.pants);shin.position.y=-.31;shinPivot.add(shin);
   let boot=n64Mesh(new THREE.BoxGeometry(.32,.24,.62),C.boot);boot.position.set(0,-.72,.16);shinPivot.add(boot);
   root.userData.limbs[i===0?"legL":"legR"]={hip,knee:shinPivot};
 });
 // pelvis + angular jacket torso
 let pelvis=n64Mesh(new THREE.BoxGeometry(.78,.40,.55),C.pants);pelvis.position.y=1.12;root.add(pelvis);
 let torso=n64Mesh(new THREE.CylinderGeometry(.47,.64,1.28,6),C.coat);torso.position.y=1.86;root.add(torso);
 let shirt=n64Mesh(new THREE.BoxGeometry(.38,.7,.035),C.shirt);shirt.position.set(0,1.98,.515);root.add(shirt);
 // collar triangles
 let colGeo=new THREE.ConeGeometry(.28,.48,3);
 let colL=n64Mesh(colGeo,0x4e3525);colL.scale.set(.6,1,.15);colL.position.set(-.22,2.22,.55);colL.rotation.z=-.45;root.add(colL);
 let colR=n64Mesh(colGeo,0x4e3525);colR.scale.set(.6,1,.15);colR.position.set(.22,2.22,.55);colR.rotation.z=.45;root.add(colR);
 // arms
 [-1,1].forEach((s,i)=>{
   let shoulder=new THREE.Group();shoulder.position.set(.60*s,2.18,0);root.add(shoulder);
   let upper=n64Mesh(new THREE.CylinderGeometry(.13,.16,.72,6),C.coat);upper.position.y=-.32;shoulder.add(upper);
   let elbow=new THREE.Group();elbow.position.y=-.68;shoulder.add(elbow);
   let fore=n64Mesh(new THREE.CylinderGeometry(.115,.135,.62,6),C.coat);fore.position.y=-.27;elbow.add(fore);
   let hand=n64Mesh(new THREE.SphereGeometry(.145,6,5),C.skin);hand.position.y=-.62;elbow.add(hand);
   root.userData.limbs[i===0?"armL":"armR"]={shoulder,elbow};
 });
 // neck/head
 let neck=n64Mesh(new THREE.CylinderGeometry(.15,.17,.23,6),C.skin);neck.position.y=2.62;root.add(neck);
 let head=n64Mesh(new THREE.BoxGeometry(.72,.76,.66),C.skin);head.position.y=3.00;root.add(head);
 // face is an ultra-low-res texture plane
 let face=new THREE.Mesh(new THREE.PlaneGeometry(.60,.62),new THREE.MeshBasicMaterial({map:n64FaceTex,transparent:false}));
 face.position.set(0,3.00,.336);root.add(face);
 // simple ears
 let earL=n64Mesh(new THREE.BoxGeometry(.12,.24,.15),C.skin);earL.position.set(-.41,3.0,0);root.add(earL);
 let earR=n64Mesh(new THREE.BoxGeometry(.12,.24,.15),C.skin);earR.position.set(.41,3.0,0);root.add(earR);
 // fedora: chunky N64 silhouette
 let brim=n64Mesh(new THREE.CylinderGeometry(.69,.69,.09,10),C.hat);brim.position.y=3.43;brim.scale.z=.82;root.add(brim);
 let crown=n64Mesh(new THREE.CylinderGeometry(.36,.45,.43,8),C.hat);crown.position.y=3.65;root.add(crown);
 let band=n64Mesh(new THREE.CylinderGeometry(.455,.455,.10,8),0x2d251e);band.position.y=3.51;root.add(band);
 // satchel + diagonal strap
 let bag=n64Mesh(new THREE.BoxGeometry(.55,.58,.25),C.bag);bag.position.set(.52,1.35,-.36);bag.rotation.z=-.10;root.add(bag);
 let strap=n64Mesh(new THREE.BoxGeometry(.08,1.6,.06),0x4b3425);strap.position.set(.14,1.94,-.30);strap.rotation.z=-.42;root.add(strap);
 // chunky field gloves? no — bare hands better
 root.userData.animTime=0;
 return root
}
const player=new THREE.Group();
const n64PlayerVisual=makeN64Human();
player.add(n64PlayerVisual);
player.position.set(0,terrainH(0,-56),-56);scene.add(player);
let adventurePlayerVisual=n64PlayerVisual; // compatibility with existing code
// N64 DEV 1.3 — GETTYSBURG FIELD MINIMAP
const miniMap=document.getElementById("miniMap"),miniCtx=miniMap?miniMap.getContext("2d"):null;
const MINI_W=220,MINI_H=180,MIN_X0=-88,MIN_X1=88,MIN_Z0=-72,MIN_Z1=72;
function miniXY(x,z){
 return [(x-MIN_X0)/(MIN_X1-MIN_X0)*MINI_W,(z-MIN_Z0)/(MIN_Z1-MIN_Z0)*MINI_H]
}
const MINI_LOCATIONS=[
 ["EXPEDITION CAMP",0,-56],
 ["LEE'S HQ",-60,42],
 ["EXPEDITION SUPPLY",9,50],
 ["SEMINARY RIDGE",-50,24],
 ["PICKETT'S CHARGE",-12,10],
 ["CEMETERY RIDGE",18,10],
 ["THE ANGLE",25,3],
 ["PEACH ORCHARD",4,27],
 ["WHEATFIELD",22,33],
 ["DEVIL'S DEN",42,22],
 ["LITTLE ROUND TOP",55,30],
 ["CULP'S HILL",52,-15]
];
function drawMiniMap(){
 if(!miniCtx)return;
 let c=miniCtx;
 c.clearRect(0,0,MINI_W,MINI_H);
 // muted battlefield parchment/grass base
 c.fillStyle="#6f8052";c.fillRect(0,0,MINI_W,MINI_H);
 // terrain bands
 c.fillStyle="#758a59";c.beginPath();c.moveTo(0,32);c.bezierCurveTo(55,16,110,44,220,25);c.lineTo(220,0);c.lineTo(0,0);c.fill();
 c.fillStyle="#5e7448";c.beginPath();c.moveTo(0,136);c.bezierCurveTo(60,116,140,152,220,122);c.lineTo(220,180);c.lineTo(0,180);c.fill();
 // major road / route
 c.strokeStyle="#b79c6a";c.lineWidth=4;c.beginPath();
 [[-68,47],[-38,32],[-8,16],[18,8],[42,21],[60,31]].forEach((p,i)=>{let q=miniXY(...p);i?c.lineTo(...q):c.moveTo(...q)});c.stroke();
 // ridge lines
 c.strokeStyle="#475b3d";c.lineWidth=2;
 [[-50,24],[-20,18],[18,10],[55,30]].forEach((p,i)=>{let q=miniXY(...p);if(i===0)c.beginPath(),c.moveTo(...q);else c.lineTo(...q)});c.stroke();
 // location markers + labels
 c.font="bold 7px system-ui";c.textBaseline="middle";
 MINI_LOCATIONS.forEach(([name,x,z],i)=>{
   let [mx,my]=miniXY(x,z);
   c.fillStyle=(name==="EXPEDITION CAMP"||name==="EXPEDITION SUPPLY")?"#e0b95f":"#eee0b4";
   c.beginPath();c.arc(mx,my,2.8,0,Math.PI*2);c.fill();
   c.fillStyle="#101820";
   let align=mx>155?"right":"left";c.textAlign=align;
   let tx=mx+(align==="left"?5:-5),ty=my+(i%2?5:-5);
   c.fillText(name,tx,ty);
 });
 // player arrow
 let [px,py]=miniXY(player.position.x,player.position.z);
 c.save();c.translate(px,py);c.rotate(-player.rotation.y);
 c.fillStyle="#d83c31";c.strokeStyle="#fff4d5";c.lineWidth=1.2;
 c.beginPath();c.moveTo(0,-7);c.lineTo(5,6);c.lineTo(0,3);c.lineTo(-5,6);c.closePath();c.fill();c.stroke();c.restore();
 // border
 c.strokeStyle="#d4ad5b";c.lineWidth=2;c.strokeRect(1,1,MINI_W-2,MINI_H-2);
}


const interactables=[];
function marker(type,id,x,z){let o=M(new THREE.OctahedronGeometry(.7),new THREE.MeshStandardMaterial({color:type==="landmark"?0xdfb35a:type==="relic"?0xb77a3a:0x5a8aa7,emissive:type==="landmark"?0x5b3b05:0x2d1804,emissiveIntensity:.8}));o.position.set(x,terrainH(x,z)+1.6,z);o.userData={type,id};scene.add(o);interactables.push(o);return o}
LANDMARKS.forEach(l=>marker("landmark",l.id,l.x,l.z));
RELICS.forEach(r=>{let m=marker("relic",r.id,r.x,r.z);if(state.relics.includes(r.id))m.visible=false});
marker("tent","tent",0,-35);
marker("quiz","quiz",9,-35);


// BETA 2.3 — organic adventure environment and interior worlds
const interiorObjects=[];
function organicTree(x,z,s=1){
 let trunk=toonMesh(new THREE.CylinderGeometry(.28*s,.48*s,3.2*s,7),0x60412b);trunk.position.set(x,1.6*s,z);scene.add(trunk);
 let crown=toonMesh(new THREE.IcosahedronGeometry(2.1*s,1),0x456f43);crown.scale.set(1,1.25,.9);crown.position.set(x,4.4*s,z);scene.add(crown);
}
function cottage(x,z,w=12,d=9,h=5,wall=0xa48a68,roof=0x68422d){
 let g=new THREE.Group();
 let body=toonMesh(new THREE.BoxGeometry(w,h,d),wall);body.position.y=h/2;g.add(body);
 let r=toonMesh(new THREE.ConeGeometry(Math.max(w,d)*.72,3.4,4),roof);r.rotation.y=Math.PI/4;r.position.y=h+1.7;g.add(r);
 let door=toonMesh(new THREE.BoxGeometry(2,2.8,.28),0x4a2f1e);door.position.set(0,1.4,d/2+.15);g.add(door);
 g.position.set(x,0,z);scene.add(g);return g;
}
// soften battlefield with rolling tree clusters, split rail fences, orchards, roads
for(let i=0;i<46;i++) organicTree(-82+(i*29)%164,-65+(i*47)%130,.7+(i%4)*.12);
cottage(-60,42,14,10,5.5); // HQ exterior
// winding road stones
for(let i=0;i<22;i++){let st=toonMesh(new THREE.DodecahedronGeometry(.45+(i%3)*.1,0),0x847c6d);st.position.set(-52+i*5,.18,38+Math.sin(i*.6)*2);st.scale.y=.35;scene.add(st)}
// flags/quest markers instead of floating octahedron-only look
function makeBanner(x,z,c=0xc6a455){let pole=toonMesh(new THREE.CylinderGeometry(.07,.09,3,6),0x5b442e);pole.position.set(x,1.5,z);scene.add(pole);let f=toonMesh(new THREE.PlaneGeometry(1.4,.8),c);f.position.set(x+.72,2.4,z);scene.add(f)}

// Build actual interior spaces far outside world map.
const interiors={hq:{origin:new THREE.Vector3(0,0,260),spawn:new THREE.Vector3(0,0,252)},shop:{origin:new THREE.Vector3(80,0,260),spawn:new THREE.Vector3(80,0,253)}};
function interiorBox(x,y,z,sx,sy,sz,c){let o=toonMesh(new THREE.BoxGeometry(sx,sy,sz),c);o.position.set(x,y,z);scene.add(o);interiorObjects.push(o);return o}
function buildInterior(origin,type){
 let x=origin.x,z=origin.z;
 if(type==="shop")return; // shop is now the exterior tent outfitter.

 // OPEN-SIDED LEE HQ DIORAMA INTERIOR.
 // Floor, back wall, partial side walls, and ceiling trim only.
 // The front and most of both sides stay open so the third-person camera can see inside.
 interiorBox(x,.1,z,22,.2,20,0x4d3828); // floor
 interiorBox(x,3,z+9.6,22,6,.30,0x7a654d); // back wall
 interiorBox(x-10.7,3,z+4.8,.30,6,9.6,0x7a654d); // left rear half-wall
 interiorBox(x+10.7,3,z+4.8,.30,6,9.6,0x7a654d); // right rear half-wall

 // Ceiling beams rather than a solid ceiling.
 for(let bx=-8;bx<=8;bx+=4)interiorBox(x+bx,5.65,z+1,.20,.35,17.5,0x473226);
 interiorBox(x,5.65,z+8.9,21,.35,.25,0x473226);

 // Fireplace/hearth impression.
 interiorBox(x-7.8,1.6,z+8.9,3.6,3.2,.55,0x5e4635);
 interiorBox(x-7.8,.55,z+7.9,4.1,1.1,2.3,0x66503e);

 // Desk and map table.
 let desk=interiorBox(x,1.0,z+1.6,7,1.4,3,0x6a472d);
 desk.userData={type:"interiorClue",id:"hqDesk"};interactables.push(desk);

 // Back-wall command map.
 let map=interiorBox(x,2.65,z+9.40,6.5,3.2,.18,0xc9b98e);
 map.userData={type:"interiorClue",id:"hqMap"};interactables.push(map);

 // Shelves and document crates.
 interiorBox(x+7.6,1.8,z+6.8,2.2,3.6,3.0,0x5a402c);
 interiorBox(x+7.6,.65,z+2.8,2.4,1.3,2.4,0x775334);
 interiorBox(x-5.2,.65,z+4.2,2.2,1.3,2.0,0x775334);

 // Chairs/stools.
 for(let sx of [-2.6,2.6]){
   interiorBox(x+sx,.55,z-.2,1.3,1.1,1.3,0x563a26);
 }

 // Exit marker at the open front edge.
 let exit=interiorBox(x,1.2,z-8.7,2.6,2.4,.18,0x3a251a);
 exit.userData={type:"interiorExit",id:"hqExit"};interactables.push(exit);

 // Warm lighting.
 let warm=new THREE.PointLight(0xffc978,1.8,28);
 warm.position.set(x,4,z+2);scene.add(warm);interiorObjects.push(warm);
 let warm2=new THREE.PointLight(0xffd49a,.9,18);
 warm2.position.set(x-7,2.4,z+7);scene.add(warm2);interiorObjects.push(warm2);
}
buildInterior(interiors.hq.origin,"hq");

// Exterior doors are true proximity targets.
let hqDoor=toonMesh(new THREE.BoxGeometry(2.1,2.8,.35),0x3d2518);hqDoor.position.set(-60,1.4,36.8);hqDoor.userData={type:"building",id:"leeHQ"};scene.add(hqDoor);interactables.push(hqDoor);

let returnPos=new THREE.Vector3(0,0,-45);
function enterInterior(which){
 returnPos.copy(player.position);state.interior=which;
 let sp=interiors[which].spawn;player.position.copy(sp);camera.position.set(sp.x+8.5,6.7,sp.z-9);camera.lookAt(sp.x,2.0,sp.z+3.5);
 document.getElementById("interiorLabel").textContent=which==="shop"?"EXPEDITION SUPPLY SHOP":"LEE'S HEADQUARTERS";document.getElementById("interiorLabel").classList.add("on");
 document.body.classList.add("cinematic-bars");setTimeout(()=>document.body.classList.remove("cinematic-bars"),500);save();
}
function exitInterior(){state.interior="world";player.position.copy(returnPos);document.getElementById("interiorLabel").classList.remove("on");save()}
function inspectInteriorClue(id){
 if(id==="hqMap"){state.xp+=75;state.tokens+=5;toast("COMMAND MAP STUDIED • +75 XP • +5 TOKENS")}
 else{state.xp+=50;state.tokens+=3;toast("HEADQUARTERS CLUE RECORDED • +50 XP • +3 TOKENS")}save();
}
const MERCHANT_ITEMS=[
{id:"lamp",name:"Brighter Lantern",cost:20,desc:"Improves dark interior investigations."},
{id:"bag",name:"Expanded Field Satchel",cost:30,desc:"A larger evidence carrying case."},
{id:"lens",name:"Survey Lens",cost:35,desc:"Improves long-distance photography."},
{id:"binos",name:"Officer's Binoculars",cost:40,desc:"Advanced terrain observation."},
{id:"map",name:"1863 Map Overlay",cost:50,desc:"Unlocks an enhanced historic map view."}
];
function openMerchant(){
 let g=document.getElementById("merchantGrid");g.innerHTML=MERCHANT_ITEMS.map(i=>`<div class="merchant-item"><h3>${i.name}</h3><p>${i.desc}</p><b>${state.upgrades[i.id]?"OWNED":"🪙 "+i.cost+" TOKENS"}</b>${state.upgrades[i.id]?"":`<button data-merch="${i.id}">PURCHASE</button>`}</div>`).join("");
 show("merchantOverlay");document.querySelectorAll("[data-merch]").forEach(b=>b.onclick=()=>{let item=MERCHANT_ITEMS.find(i=>i.id===b.dataset.merch);if(state.tokens<item.cost)return toast("NOT ENOUGH EXPEDITION TOKENS");state.tokens-=item.cost;state.upgrades[item.id]=true;sfx(successSound);save();openMerchant();toast(item.name.toUpperCase()+" ACQUIRED")})
}


const NPCS=[
 {id:"morgan",name:"Morgan Reed",role:"ECHOES FIELD COORDINATOR",icon:"🧭",x:-4,z:-45,intro:"Welcome to Gettysburg. The diamonds mark major investigations, but some of the best history is found between them.",quest:{id:"firstThree",title:"Three Corners of the Battlefield",text:"Record any three major landmarks, then report back to me.",reward:35}},
 {id:"clara",name:"Clara Bennett",role:"FIELD PHOTOGRAPHER",icon:"📷",x:20,z:25,intro:"A photograph is evidence when you study angle, structures, vegetation, monuments, and change over time.",quest:{id:"photoQuest",title:"Then & Now",text:"Recover the historic Little Round Top photograph relic.",reward:30}},
 {id:"eli",name:"Eli Carter",role:"BATTLEFIELD CARTOGRAPHER",icon:"🗺️",x:40,z:34,intro:"Maps flatten a battlefield. Distance, elevation, roads, walls, and sight lines are the missing dimension.",quest:{id:"roundTopQuest",title:"Read the High Ground",text:"Record Little Round Top and Cemetery Ridge.",reward:40}},
 {id:"anna",name:"Anna Keller",role:"CIVILIAN HISTORY INTERPRETER",icon:"🏠",x:-20,z:-6,intro:"Gettysburg was a community before it became a battlefield. Homes and farms became part of the military landscape.",quest:{id:"farmQuest",title:"The Civilian Battlefield",text:"Record the Civilian Farms landmark and investigate Lee's Headquarters interior.",reward:35}},
 {id:"sam",name:"Sam Whitaker",role:"RELICS & MATERIAL CULTURE",icon:"🔎",x:5,z:-31,intro:"An object without context is just an object. Provenance and documentation are what make it evidence.",quest:{id:"relicQuest",title:"Evidence Has Context",text:"Recover any two relics and deposit at least one at Expedition Camp.",reward:45}}
];
function npcModel(n){
 let colors=n.id==="clara"?{coat:0x4f6878,hat:0x584330}:n.id==="anna"?{coat:0x76535e,hat:0x6a503a}:n.id==="eli"?{coat:0x4d6247,hat:0x4b3829}:{coat:0x526676,hat:0x4c3827};
 let g=new THREE.Group(),visual=makeN64Human(colors);visual.scale.setScalar(.94);g.add(visual);
 g.position.set(n.x,0,n.z);g.userData={type:"npc",id:n.id,n64Visual:visual};scene.add(g);interactables.push(g);
 return g
}
NPCS.forEach(npcModel);
// N64 DEV 1.1 — WALK-UP EXPEDITION SUPPLY TENT
const supplyTent=new THREE.Group();supplyTent.position.set(9,0,50);scene.add(supplyTent);
function supplyPart(g,c,x,y,z,rx=0,ry=0,rz=0){
 let m=n64Mesh(g,c);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);supplyTent.add(m);return m
}
// canvas ground cloth
supplyPart(new THREE.BoxGeometry(12.5,.16,7.6),0x715a3e,0,.08,0);
// timber frame
for(let x of [-5.5,5.5])for(let z of [-3.15,3.15])
 supplyPart(new THREE.CylinderGeometry(.09,.13,5.5,6),0x594027,x,2.75,z);
// central ridge pole
supplyPart(new THREE.CylinderGeometry(.08,.10,7.3,6),0x594027,0,5.45,0,Math.PI/2,0,0);
// sloped canvas roof
let roofL=supplyPart(new THREE.BoxGeometry(6.7,.13,7.5),0xb6a16e,-2.85,5.05,0,0,0,-.36);
let roofR=supplyPart(new THREE.BoxGeometry(6.7,.13,7.5),0xb6a16e,2.85,5.05,0,0,0,.36);
// rear canvas panel and side half-flaps
supplyPart(new THREE.BoxGeometry(11.6,.12,5.0),0xa89465,0,2.55,3.45,Math.PI/2,0,0);
let sideL=supplyPart(new THREE.BoxGeometry(4.2,.12,4.8),0xab9868,-5.3,2.45,1.2,Math.PI/2,.12,0);
let sideR=supplyPart(new THREE.BoxGeometry(4.2,.12,4.8),0xab9868,5.3,2.45,1.2,Math.PI/2,-.12,0);
// walk-up wooden counter at the OPEN front
supplyPart(new THREE.BoxGeometry(9.2,1.30,1.20),0x5b3c24,0,.90,-3.05);
supplyPart(new THREE.BoxGeometry(9.8,.18,1.55),0x402b1c,0,1.60,-3.05);
// rear shelving
for(let yy of [1.35,2.55,3.75])
 supplyPart(new THREE.BoxGeometry(9.8,.13,.95),0x553820,0,yy,3.0);
// crates / supplies
for(let x of [-4.0,-2.0,0,2.0,4.0])
 supplyPart(new THREE.BoxGeometry(1.35,1.05,1.15),0x7c5432,x,.55,2.35);
let lantern=supplyPart(new THREE.CylinderGeometry(.20,.28,.62,8),0xd1a23e,-3.4,2.02,-2.72);
let fieldBag=supplyPart(new THREE.BoxGeometry(.82,.90,.36),0x684329,3.35,2.05,-2.72);
// low-res N64-style sign
let supplyCanvas=document.createElement("canvas");supplyCanvas.width=256;supplyCanvas.height=64;
let sc=supplyCanvas.getContext("2d");sc.imageSmoothingEnabled=false;
sc.fillStyle="#4a301e";sc.fillRect(0,0,256,64);sc.strokeStyle="#cf9e4d";sc.lineWidth=4;sc.strokeRect(2,2,252,60);
sc.fillStyle="#ead080";sc.font="bold 19px Georgia";sc.textAlign="center";sc.fillText("EXPEDITION SUPPLY",128,40);
let supplyTexture=new THREE.CanvasTexture(supplyCanvas);supplyTexture.magFilter=THREE.NearestFilter;supplyTexture.minFilter=THREE.NearestFilter;
let supplySign=new THREE.Mesh(new THREE.PlaneGeometry(7.9,1.8),new THREE.MeshBasicMaterial({map:supplyTexture}));
supplySign.position.set(0,4.55,-3.55);supplyTent.add(supplySign);
// merchant NPC behind counter
const supplyMerchant=makeN64Human({coat:0x6c4a30,pants:0x303944,hat:0x4b3221,shirt:0xd9c7a4});
supplyMerchant.scale.setScalar(.96);supplyMerchant.position.set(0,0,-1.35);supplyMerchant.rotation.y=Math.PI;supplyTent.add(supplyMerchant);
// interaction object exactly at customer side of counter
let supplyInteract=new THREE.Object3D();supplyInteract.position.set(9,1,45.95);
supplyInteract.userData={type:"merchant",id:"merchant"};scene.add(supplyInteract);interactables.push(supplyInteract);
// warm safe-zone glow
let supplyGlow=new THREE.PointLight(0xffc675,1.25,17);supplyGlow.position.set(9,3.2,49);scene.add(supplyGlow);

function sideQuestDone(id){if(id==="firstThree")return state.landmarks.length>=3;if(id==="photoQuest")return state.relics.includes("photo");if(id==="roundTopQuest")return state.landmarks.includes("roundtop")&&state.landmarks.includes("ridge");if(id==="farmQuest")return state.landmarks.includes("farm")&&state.interiors.includes("leeHQ");if(id==="relicQuest")return state.relics.length>=2&&state.deposited.length>=1;return false}
function openNpc(id){
 let n=NPCS.find(x=>x.id===id);if(!n)return;if(!state.npcTalks.includes(id))state.npcTalks.push(id);
 let q=n.quest,done=sideQuestDone(q.id),claimed=state.sidequests[q.id]==="claimed";
 document.getElementById("npcRole").textContent=n.role;document.getElementById("npcName").textContent=n.name;document.getElementById("npcPortrait").textContent=n.icon;
 document.getElementById("npcText").textContent=done&&!claimed?`You completed ${q.title}. Nice field work.`:claimed?"Keep exploring. The battlefield rewards curiosity.":n.intro;
 let choices=document.getElementById("npcChoices");choices.innerHTML="";
 if(!claimed){
  let a=document.createElement("button");a.textContent=done?`✓ CLAIM REWARD — ${q.reward} TOKENS`:`SIDE INVESTIGATION: ${q.title}`;
  a.onclick=()=>{if(done){state.tokens+=q.reward;state.xp+=q.reward*5;state.sidequests[q.id]="claimed";save();hide("npcOverlay");document.getElementById("questCompleteTitle").textContent=q.title;document.getElementById("questCompleteText").textContent=`+${q.reward} Expedition Tokens • +${q.reward*5} XP`;show("questComplete")}else{state.sidequests[q.id]="active";save();document.getElementById("npcText").textContent=q.text;choices.innerHTML="";let b=document.createElement("button");b.textContent="I'LL INVESTIGATE IT";b.onclick=()=>hide("npcOverlay");choices.appendChild(b)}};choices.appendChild(a)
 }
 let talk=document.createElement("button");talk.textContent="ASK ABOUT THIS AREA";talk.onclick=()=>{document.getElementById("npcText").textContent=n.intro+" "+q.text};choices.appendChild(talk);
 show("npcOverlay");save()
}
const SECRET_SPOTS=[{id:"wallCache",x:25,z:18,label:"Stone Wall Field Cache",tokens:8},{id:"orchardCache",x:-48,z:-29,label:"Peach Orchard Field Note",tokens:10},{id:"denCache",x:39,z:3,label:"Devil's Den Hidden Photograph",tokens:12},{id:"ridgeCache",x:-51,z:10,label:"Pickett's Charge Distance Marker",tokens:10}];
SECRET_SPOTS.forEach(s=>{if(state.secrets.includes(s.id))return;let c=toonMesh(new THREE.DodecahedronGeometry(.45,0),0xf0c45c);c.position.set(s.x,terrainH(s.x,s.z)+.7,s.z);c.userData={type:"secret",id:s.id};scene.add(c);interactables.push(c)});
function findSecret(id){let s=SECRET_SPOTS.find(x=>x.id===id);if(!s||state.secrets.includes(id))return;state.secrets.push(id);state.tokens+=s.tokens;state.xp+=100;let o=interactables.find(x=>x.userData&&x.userData.type==="secret"&&x.userData.id===id);if(o)o.visible=false;save();toast("SECRET DISCOVERY • +"+s.tokens+" TOKENS")}

// helpers
let modal=false,near=null,keys={},joy={active:false,x:0,y:0},touchSprint=false,last=performance.now();
function syncModal(){modal=!!document.querySelector(".overlay:not(.hidden)");if(!modal)Object.keys(keys).forEach(k=>keys[k]=false)}
function show(id){let e=document.getElementById(id);if(!e)return;e.classList.remove("hidden");syncModal()}
function hide(id){let e=document.getElementById(id);if(!e)return;e.classList.add("hidden");syncModal()}
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=function(){hide(this.dataset.close)});
function toast(s){let t=document.getElementById("toast");t.textContent=s;t.classList.remove("hidden");setTimeout(()=>t.classList.add("hidden"),1700)}
function areaName(x,z){if(x<-50)return"Seminary Ridge / Lee's Headquarters";if(x>47&&z>25)return"Little Round Top";if(x>30&&z<15)return"Devil's Den";if(x>12&&z<-10)return"Peach Orchard";if(z>38&&x<0)return"National Cemetery";if(z>10&&Math.abs(x)<25)return"Cemetery Ridge";if(x<-30&&z>-5)return"Pickett's Charge Field";return"Gettysburg Battlefield"}

// Landmark education
let currentLandmark=null;
function openLandmark(id){
 const l=LANDMARKS.find(x=>x.id===id);if(!l)return;
 currentLandmark=l;
 const B={
  roundtop:[["Joshua Lawrence ____ commanded the 20th Maine.","chamberlain"],["Little Round Top protected the Union ____ flank.","left"],["The 20th Maine is famous for a ____ charge.","bayonet"]],
  devils:[["Devil's Den is famous for massive ____ formations.","rock|boulder"],["Major fighting here occurred July __, 1863.","2|second"],["The terrain offered both cover and limited ____.","visibility|movement"]],
  pickett:[["Pickett's Charge crossed roughly three-quarters of a ____.","mile"],["The assault moved toward ____ Ridge.","cemetery"],["It occurred on July __, 1863.","3|third"]],
  lee:[["Robert E. ____ commanded the Army of Northern Virginia.","lee"],["His headquarters was near ____ Ridge.","seminary"],["The nearby road was the Chambersburg ____.","pike"]],
  peach:[["The Peach Orchard stood near the ____ Road.","emmitsburg"],["Its fighting was on the battle's ____ day.","second|2"],["The advanced Union position formed a difficult ____.","salient|line"]],
  ridge:[["Cemetery Ridge was a major ____ defensive position.","union"],["The Union line is often described as a fish____.","hook"],["Pickett's Charge struck toward this ____.","ridge|position"]],
  cemetery:[["Abraham ____ delivered the Gettysburg Address.","lincoln"],["He delivered it in November ____.","1863"],["The cemetery honors Union soldiers who ____ at Gettysburg.","died|fell"]]
 };
 let qs=B[id]||[["This site is part of the Battle of ____.","gettysburg"],["The battle occurred in ____.","1863"],["Historians use evidence to interpret the ____.","past|history"]];
 document.getElementById("landmarkEra").textContent=l.era||"GETTYSBURG FIELD INVESTIGATION";
 document.getElementById("landmarkTitle").textContent=l.name;
 document.getElementById("landmarkPhoto").src=l.photo||"assets/archive_card.jpg";
 document.getElementById("landmarkPhoto").onerror=function(){this.src="assets/archive_card.jpg"};
 document.getElementById("photoCredit").textContent=l.credit||"Echoes Field Archive";
 document.getElementById("landmarkWriteup").innerHTML=(l.writeup||[l.lesson||"Investigate this location as historical evidence."]).map(x=>`<p>${x}</p>`).join("");
 document.getElementById("landmarkVideo").innerHTML=l.video?`<div class="station-video"><iframe title="${l.name}" src="${l.video}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>`:"";
 let box=document.querySelector("#landmark .journal-box"),saved=state.notes[id]&&typeof state.notes[id]==="object"?state.notes[id]:{};
 box.innerHTML=`<b>ECHOES FIELD JOURNAL — KNOWLEDGE CHECK</b><p>Complete these notes using what you learned here.</p>${qs.map((q,i)=>`<div class="fill-blank" id="fb${i}"><p>${q[0]}</p><input id="ans${i}" value="${saved[i]||""}" autocomplete="off"></div>`).join("")}<button id="verifyLandmark">VERIFY & RECORD LANDMARK</button>`;
 document.getElementById("verifyLandmark").onclick=()=>{let good=0,out={};qs.forEach((q,i)=>{let v=document.getElementById("ans"+i).value.trim().toLowerCase().replace(/[^\w\s]/g,"");out[i]=v;let ok=q[1].split("|").some(a=>v.includes(a));let el=document.getElementById("fb"+i);el.classList.toggle("ok",ok);el.classList.toggle("bad",!ok);if(ok)good++});if(good<qs.length){toast("FIELD NOTES INCOMPLETE — CHECK THE LANDMARK AGAIN");return}state.notes[id]=out;if(!state.landmarks.includes(id)){state.landmarks.push(id);state.xp+=250;state.tokens+=20;sfx(successSound)}save();hide("landmark");toast("LANDMARK VERIFIED • +250 XP • +20 TOKENS")};
 show("landmark");
}
function openRelic(id){
 if(state.landmarks.length<8){toast("RELIC RECOVERY UNLOCKS AFTER ALL 8 LANDMARKS ARE RECORDED");return}
 const r=RELICS.find(x=>x.id===id);currentRelic=r;
 document.getElementById("relicTitle").textContent=r.name;document.getElementById("relicImage").src=r.img;document.getElementById("relicText").textContent=r.text;show("relicReveal")
}
document.getElementById("relicContinue").onclick=function(){
 if(!currentRelic)return;
 if(!state.relics.includes(currentRelic.id)){state.relics.push(currentRelic.id);state.xp+=150;state.tokens+=15;sfx(pickupSound);interactables.find(o=>o.userData.type==="relic"&&o.userData.id===currentRelic.id).visible=false}
 save();hide("relicReveal");toast(currentRelic.name.toUpperCase()+" ADDED TO FIELD PACK");
}

// Tent / deposit / reconstruction
function openTent(){
 document.getElementById("tentGrid").innerHTML=RELICS.map(r=>{
  const have=state.relics.includes(r.id),dep=state.deposited.includes(r.id);
  return `<div class="tent-card ${dep?"deposited":""}"><img src="${r.img}" onerror="this.src='assets/artifact_piece.jpg'"><b>${r.name}</b><span>${dep?"DEPOSITED":have?"IN FIELD PACK":"NOT RECOVERED"}</span>${have&&!dep?`<button data-deposit="${r.id}">DEPOSIT RELIC</button>`:""}</div>`;
 }).join("");
 document.querySelectorAll("[data-deposit]").forEach(b=>b.onclick=function(){
  const id=this.dataset.deposit;if(!state.deposited.includes(id)){state.deposited.push(id);state.xp+=75;state.tokens+=5;sfx(clickSound);save()}openTent()
 });
 renderTentPuzzle();show("tent")
}
let pOrder=[2,0,1],pSel=null;
function renderTentPuzzle(){
 const el=document.getElementById("tentPuzzle");
 if(state.deposited.length<6){el.innerHTML=`<b>EVIDENCE RECONSTRUCTION LOCKED</b><p>Deposit ${6-state.deposited.length} more relic(s) to unlock the battlefield reconstruction.</p>`;return}
 if(state.evidenceSolved){el.innerHTML="<b>GETTYSBURG EVIDENCE BOARD COMPLETE ✓</b><p>Your relics and landmark notes are cataloged. The Trivia Showdown is unlocked at the podium beside the tent.</p>";return}
 const labels=["LANDSCAPE","MATERIAL EVIDENCE","HISTORICAL MEMORY"];
 el.innerHTML=`<b>RECONSTRUCT THE HISTORIAN'S CASE</b><p>Put the three evidence categories in the order you should build an interpretation: begin with the physical place, connect artifacts and documents, then consider how the event was remembered.</p><div class="puzzle-row" id="recon"></div>`;
 const board=document.getElementById("recon");
 pOrder.forEach((v,i)=>{let b=document.createElement("button");b.className="puzzle-piece"+(pSel===i?" sel":"");b.textContent=labels[v];b.onclick=function(){if(pSel===null){pSel=i;renderTentPuzzle()}else{let t=pOrder[pSel];pOrder[pSel]=pOrder[i];pOrder[i]=t;pSel=null;if(pOrder.every((x,j)=>x===j)){state.evidenceSolved=true;state.xp+=600;sfx(successSound);save();toast("EVIDENCE BOARD COMPLETE — TRIVIA SHOWDOWN UNLOCKED")}renderTentPuzzle()}};board.appendChild(b)})
}

// Field journal
function openJournal(){
 document.getElementById("journalXP").textContent=state.xp+" XP";
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=function(){document.querySelectorAll("#tabs button").forEach(x=>x.classList.remove("active"));this.classList.add("active");renderJournal(this.dataset.tab)});
 renderJournal("landmarks");show("journal")
}
function renderJournal(tab){
 let body=document.getElementById("journalBody"),html="";
 if(tab==="landmarks")html=LANDMARKS.map(l=>`<div class="journal-entry"><b>${state.landmarks.includes(l.id)?"✓ ":""}${l.name}</b><p>${state.landmarks.includes(l.id)?l.writeup[0]:"Not yet recorded."}</p></div>`).join("");
 if(tab==="notes")html=LANDMARKS.map(l=>state.notes[l.id]?`<div class="journal-entry"><b>${l.name}</b><p>${state.notes[l.id].replace(/</g,"&lt;")}</p></div>`:"").join("")||'<div class="journal-entry">No notes saved yet.</div>';
 if(tab==="relics")html=RELICS.map(r=>`<div class="journal-entry"><b>${state.relics.includes(r.id)?"✓ ":""}${r.name}</b><p>${state.relics.includes(r.id)?r.text:"Not yet recovered."}</p></div>`).join("");
 if(tab==="timeline")html='<div class="journal-entry"><b>JULY 1, 1863</b><p>Battle opens west and north of town. Union troops ultimately withdraw through Gettysburg to high ground south of town.</p></div><div class="journal-entry"><b>JULY 2</b><p>Confederate attacks strike the Union left at areas including Devil’s Den, the Peach Orchard and Little Round Top, while fighting also occurs on the Union right.</p></div><div class="journal-entry"><b>JULY 3</b><p>After artillery bombardment, the Confederate assault commonly known as Pickett’s Charge attacks the Union center on Cemetery Ridge.</p></div><div class="journal-entry"><b>NOVEMBER 19</b><p>Lincoln delivers the Gettysburg Address at the dedication of the Soldiers’ National Cemetery.</p></div>';
 if(tab==="progress")html=`<div class="journal-entry"><b>PART I — BATTLEFIELD SCHOOL</b><p>${state.landmarks.length}/8 landmark stations recorded.</p></div><div class="journal-entry"><b>PART II — RELIC RECOVERY</b><p>${state.relics.length}/6 recovered • ${state.deposited.length}/6 deposited.</p></div><div class="journal-entry"><b>PART III — EVIDENCE TENT</b><p>${state.evidenceSolved?"Complete":"Incomplete"}</p></div><div class="journal-entry"><b>PART IV — TRIVIA SHOWDOWN</b><p>${state.triviaWon?"PASSED":"Not yet passed"}</p></div>`;
 body.innerHTML=html
}

// Map
function openMap(){document.getElementById("mapStatus").innerHTML=LANDMARKS.map(l=>`<div class="journal-entry"><b>${state.landmarks.includes(l.id)?"✓":"○"} ${l.name}</b></div>`).join("");show("mapModal")}

// Game show
let qDeck=[],qIndex=0,correctCount=0,lives=3,answerLocked=false;
function startTrivia(){
 if(!state.evidenceSolved){toast("COMPLETE THE EVIDENCE BOARD AT THE TENT FIRST");return}
 qDeck=[...QUESTIONS].sort(()=>Math.random()-.5);qIndex=0;correctCount=0;lives=3;answerLocked=false;updateShow();show("quizShow")
}
function updateShow(){
 document.getElementById("lives").textContent="❤️ ".repeat(lives).trim();document.getElementById("showScore").textContent=correctCount+" / 10";
 if(correctCount>=10){state.triviaWon=true;state.xp+=1500;sfx(successSound);save();hide("quizShow");document.getElementById("victoryXP").textContent=state.xp+" TOTAL XP";show("victory");return}
 if(lives<=0){hide("quizShow");show("failure");return}
 if(qIndex>=qDeck.length){qDeck=[...QUESTIONS].sort(()=>Math.random()-.5);qIndex=0}
 const q=qDeck[qIndex++];document.getElementById("showQuestion").textContent=q[0];document.getElementById("showFeedback").textContent="";let a=document.getElementById("showAnswers");a.innerHTML="";answerLocked=false;
 q[1].forEach((txt,i)=>{let b=document.createElement("button");b.className="show-answer";b.textContent=txt;b.onclick=function(){if(answerLocked)return;answerLocked=true;if(i===q[2]){b.classList.add("correct");correctCount++;state.xp+=100;sfx(successSound);document.getElementById("showFeedback").textContent="CORRECT! +100 XP"}else{b.classList.add("wrong");lives--;document.getElementById("showFeedback").textContent="INCORRECT — LIFE LOST"}setTimeout(updateShow,850)};a.appendChild(b)})
}
document.getElementById("restartLevel").onclick=function(){
 const audio=state.audio;localStorage.removeItem("eof_gettysburg_v8");state={xp:0,landmarks:[],notes:{},relics:[],deposited:[],evidenceSolved:false,triviaWon:false,audio,lastSaved:null,tools:{camera:true,flashlight:true,shovel:true,brush:true,glass:true,binoculars:true},tool:"camera",cleaned:[],photos:[],tokens:0,upgrades:{},interior:"world"};save();location.reload()
}

// interaction
function interact(o){
 if(!o||!o.userData)return;
 const t=o.userData.type,id=o.userData.id;
 if(t==="landmark")openLandmark(id);
 else if(t==="relic"){let r=RELICS.find(x=>x.id===id);if(r)beginToolChallenge(r)}
 else if(t==="tent")openTent();
 else if(t==="quiz")startTrivia();
 else if(t==="building"){if(id==="leeHQ")enterInterior("hq");else if(id==="shop")enterInterior("shop")}
 else if(t==="interiorExit")exitInterior();
 else if(t==="merchant")openMerchant();
 else if(t==="interiorClue")inspectInteriorClue(id);
 else if(t==="npc")openNpc(id);
 else if(t==="secret")findSecret(id);
}


const raycaster=new THREE.Raycaster(),mouse2=new THREE.Vector2();
canvas.addEventListener("pointerup",e=>{if(modal)return;let rect=canvas.getBoundingClientRect();mouse2.x=((e.clientX-rect.left)/rect.width)*2-1;mouse2.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(mouse2,camera);let hits=raycaster.intersectObjects(interactables,true);if(!hits.length)return;let obj=hits[0].object;while(obj&&(!obj.userData||!obj.userData.type))obj=obj.parent;if(obj&&obj.userData&&obj.userData.type){let wp=new THREE.Vector3();obj.getWorldPosition(wp);if(Math.hypot(player.position.x-wp.x,player.position.z-wp.z)<=7)safeInteract(obj)}});


// N64 / classic adventure camera
let camYaw=0,camPitch=.42,camDistance=10.5,camHeight=3.1,targetYaw=0,moveVelocity=new THREE.Vector2();
let touchCamLeft=false,touchCamRight=false;
function angleLerp(a,b,t){let d=(b-a+Math.PI)%(Math.PI*2)-Math.PI;return a+d*t}
function recenterCamera(){camYaw=player.rotation.y}


// iOS / touch camera swipe: drag on the RIGHT half of the canvas to orbit.
let camSwipe=null;
const gameCanvas=document.querySelector("canvas");
if(gameCanvas){
 gameCanvas.addEventListener("pointerdown",e=>{
   if(e.pointerType==="touch" && e.clientX>innerWidth*.48 && !modal){
     camSwipe={id:e.pointerId,x:e.clientX,y:e.clientY};
     try{gameCanvas.setPointerCapture(e.pointerId)}catch(_){}
   }
 },{passive:true});
 gameCanvas.addEventListener("pointermove",e=>{
   if(!camSwipe||e.pointerId!==camSwipe.id)return;
   let dx=e.clientX-camSwipe.x,dy=e.clientY-camSwipe.y;
   camYaw-=dx*.008;
   camPitch=THREE.MathUtils.clamp(camPitch+dy*.0035,.18,.72);
   camSwipe.x=e.clientX;camSwipe.y=e.clientY;
 },{passive:true});
 gameCanvas.addEventListener("pointerup",e=>{if(camSwipe&&e.pointerId===camSwipe.id)camSwipe=null},{passive:true});
 gameCanvas.addEventListener("pointercancel",e=>{if(camSwipe&&e.pointerId===camSwipe.id)camSwipe=null},{passive:true});
}

// movement
function resize(){let w=canvas.clientWidth,h=canvas.clientHeight;if(canvas.width!==w||canvas.height!==h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}}
function loop(now){
 let dt=Math.min((now-last)/1000,.04);last=now;resize();
 if(!modal&&!document.getElementById("opening").classList.contains("hidden")){
   // opening visible, don't move
 }else if(!modal){
  let ix=0,iz=0;if(keys.w)iz-=1;if(keys.s)iz+=1;if(keys.a)ix-=1;if(keys.d)ix+=1;
  if(joy.active){ix+=joy.x;iz+=joy.y}
  // Camera-relative input: forward is where the camera faces on the ground plane.
  let inLen=Math.hypot(ix,iz),moving=inLen>.08;
  let desiredX=0,desiredZ=0;
  if(moving){
    ix/=inLen;iz/=inLen;
    let sin=Math.sin(camYaw),cos=Math.cos(camYaw);
    desiredX=ix*cos+iz*sin; desiredZ=-ix*sin+iz*cos;
  }
  let run=!!(keys.shift||touchSprint),targetSpeed=run?12.2:6.3,accel=moving?8.5:11.0;
  moveVelocity.x=THREE.MathUtils.lerp(moveVelocity.x,desiredX*(moving?targetSpeed:0),Math.min(1,accel*dt));
  moveVelocity.y=THREE.MathUtils.lerp(moveVelocity.y,desiredZ*(moving?targetSpeed:0),Math.min(1,accel*dt));
  let vx=moveVelocity.x*dt,vz=moveVelocity.y*dt;
  if(state.interior==="world"){player.position.x=THREE.MathUtils.clamp(player.position.x+vx,-88,88);player.position.z=THREE.MathUtils.clamp(player.position.z+vz,-72,72);player.position.y=terrainH(player.position.x,player.position.z)}
  else {let o=interiors[state.interior].origin;player.position.x=THREE.MathUtils.clamp(player.position.x+vx,o.x-9,o.x+9);player.position.z=THREE.MathUtils.clamp(player.position.z+vz,o.z-8,o.z+8);player.position.y=0}
  if(Math.hypot(moveVelocity.x,moveVelocity.y)>.35){
    targetYaw=Math.atan2(moveVelocity.x,moveVelocity.y);
    player.rotation.y=angleLerp(player.rotation.y,targetYaw,Math.min(1,10*dt));
  }
  // Hierarchical walk/run animation. Limbs rotate around shoulders/hips instead of bobbing the whole model.
  let speed=Math.hypot(moveVelocity.x,moveVelocity.y),phase=now*(run?.015:.010),amp=Math.min(1,speed/6.3)*(run?.85:.58);
  let L=n64PlayerVisual.userData.limbs;
  L.legL.hip.rotation.x=Math.sin(phase)*amp;L.legR.hip.rotation.x=-Math.sin(phase)*amp;
  L.armL.shoulder.rotation.x=-Math.sin(phase)*amp*.72;L.armR.shoulder.rotation.x=Math.sin(phase)*amp*.72;
  L.legL.knee.rotation.x=Math.max(0,-Math.sin(phase))*amp*.48;L.legR.knee.rotation.x=Math.max(0,Math.sin(phase))*amp*.48;
  n64PlayerVisual.position.y=Math.abs(Math.sin(phase*2))*amp*.045;

  near=null;let best=6.2,wp=new THREE.Vector3();interactables.forEach(o=>{if(!o.visible)return;o.getWorldPosition(wp);let d=Math.hypot(player.position.x-wp.x,player.position.z-wp.z),reach=(o.userData.type==="landmark"||o.userData.type==="relic")?6.2:o.userData.type==="npc"?5.5:4.8;if(d<reach&&d<best){best=d;near=o}});
  document.getElementById("prompt").classList.toggle("hidden",!near);document.getElementById("areaTag").textContent=areaName(player.position.x,player.position.z)
 }
 
  if(typeof supplyMerchant!=="undefined"){
    supplyMerchant.position.y=Math.sin(now*.0018)*.018;
    let ML=supplyMerchant.userData.limbs;
    if(ML){
      ML.armL.shoulder.rotation.z=.045+Math.sin(now*.0011)*.025;
      ML.armR.shoulder.rotation.z=-.045-Math.sin(now*.0011)*.025;
    }
  }
  NPCS.forEach((n,i)=>{let obj=interactables.find(o=>o.userData&&o.userData.type==="npc"&&o.userData.id===n.id);if(obj&&obj.userData.n64Visual){let v=obj.userData.n64Visual,L=v.userData.limbs,t=now*.0013+i;v.position.y=Math.sin(t*1.7)*.018;L.armL.shoulder.rotation.z=.05+Math.sin(t)*.035;L.armR.shoulder.rotation.z=-.05-Math.sin(t)*.035}})
  interactables.forEach(o=>{if(o.visible){if(o.userData.type==="landmark"||o.userData.type==="relic"||o.userData.type==="secret")o.rotation.y+=dt*.7;if(o.userData.type==="relic")o.position.y=terrainH(o.position.x,o.position.z)+1.5+Math.sin(now/380+o.position.x)*.18}});
 if(keys.arrowleft||keys.q||touchCamLeft)camYaw+=1.65*dt;
 if(keys.arrowright||keys.e||touchCamRight)camYaw-=1.65*dt;
 if(keys.arrowup)camPitch=THREE.MathUtils.clamp(camPitch-.85*dt,.18,.72);
 if(keys.arrowdown)camPitch=THREE.MathUtils.clamp(camPitch+.85*dt,.18,.72);
 let cp=Math.cos(camPitch),spit=Math.sin(camPitch);
 let cam=new THREE.Vector3(player.position.x+Math.sin(camYaw)*camDistance*cp,player.position.y+camHeight+spit*camDistance*.45,player.position.z+Math.cos(camYaw)*camDistance*cp);
 camera.position.lerp(cam,1-Math.pow(.001,dt));
 camera.lookAt(player.position.x,player.position.y+2.0,player.position.z);drawMiniMap();renderer.render(scene,camera);
 // adventure interaction feedback
 let ah=document.getElementById("actionHint");
 if(ah){ah.classList.toggle("ready",!!near&&!modal);if(near&&near.userData){let ty=near.userData.type;ah.textContent=ty==="building"?(near.userData.id==="shop"?"E • ENTER SHOP":"E • ENTER"):ty==="merchant"?"E • TALK / SHOP":ty==="walkupshop"?"E • SHOP":ty==="npc"?"E • TALK":ty==="interiorExit"?"E • EXIT":ty==="relic"?"E • RECOVER EVIDENCE":"E • INVESTIGATE"}else ah.textContent="E • INTERACT";}
requestAnimationFrame(loop)
}
requestAnimationFrame(loop);
addEventListener("keydown",e=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key))e.preventDefault();keys[e.key.toLowerCase()]=true;if((e.key==="e"||e.key==="E")&&near&&!modal)safeInteract(near);if((e.key==="c"||e.key==="C")&&!modal)recenterCamera();if((e.key==="j"||e.key==="J")&&!modal)openJournal();if((e.key==="m"||e.key==="M")&&!modal)openMap();if((e.key==="f"||e.key==="F")&&!modal)openKit();let slots=["camera","flashlight","shovel","brush","glass","binoculars"];if("123456".includes(e.key))equipTool(slots[+e.key-1])});
addEventListener("keyup",e=>keys[e.key.toLowerCase()]=false);

// touch
const jb=document.getElementById("joyBase"),jk=document.getElementById("joyKnob");
function joySet(x,y){let r=jb.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=x-cx,dy=y-cy,max=r.width*.34,len=Math.hypot(dx,dy)||1;if(len>max){dx=dx/len*max;dy=dy/len*max}joy.x=dx/max;joy.y=dy/max;jk.style.transform=`translate(${dx}px,${dy}px)`}
jb.addEventListener("pointerdown",e=>{joy.active=true;jb.setPointerCapture(e.pointerId);joySet(e.clientX,e.clientY)});jb.addEventListener("pointermove",e=>{if(joy.active)joySet(e.clientX,e.clientY)});jb.addEventListener("pointerup",()=>{joy.active=false;joy.x=joy.y=0;jk.style.transform="translate(0,0)"});
document.getElementById("touchInteract").onclick=()=>{if(near&&!modal)safeInteract(near)};

const camLeftBtn=document.getElementById("camLeft"),camRightBtn=document.getElementById("camRight"),camCenterBtn=document.getElementById("camCenter");
if(camLeftBtn){
 camLeftBtn.onpointerdown=()=>touchCamLeft=true;
 camLeftBtn.onpointerup=camLeftBtn.onpointercancel=()=>touchCamLeft=false;
}
if(camRightBtn){
 camRightBtn.onpointerdown=()=>touchCamRight=true;
 camRightBtn.onpointerup=camRightBtn.onpointercancel=()=>touchCamRight=false;
}
if(camCenterBtn)camCenterBtn.onclick=recenterCamera;
document.getElementById("touchJournal").onclick=()=>{if(!modal)openJournal()};document.getElementById("touchSprint").onpointerdown=()=>touchSprint=true;document.getElementById("touchSprint").onpointerup=()=>touchSprint=false;

// begin/resume
document.getElementById("begin").onclick=async function(){await unlockAudio();document.getElementById("opening").classList.add("hidden");if(state.audio)await playMusic();updateHud()};
if(state.landmarks.length||state.relics.length||state.evidenceSolved)document.getElementById("resumeInfo").textContent=`Saved expedition found: ${state.landmarks.length}/8 landmarks • ${state.relics.length}/6 relics.`;

})();
addEventListener("blur",()=>{Object.keys(keys).forEach(k=>keys[k]=false)});
document.addEventListener("visibilitychange",()=>{if(document.hidden)Object.keys(keys).forEach(k=>keys[k]=false)});

addEventListener("keydown",e=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key))e.preventDefault();if(e.key==="Escape"){let o=[...document.querySelectorAll(".overlay:not(.hidden)")].pop();if(o)hide(o.id)}});addEventListener("blur",()=>Object.keys(keys).forEach(k=>keys[k]=false));
