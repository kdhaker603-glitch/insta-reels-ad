// =========================
// 🔗 SMART AD ROTATION
// =========================

const adLinks = [

  "https://thermometeranalogyincomprehensible.com/a6pknjkf2?key=7c216a87efb553d8394a8cb41f7a4316",

  "https://thermometeranalogyincomprehensible.com/a6pknjkf2?key=7c216a87efb553d8394a8cb41f7a4316",

  "https://thermometeranalogyincomprehensible.com/a6pknjkf2?key=7c216a87efb553d8394a8cb41f7a4316"

];

function getAd(){

  let lastAd =
  parseInt(
    localStorage.getItem("lastAd") || -1
  );

  let newAd;

  do{

    newAd =
    Math.floor(
      Math.random() * adLinks.length
    );

  }while(
    newAd === lastAd &&
    adLinks.length > 1
  );

  localStorage.setItem(
    "lastAd",
    newAd
  );

  return adLinks[newAd];
}

// =========================
// 🎬 VIDEO LIST
// =========================

let videos = [

  "sf/sf01.mp4",
  "sf/sf02.mp4",
  "sf/sf03.mp4",
  "sf/sf04.mp4",
  "sf/sf05.mp4",
  "sf/sf06.mp4",
  "sf/sf07.mp4",
  "sf/sf08.mp4",
  "sf/sf09.mp4",
  "sf/sf10.mp4",
  "sf/sf11.mp4",
  "sf/sf12.mp4",
  "sf/sf13.mp4",
  "sf/sf14.mp4",
  "sf/sf15.mp4",
  "sf/sf16.mp4",
  "sf/sf17.mp4",
  "sf/sf18.mp4",
  "sf/sf19.mp4",
  "sf/sf20.mp4",
  "sf/sf21.mp4",
  "sf/sf22.mp4",
  "sf/sf23.mp4",
  "sf/sf24.mp4",
  "sf/sf25.mp4",
  "sf/sf26.mp4",
  "sf/sf27.mp4",
  "sf/sf28.mp4"

];

// =========================
// ⚙️ VARIABLES
// =========================

let index = 0;

let swipeCount = 0;

let isRedirecting = false;

let progressInterval = null;

let flowTimeout = null;

let cooldown = false;

// =========================
// 🎯 ELEMENTS
// =========================

const topVideo =
document.getElementById("topVideo");

const bottomVideo =
document.getElementById("bottomVideo");

const watchBtn =
document.getElementById("watchBtn");

const loader =
document.getElementById("loader");

const progress =
document.getElementById("progress");

const container =
document.getElementById("container");

const banner =
document.getElementById("alertBanner");

// =========================
// 📊 STATS
// =========================

let clicks =
parseInt(
  localStorage.getItem("clicks") || 0
);

// =========================
// 🔀 SHUFFLE
// =========================

function shuffleVideos(arr){

  for(
    let i = arr.length - 1;
    i > 0;
    i--
  ){

    let j =
    Math.floor(
      Math.random() * (i + 1)
    );

    [arr[i], arr[j]] =
    [arr[j], arr[i]];
  }

  return arr;
}

// =========================
// 🚀 INIT
// =========================

function initVideos(){

  videos =
  shuffleVideos(videos);

  let lastVideo =
  parseInt(
    localStorage.getItem("lastVideo") || -1
  );

  do{

    index =
    Math.floor(
      Math.random() * videos.length
    );

  }while(
    index === lastVideo &&
    videos.length > 1
  );

  localStorage.setItem(
    "lastVideo",
    index
  );
}

// =========================
// ♻️ RESET
// =========================

function resetSystem(){

  isRedirecting = false;

  clearInterval(progressInterval);

  clearTimeout(flowTimeout);

  progress.style.width = "0%";

  watchBtn.style.display = "none";

  loader.style.display = "block";
}

// =========================
// 🎬 LOAD VIDEO
// =========================

function loadVideos(){

  resetSystem();

  const currentVideo =
  videos[index];

  const nextVideo =
  videos[
    (index + 1) % videos.length
  ];

  topVideo.src =
  currentVideo;

  bottomVideo.src =
  nextVideo;

  topVideo.muted = true;

  bottomVideo.muted = true;

  topVideo.load();

  bottomVideo.load();

  topVideo.onloadeddata = ()=>{

    loader.style.display = "none";

    topVideo.play().catch(()=>{});

    bottomVideo.play().catch(()=>{});

    updateBanner();

    startFlow();
  };
}

