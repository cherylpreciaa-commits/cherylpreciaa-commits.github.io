function geserdeh() {
  var menyunya = document.getElementById('slideInMenyu');
  var soklucu = document.getElementById('geser');

  if (menyunya.style.left == '-300px') {
    soklucu.style.left = '300px';
    menyunya.style.left = '0px';
  } else {
    soklucu.style.left = '0';
    menyunya.style.left = '-300px';   
  }
}

const menyunya_btn = document.getElementById('klikuntukmenu');
menyunya_btn.addEventListener('click', geserdeh);

// default belom click
document.getElementById('pageRendered').innerHTML = pageIndex;

// THESE ARE PAGE MENUS //

// kl click home
// const btnMnHome = document.getElementById('mnHome');
// btnMnHome.addEventListener('click', ()=>{
//  window.scrollTo(0, 0);
//  document.getElementById('pageRendered').innerHTML = pageIndex;

// });

// //kl click about
// const btnMnAbout = document.getElementById('mnAbout');
// btnMnAbout.addEventListener('click', ()=>{
//  window.scrollTo(0, 0);
//  document.getElementById('pageRendered').innerHTML = pageAbout;
// });

// //kl click food
// const btnMnFood = document.getElementById('mnFood');
// btnMnFood.addEventListener('click', ()=>{
//  window.scrollTo(0, 0);
//  document.getElementById('pageRendered').innerHTML = pageFood;
// });

// const btnMnLocations = document.getElementById('mnLocations');
// btnMnLocations.addEventListener('click', ()=>{
//  window.scrollTo(0, 0);
//  document.getElementById('pageRendered').innerHTML = pageLocations;
// });



// I ganti semua jadi 1 biar ga kepanjangan
// so the idea is click itu jadi 1 aja semua, we use if conditions utk cari misal id="mnHome" ngapain etc
// e.target.closest => shorthand utk target element that has that closest attributes misal class=eachMenu == .eachMenu and so on
//
document.addEventListener('click', (e) => {
  const menu = e.target.closest('.eachMenu');
  if (menu) {
    window.scrollTo(0, 0);
    if (menu.id === 'mnHome') document.getElementById('pageRendered').innerHTML = pageIndex;
    if (menu.id === 'mnAbout') document.getElementById('pageRendered').innerHTML = pageAbout;
    if (menu.id === 'mnFood') {
      document.getElementById('pageRendered').innerHTML = pageFood;
      updateDrinksCarousel();
    }
    if (menu.id === 'mnLocations') document.getElementById('pageRendered').innerHTML = pageLocations;
    return;
  }
  const btn = e.target.closest('.button');
  if (btn) {
    window.scrollTo(0, 0);
    if (btn.id === 'btnGotoAbout') document.getElementById('pageRendered').innerHTML = pageAbout;
    if (btn.id === 'btnGotoMenu') {
      document.getElementById('pageRendered').innerHTML = pageFood;
      updateDrinksCarousel();
    }
    if (btn.id === 'btnGotoLocation') document.getElementById('pageRendered').innerHTML = pageLocations;
  }
});

// buat buka porsi cards
function showPorsi(v) {
  window.scrollTo(0, 0);
  document.getElementById('pageRendered').innerHTML = (v === 'lite') ? pagePorsiLite : pagePorsiReguler;

  var list = (v === 'lite') ? porsiLite : porsiReguler;
  var porsiCards = '';
  for (var i = 0; i < list.length; i++) {
    porsiCards += '<div class="pgPorsiCard">'
      + '<div class="pgPorsiCardImageBox">'
      + '<div class="pgPorsiCardBadge">' + list[i][0] + '</div>'
      + '<div class="pgPorsiCardPicture"><img src="' + list[i][1] + '"></div>'
      + '</div>'
      + '<div class="pgPorsiCardTitle">' + list[i][2] + '</div>'
      + '</div>';
  }
  document.getElementById('porsiGrid').innerHTML = porsiCards;
}

//tombol back ke menu
function showFood() {
  window.scrollTo(0, 0);
  document.getElementById('pageRendered').innerHTML = pageFood;
  updateDrinksCarousel();
}