// =========================
// ⏳ FLOW
// =========================

function startFlow(){

  let duration =
  Math.floor(
    Math.random()*2000
  ) + 3500;

  let width = 0;

  progressInterval =
  setInterval(()=>{

    width +=
    (100 / (duration / 50));

    progress.style.width =
    width + "%";

    if(width >= 100){

      clearInterval(
        progressInterval
      );
    }

  },50);

  flowTimeout =
  setTimeout(()=>{

    topVideo.pause();

    watchBtn.style.display =
    "block";

    if(navigator.vibrate){

      navigator.vibrate(100);
    }

    // =========================
    // 🚀 AUTO REDIRECT
    // =========================

    setTimeout(()=>{

      if(
        !isRedirecting
      ){

        goAd();
      }

    },5000);

  },duration);
}

// =========================
// 🔥 BANNER
// =========================

const messages = [

  "🔥 Trending now",

  "😳 People are shocked",

  "👀 Watch till end",

  "🚀 Viral clip",

  "⚡ Internet reacting",

  "💥 Most watched today"

];

function updateBanner(){

  let viewers =
  Math.floor(
    Math.random()*3000
  ) + 800;

  let text =
  messages[
    Math.floor(
      Math.random() *
      messages.length
    )
  ];

  banner.innerHTML =
  `${text} • 👥 ${viewers} online`;
}

// =========================
// 🚀 REDIRECT
// =========================

function goAd(){

  if(
    isRedirecting ||
    cooldown
  ) return;

  isRedirecting = true;

  cooldown = true;

  loader.style.display =
  "block";

  watchBtn.innerHTML =
  "Redirecting...";

  document.body.style.opacity =
  "0.9";

  setTimeout(()=>{

    clicks++;

    localStorage.setItem(
      "clicks",
      clicks
    );

    window.location.href =
    getAd();

  },800);

  setTimeout(()=>{

    cooldown = false;

  },4000);
}

// =========================
// 🎯 BUTTON CLICK
// =========================

watchBtn.addEventListener(
"click",
(e)=>{

  e.stopPropagation();

  goAd();

});

// =========================
// 🔊 SOUND ENABLE
// =========================

container.addEventListener(
"click",
()=>{

  topVideo.muted = false;

  topVideo.play().catch(()=>{});

},
{ once:true }
);

// =========================
// 👆 SWIPE SYSTEM
// =========================

let startY = 0;

container.addEventListener(
"touchstart",
(e)=>{

  startY =
  e.touches[0].clientY;

});

container.addEventListener(
"touchend",
(e)=>{

  let endY =
  e.changedTouches[0].clientY;

  // Swipe Up

  if(startY - endY > 60){

    swipeCount++;

    // Every 3 swipes redirect

    if(
      swipeCount % 3 === 0
    ){

      goAd();

      return;
    }

    index =
    (index + 1) %
    videos.length;

    loadVideos();
  }
});

// =========================
// 🔥 FLOATING EMOJIS
// =========================

const emojiPool =
["🔥","😳","👀","💥","❤️","🚀"];

function createFloating(){

  if(
    document.querySelectorAll(
      ".floating"
    ).length > 15
  ) return;

  const el =
  document.createElement("div");

  el.className =
  "floating";

  el.innerText =
  emojiPool[
    Math.floor(
      Math.random() *
      emojiPool.length
    )
  ];

  el.style.left =
  Math.random()*100 + "vw";

  el.style.animationDuration =
  (Math.random()*3+4)+"s";

  document.body.appendChild(el);

  setTimeout(()=>{

    el.remove();

  },7000);
}

setInterval(
  createFloating,
  1200
);

// =========================
// 📱 RETURN FIX
// =========================

document.addEventListener(
"visibilitychange",
()=>{

  if(
    document.visibilityState ===
    "visible"
  ){

    resetSystem();

    loadVideos();
  }
});

window.addEventListener(
"pageshow",
(e)=>{

  if(e.persisted){

    location.reload();
  }
});

// =========================
// 🚀 START
// =========================

initVideos();

loadVideos();