// DRINKS CAROUSEL

var drinksList = [
  '<img src="assets/images/sweettea.jpg">',
  '<img src="assets/images/tebulemon.jpg">',
  '<img src="assets/images/tebu.jpg">',
  '<img src="assets/images/icedtea.jpg">',
  '<img src="assets/images/lemontea.jpg">'
];

// buat setup awal position
var drinkPosition = 1;

// lock biar ga bisa double click pas animasi lagi jalan
var isDrinkMoving = false;

// jarak geser per 1 kotak (lebar kotak + gap)
function getDrinkStepSize() {
  if (window.innerWidth <= 520) {
    return 68; // small mobile: 60px + 8px gap
  } else if (window.innerWidth <= 768) {
    return 92; // mobile: 80px + 12px gap
  } else {
    return 178; // desktop: 150px + 28px gap
  }
}

function updateDrinksCarousel() {

  var track = document.getElementById('drinksTrack');
  var farLeftBox = document.getElementById('drinkFarLeft');
  var leftBox = document.getElementById('drinkLeft');
  var mainBox = document.getElementById('drinkMain');
  var rightBox = document.getElementById('drinkRight');
  var farRightBox = document.getElementById('drinkFarRight');

  // If food page not open do nothing
  if (track == null || leftBox == null || mainBox == null || rightBox == null) {
    return;
  }

  // Find index for left box
  var leftIndex = drinkPosition - 1;
  // If leftIndex goes below 0 loop back in drinksList
  if (leftIndex < 0) {
    leftIndex = drinksList.length - 1;
  }

  // Find index for far left box (hidden di kiri buat animasi masuk)
  var farLeftIndex = leftIndex - 1;
  if (farLeftIndex < 0) {
    farLeftIndex = drinksList.length - 1;
  }

  var mainIndex = drinkPosition;

  // Find the index for the RIGHT box
  var rightIndex = drinkPosition + 1;
  // If rightIndex lewatin last itemloop back in drinksList index 0
  if (rightIndex >= drinksList.length) {
    rightIndex = 0;
  }

  // Find index for far right box (hidden di kanan buat animasi masuk)
  var farRightIndex = rightIndex + 1;
  if (farRightIndex >= drinksList.length) {
    farRightIndex = 0;
  }

  farLeftBox.innerHTML = drinksList[farLeftIndex];
  leftBox.innerHTML = drinksList[leftIndex];
  mainBox.innerHTML = drinksList[mainIndex];
  rightBox.innerHTML = drinksList[rightIndex];
  farRightBox.innerHTML = drinksList[farRightIndex];

  // reset ukuran kotak ke normal (tengah gede, kiri kanan kecil)
  leftBox.className = 'pgPlaceholder pgFoodDrinksImage';
  mainBox.className = 'pgPlaceholder pgFoodDrinksImageMain';
  rightBox.className = 'pgPlaceholder pgFoodDrinksImage';

  // reset posisi track ke tengah (umpetin farLeft di kiri)
  var step = getDrinkStepSize();
  track.style.left = '-' + step + 'px';
}

function drinksGoLeft() {
  if (isDrinkMoving == true) {
    return;
  }

  var track = document.getElementById('drinksTrack');
  var leftBox = document.getElementById('drinkLeft');
  var mainBox = document.getElementById('drinkMain');
  if (track == null) {
    return;
  }

  isDrinkMoving = true;

  // nyalain animasi, geser track ke kanan (left jadi 0px)
  track.className = 'pgFoodDrinksTrack pgFoodDrinksAnimate';
  track.style.left = '0px';

  // kotak kiri goes bigger jadi main, kotak tengah going smaller
  leftBox.className = 'pgPlaceholder pgFoodDrinksImageMain';
  mainBox.className = 'pgPlaceholder pgFoodDrinksImage';

  setTimeout(function() {
    track.className = 'pgFoodDrinksTrack';

    // move position 1 step back
    drinkPosition = drinkPosition - 1;

    // If position below 0 loop to the last item
    if (drinkPosition < 0) {
      drinkPosition = drinksList.length - 1;
    }

    updateDrinksCarousel();
    isDrinkMoving = false;
  }, 400);
}

// sama kaya left but right
function drinksGoRight() {
  if (isDrinkMoving == true) {
    return;
  }

  var track = document.getElementById('drinksTrack');
  var mainBox = document.getElementById('drinkMain');
  var rightBox = document.getElementById('drinkRight');
  if (track == null) {
    return;
  }

  isDrinkMoving = true;
  var step = getDrinkStepSize();

  track.className = 'pgFoodDrinksTrack pgFoodDrinksAnimate';
  track.style.left = '-' + (step * 2) + 'px';

  mainBox.className = 'pgPlaceholder pgFoodDrinksImage';
  rightBox.className = 'pgPlaceholder pgFoodDrinksImageMain';

  setTimeout(function() {
    track.className = 'pgFoodDrinksTrack';

    // move position 1 step forward
    drinkPosition = drinkPosition + 1;

    if (drinkPosition >= drinksList.length) {
      drinkPosition = 0;
    }

    updateDrinksCarousel();
    isDrinkMoving = false;
  }, 400);
}

// ini click event buat button nya
document.addEventListener('click', function(e) {
  if (e.target.id == 'btnDrinksLeft') {
    drinksGoLeft();
  }
  if (e.target.id == 'btnDrinksRight') {
    drinksGoRight();
  }
});

// biar posisi track ga geser kalau layar diresize
window.addEventListener('resize', function() {
  if (isDrinkMoving == false) {
    updateDrinksCarousel();
  }
});

// buat buka porsi cards
function showPorsi(v) {
  window.scrollTo(0, 0);
  document.getElementById('pageRendered').innerHTML = (v === 'lite') ? pagePorsiLite : pagePorsiReguler;

  var list = (v === 'lite') ? porsiLite : porsiReguler;
  var porsiCards = '';
  for (var i = 0; i < list.length; i++) {
    porsiCards += '<div class="pgPorsiCard">'
      + '<div class="pgPorsiCardImageBox">'
      + '<div class="pgPorsiCardBadge">' + list[i][0] + '</div>'
      + '<div class="pgPorsiCardPicture"><img src="' + list[i][1] + '"></div>'
      + '</div>'
      + '<div class="pgPorsiCardTitle">' + list[i][2] + '</div>'
      + '</div>';
  }
  document.getElementById('porsiGrid').innerHTML = porsiCards;
}

//more on shop scroll
function smoothScrollTo(targetEl, duration = 1200) {
  if (!targetEl) return;

  const startY = window.scrollY;
  const headerOffset = 80;
  const targetY =
    targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;
  const distance = targetY - startY;

  function step(currentTime) {
    if (!startTime) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeInOutCubic(progress);

    window.scrollTo(0, startY + distance * easedProgress);

    if (elapsed < duration) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href="#footer-shop"]');
  if (!link) return;

  e.preventDefault();
  const footerShop = document.getElementById("footer-shop");
  smoothScrollTo(footerShop, 1300);
});

document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href="#footer-shop"]');
  if (!link) return;

  e.preventDefault();
  document.getElementById("footer-shop")?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});


//footer function
const secBowlPages = {
  home: typeof pageIndex !== "undefined" ? pageIndex : "",
  about: typeof pageAbout !== "undefined" ? pageAbout : "",
  menu: typeof pageFood !== "undefined" ? pageFood : "",
  locations: typeof pageLocations !== "undefined" ? pageLocations : ""
};

function openFooter(pageKey) {
  const targetcontainer =
    document.querySelector("#pageRendered") ||
    document.querySelector("main.content-wrapper") ||
    document.querySelector("main");

  if (!targetcontainer || !secBowlPages[pageKey]) return;

  targetcontainer.innerHTML = secBowlPages[pageKey];
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (e) => {
  const link = e.target.closest("footer.footer a.TextC");
  if (!link) return;

  const textLink = link.textContent.trim().toLowerCase();
  const nav = {
    "home": "home",
    "about us": "about",
    "menu": "menu",
    "locations": "locations"
  };

  const target = link.dataset.page || nav[textLink];
  if (!target) return;

  e.preventDefault();
  e.stopPropagation();
  openFooter(target);
});