//Location Cards
// var Jakarta Barat = ['Citra 7','Greenville','Kemanggisan','Meruya','Tanah Serea']
// var Jakarta Selatan = ['Cikajang','Kemang','Karet Pedurenan','Pasar Minggu','Saharjo','Lenteng Agung','Kebayoran Lama']
// var Jakarta Utara = ['Kelapa Gading','Sunter','Muara Karang (Tersedia Dine-In)','Kapuk Muara']
// var Jakarta Pusat = ['Senen','Kebon Kacang']
// var Jakarta Timur = ['Rawamangun','Klender','Cipayung','Otista']
// var Bogor = ['Bangbarung','Taman Yasmin','Cibinong']
// var Tangerang = ['Bintaro','BSD The Icon','Gading Serpong','Karawaci','Graha Raya','Pamulang','Pasar Lama','Citra Raya Cikupa','Ciater Raya']
// var Bekasi = ['Grand Galaxy','Grand Wisata','Harapan Indah','Jatiwaringin','Summarecon Bekasi','Jababeka Cikarang','Cibubur']
// var Depok= ['Cinere','Margonda','Sawangan']
// var Malang = ['Soehat']
// var Surabaya = ['GWalk (Tersedia Dine-In)','Manyar (Tersedia Dine-In)','Rungkut','Kupang Jaya','Waru','Wiyung','Kenjeran','Sawahan']
// var Bandung = ['BKR','Surapati','Cimahi','Taman Kopo Indah','Manjahlega','Ujung Berung']

var JakBar = ['Citra 7','Greenville','Kemanggisan','Meruya','Tanah Serea'];
function renderJakBar() {
  var JakBarTotal = "";
  for (var i = 0; i < JakBar.length; i++) {
    JakBarTotal = JakBarTotal + `<h3 class="inter-regular">${JakBar[i]}</h3>`;
  }
  return JakBarTotal;
}

var JakSel = ['Cikajang','Kemang','Karet Pedurenan','Pasar Minggu','Saharjo','Lenteng Agung','Kebayoran Lama'];
function renderJakSel() {
  var JakSelTotal = "";
  for (var i = 0; i < JakSel.length; i++) {
    JakSelTotal = JakSelTotal + `<h3 class="inter-regular">${JakSel[i]}</h3>`;
  }
  return JakSelTotal;
}

var JakUt = ['Kelapa Gading','Sunter','Muara Karang (Tersedia Dine-In)','Kapuk Muara'];
function renderJakUt() {
  var JakUtTotal = "";
  for (var i = 0; i < JakUt.length; i++) {
    JakUtTotal = JakUtTotal + `<h3 class="inter-regular">${JakUt[i]}</h3>`;
  }
  return JakUtTotal;
}

var JakPus = ['Senen','Kebon Kacang'];
function renderJakPus() {
  var JakPusTotal = "";
  for (var i = 0; i < JakPus.length; i++) {
    JakPusTotal = JakPusTotal + `<h3 class="inter-regular">${JakPus[i]}</h3>`;
  }
  return JakPusTotal;
}

var JakTim = ['Rawamangun','Klender','Cipayung','Otista'];
function renderJakTim() {
  var JakTimTotal = "";
  for (var i = 0; i < JakTim.length; i++) {
    JakTimTotal = JakTimTotal + `<h3 class="inter-regular">${JakTim[i]}</h3>`;
  }
  return JakTimTotal;
}

var Bogor = ['Bangbarung','Taman Yasmin','Cibinong'];
function renderBogor() {
  var BogorTotal = "";
  for (var i = 0; i < Bogor.length; i++) {
    BogorTotal = BogorTotal + `<h3 class="inter-regular">${Bogor[i]}</h3>`;
  }
  return BogorTotal;
}

var Tangerang = ['Bintaro','BSD The Icon','Gading Serpong','Karawaci','Graha Raya','Pamulang','Pasar Lama','Citra Raya Cikupa','Ciater Raya'];
function renderTangerang() {
  var TangerangTotal = "";
  for (var i = 0; i < Tangerang.length; i++) {
    TangerangTotal = TangerangTotal + `<h3 class="inter-regular">${Tangerang[i]}</h3>`;
  }
  return TangerangTotal;
}

var Bekasi = ['Grand Galaxy','Grand Wisata','Harapan Indah','Jatiwaringin','Summarecon Bekasi','Jababeka Cikarang','Cibubur'];
function renderBekasi() {
  var BekasiTotal = "";
  for (var i = 0; i < Bekasi.length; i++) {
    BekasiTotal = BekasiTotal + `<h3 class="inter-regular">${Bekasi[i]}</h3>`;
  }
  return BekasiTotal;
}

var Depok = ['Cinere','Margonda','Sawangan'];
function renderDepok() {
  var DepokTotal = "";
  for (var i = 0; i < Depok.length; i++) {
    DepokTotal = DepokTotal + `<h3 class="inter-regular">${Depok[i]}</h3>`;
  }
  return DepokTotal;
}

var Malang = ['Soehat'];
function renderMalang() {
  var MalangTotal = "";
  for (var i = 0; i < Malang.length; i++) {
    MalangTotal = MalangTotal + `<h3 class="inter-regular">${Malang[i]}</h3>`;
  }
  return MalangTotal;
}

var Surabaya = ['GWalk (Tersedia Dine-In)','Manyar (Tersedia Dine-In)','Rungkut','Kupang Jaya','Waru','Wiyung','Kenjeran','Sawahan'];
function renderSurabaya() {
  var SurabayaTotal = "";
  for (var i = 0; i < Surabaya.length; i++) {
    SurabayaTotal = SurabayaTotal + `<h3 class="inter-regular">${Surabaya[i]}</h3>`;
  }
  return SurabayaTotal;
}

var Bandung = ['BKR','Surapati','Cimahi','Taman Kopo Indah','Manjahlega','Ujung Berung'];
function renderBandung() {
  var BandungTotal = "";
  for (var i = 0; i < Bandung.length; i++) {
    BandungTotal = BandungTotal + `<h3 class="inter-regular">${Bandung[i]}</h3>`;
  }
  return BandungTotal;
}

var pageIndex = `
    <section class="content" id="page-home">
      <main class="container">
        <div class="foldcontainer">
          <div class="fold SLIDEone" style="background-image: url('assets/images/aboutone.jpg'); background-size: cover; background-position: center;"></div>
          <div class="fold SLIDEtwo" style="background-image: url('assets/images/abouttwo.jpg'); background-size: cover; background-position: center;"></div>
          <div class="fold SLIDEthree" style="background-image: url('assets/images/aboutthree.jpg'); background-size: cover; background-position: center;"></div>
        </div>
      <h1 class="title inter-extrabold">About Us</h1>
      <a class="button" id="btnGotoAbout">Learn More</a>
      </main>
    </section>

    <section class="content">
      <main class="container">
        <div class="foldcontainer">
          <div class="fold SLIDEone" style="background-image: url('assets/images/menuone.jpg'); background-size: cover; background-position: center;"></div>
          <div class="fold SLIDEtwo" style="background-image: url('assets/images/menutwo.jpg'); background-size: cover; background-position: center;"></div>
          <div class="fold SLIDEthree" style="background-image: url('assets/images/menuthree.jpg'); background-size: cover; background-position: center;"></div>
        </div>
        <h1 class="title inter-extrabold">Menu</h1>
        <a class="button" id="btnGotoMenu">Learn More</a>
      </main>
    </section>

    <section class="content">
      <main class="container">
        <div class="foldcontainer">
          <div class="fold SLIDEone" style="background-image: url('assets/images/locationone.jpg'); background-size: cover; background-position: center;"></div>
          <div class="fold SLIDEtwo" style="background-image: url('assets/images/locationtwo.jpg'); background-size: cover; background-position: center;"></div>
          <div class="fold SLIDEthree" style="background-image: url('assets/images/locationthree.jpg'); background-size: cover; background-position: center;"></div>
        </div>
      <h1 class="title inter-extrabold">Locations</h1>
      <a class="button" id="btnGotoLocation">Learn More</a>
      </main>
    </section>
`;


var pageAbout = `
    <section class="content pgAboutHero" id="page-about">
      <main class="container">
        <div class="foldcontainer">
          <div class="fold" style="left:0; background-image: linear-gradient(rgba(0,0,0,0.28), rgba(0,0,0,0.28)), url('assets/images/aboutthree.jpg'); background-size: cover; background-position: center;"></div>
        </div>
        <h1 class="title inter-extrabold">About Us</h1>
      </main>
    </section>

    <section class="content pgSection" >
      <div class="pgAboutQuoteHeading">&ldquo;We are the <strong>Salted Egg-spert</strong>&rdquo;</div>
      <div class="pgAboutQuoteBox">
        <h3>The Salted Egg-spert:<br>Spirited Experts, Creating Bowls Oozing with Love.</h3>
        <p>From a bold comfort-food staple in 2016 to Indonesia's leading salted egg specialist, Sec Bowl is here to prove that great flavor isn't a passing trend&mdash;it's a timeless classic.</p>
      </div>
    </section>

    <section class="content pgSection">
      <div class="pgAboutSlideRow">
        <main class="container">
        <div class="pgAboutSlideImage">
          <div class="fold SLIDEone" style="background-image: url('assets/images/secOne.jpg'); background-size: cover; background-position: center;"></div>
          <div class="fold SLIDEtwo" style="background-image: url('assets/images/secTwo.jpg'); background-size: cover; background-position: center;"></div>
          <div class="fold SLIDEthree" style="background-image: url('assets/images/secThree.jpg'); background-size: cover; background-position: center;"></div>
        </div>
        </main>
        <div class="pgAboutSlideText">&ldquo;When we started, salted egg was a trend. People thought the trend would die, but they were wrong. Salted egg is here to stay and thrive for generations and generations to come&mdash;and Sec Bowl is leading the charge.&rdquo;</div>
      </div>
    </section>

    <section class="content pgSection">
      <div class="pgAboutSecRow">
        <div class="pgAboutSecItem"><b>S</b>pecialist</div>
        <div class="pgAboutSecItem"><b>E</b>fficient</div>
        <div class="pgAboutSecItem"><b>C</b>omforting</div>
      </div>
    </section>

    <section class="content pgSection">
      <div class="pgAboutStarHeading">
        <h2>Star of The Show</h2>
      </div>

      <div class="pgAboutStarGrid">
        <div class="pgAboutStarColumn">
          <div class="pgPlaceholder" style="background-image: url('assets/images/rockyolk.jpg'); background-size: cover; background-position: center;"></div>
          <div class="pgPlaceholder" style="background-image: url('assets/images/group.jpg'); background-size: cover; background-position: center;"></div>
        </div>
        <div class="pgAboutStarText">
          Even salted eggs are shaped by time. The longer they cure in salt, the richer the flavor&mdash;and the longer they endure. Here's to learning from the very salted egg we love.
        </div>
        <div class="pgAboutStarColumn">
          <div class="pgPlaceholder" style="background-image: url('assets/images/egg.jpg'); background-size: cover; background-position: center;"></div>
          <div class="pgPlaceholder" style="background-image: url('assets/images/yolk.jpg'); background-size: cover; background-position: center;"></div>
        </div>
      </div>
    </section>

    <section class="content pgSection pgSectionFull pgAboutFounder">
      <div class="pgContainer pgAboutFounderContainer">
        <div class="pgAboutFounderLeft">
          <div class="pgPlaceholder" style="background-image: url('assets/images/founder.jpg'); background-size: cover; background-position: center;"></div>
          <div class="pgAboutFounderTag">
            RIUS VERNANDES<br><br>+<br><br>THE ULTIMATE<br>CHILI HACK
          </div>
          <div class="pgPlaceholder" style="background-image: url('assets/images/bowl.jpg'); background-size: cover; background-position: center;"></div>
        </div>
        <div class="pgAboutFounderRight">
          <div>
            <h2>MEET OUR FOUNDER</h2>
            <p>His personal secret to unlocking the ultimate flavor of our original Salted Egg Chicken? Topping it off with an extra, generous heap of fresh <em>cabe rawit</em>.</p>
          </div>
          <p>Today, that signature founder's hack isn't just a behind-the-scenes secret&mdash;it's on the menu for anyone who craves an extra fiery kick with their creamy, savory salted egg.</p>
        </div>
      </div>
    </section>
`;


var pageFood = `
    <section class="content pgSection pgSectionFull pgFoodHero" id="page-menu">
      <div class="pgContainer pgFoodHeroContainer">
        <h1>Discover<br>Your<br>Comfort</h1>
        <div class="pgPlaceholder pgFoodHeroImage" style="background-image: url('assets/images/Menudiscover.jpg'); background-size: cover; background-position: center;"></div>
      </div>
    </section>

    <section class="content pgSection">
      <div class="pgFoodPorsiRow">
        <div class="pgFoodPorsiCard" onclick="showPorsi('reguler')">
          <div class="pgFoodPorsiImage" style="background-image:url('assets/images/reguler.jpg');"></div>
          <div class="pgPillButton">PORSI REGULER</div>
        </div>
        <div class="pgFoodPorsiCard" onclick="showPorsi('lite')">
          <div class="pgPlaceholder pgFoodPorsiImage" style="background-color:#fff; background-image:url('assets/images/lite.jpg');"></div>
          <div class="pgPillButton">PORSI LITE</div>
        </div>
      </div>
    </section>

    <section class="content pgSection pgFoodAlaCarte">
      <div class="pgPlaceholder pgFoodAlaCarteImage"><img src="assets/images/alacarte.jpg" ></div>
      <div class="pgFoodAlaCarteBody">
        <h2>Ala Carte<br>(Chicken Only)</h2>
        <div class="pgFoodAlaCarteLink">More on <a target="_self" href="#footer-shop">Shop</a></div>
      </div>
    </section>

    <section class="content pgSection pgSectionFull pgFoodChipsBanner">
      <div class="pgFoodChipsSubtitle">SALTED EGG</div>
      <div class="pgFoodChipsTitle">CHIPS</div>
      <div class="pgFoodChipsImage"><img src="assets/images/Chips.jpg"></div>
      <div class="pgFoodChipsCaption">Straight from the wok!</div>
    </section>

    <section class="content pgSection pgFoodDrinksSection">
      <div class="pgFoodDrinksTitle">Drinks</div>
      <div class="pgFoodDrinksRow">
        <div class="pgFoodDrinksButton" id="btnDrinksLeft"></div>
        <div class="pgFoodDrinksViewport">
          <div class="pgFoodDrinksTrack" id="drinksTrack">
            <div class="pgPlaceholder pgFoodDrinksImage" id="drinkFarLeft"><img src="assets/images/sweettea.jpg"></div>
            <div class="pgPlaceholder pgFoodDrinksImage" id="drinkLeft"><img src="assets/images/tebulemon.jpg"></div>
            <div class="pgPlaceholder pgFoodDrinksImageMain" id="drinkMain"><img src="assets/images/tebu.jpg"></div>
            <div class="pgPlaceholder pgFoodDrinksImage" id="drinkRight"><img src="assets/images/icedtea.jpg"></div>
            <div class="pgPlaceholder pgFoodDrinksImage" id="drinkFarRight"><img src="assets/images/lemontea.jpg"></div>
          </div>
        </div>
        <div class="pgFoodDrinksButton" id="btnDrinksRight"></div>
      </div>
    </section>
`;

// porsi pages (cards diisi di showPorsi pake array porsiLite & porsiReguler di bawah)
var pagePorsiLite = `
    <section class="content pgSection" style="margin-top:24px;">
      <div class="pgPorsiHeader"><h1>Porsi LITE</h1></div>
      <div class="pgPorsiHeroImage" style="background-image: url('assets/images/liteporsi.jpg'); background-size: cover; background-position: center;"></div>
    </section>

    <section class="content pgSection pgPorsiGrid" id="porsiGrid"></section>

    <section class="content pgSection" style="text-align:center;">
      <a class="pgPillButton" onclick="showFood()">Back to Menu</a>
    </section>
`;

var pagePorsiReguler = `
    <section class="content pgSection" style="margin-top:24px;">
      <div class="pgPorsiHeader"><h1>Porsi Reguler</h1></div>
      <div class="pgPorsiHeroImage" style="background-image: url('assets/images/regulerporsi.jpg'); background-size: cover; background-position: center;"></div>
    </section>

    <section class="content pgSection pgPorsiGrid" id="porsiGrid"></section>

    <section class="content pgSection" style="text-align:center;">
      <a class="pgPillButton" onclick="showFood()">Back to Menu</a>
    </section>
`;

// porsi cards data: [pgPorsiCardBadge, pgPorsiCardPicture, pgPorsiCardTitle]
var porsiLite = [
  ['Non Pedas', 'assets/images/litesaltedeggpolos.jpg', 'LITE Salted Egg<br>Chicken Polos'],
  ['Pedas', 'assets/images/litesaltedoriginal.jpg', 'LITE Salted Egg<br>Chicken Original'],
  ['Pedas', 'assets/images/litespicysaltedeggchicken.jpg', 'LITE Spicy Salted Egg<br>Chicken'],
  ['Pedas', 'assets/images/litesaltedeggchickenpedasjeruk.jpg', 'LITE Salted Egg<br>Chicken Pedas Jeruk'],
  ['Pedas', 'assets/images/litesecfoundersignature.jpg', 'LITE SEC Founder&rsquo;s<br>Signature'],
  ['Pedas', 'assets/images/litekungpaochicken.jpg', 'LITE Kung Pao<br>Chicken'],
  ['Non Pedas', 'assets/images/litemongolianchicken.jpg', 'LITE Mongolian<br>Chicken'],
  ['Pedas', 'assets/images/liteblackpepperchicken.jpg', 'LITE Black Pepper<br>Chicken'],
  ['Non Pedas', 'assets/images/litegeneraltsochicken.jpg', 'LITE General Tso<br>Chicken'],
  ['Pedas', 'assets/images/litesambaladochicken.jpg', 'LITE Sambalado<br>Chicken']
];

var porsiReguler = [
  ['Non Pedas', 'assets/images/saltedpolosreg.jpg', 'Salted Egg<br>Chicken Polos'],
  ['Pedas', 'assets/images/saltedoriginalreg.jpg', 'Salted Egg<br>Chicken Original'],
  ['Pedas', 'assets/images/spicychickenreg.jpg', 'Spicy Salted Egg<br>Chicken'],
  ['Pedas', 'assets/images/pedasjerukreg.jpg', 'Salted Egg<br>Chicken Pedas Jeruk'],
  ['Pedas', 'assets/images/foundersignaturereg.jpg', 'SEC Founder&rsquo;s<br>Signature'],
  ['Pedas', 'assets/images/kungpaoreg.jpg', 'Kung Pao<br>Chicken'],
  ['Non Pedas', 'assets/images/mongolianreg.jpg', 'Mongolian<br>Chicken'],
  ['Non Pedas', 'assets/images/blackpepperreg.jpg', 'General Tso<br>Chicken'],
  ['Pedas', 'assets/images/generaltsoreg.jpg', 'Black Pepper<br>Chicken'],
  ['Pedas', 'assets/images/sambaladoreg.jpg', 'Sambalado<br>Chicken']
];

// LOCATION PAGE (no design yet skrg pake foto yang udah ada)
var pageLocations = `
    <section class="content" id="page-locations">
    <main class="container">
        <div class="foldcontainer">
          <div class="fold" style="Left:0; background-image: linear-gradient(rgba(0,0,0,0.28), rgba(0,0,0,0.28)), url('assets/images/locationone.jpg'); background-size: cover; background-position: center;"></div>
        </div>
        <h1 class="title inter-extrabold">Our Stores</h1>
      </main>
    </section>

    <section class="content pgSection">
      <div class="pgLocationRow">
        <div class="OnlineBadge inter-extrabold">ONLINE DELIVERIES ONLY</div>
      </div>
    </section>

    <section class="LocationList">
      <div class="eachLocation locationLeftonecolumn">
        <div class="Areas" id="JakartaBarat"><h2 class="inter-extrabold">Jakarta Barat</h2>${renderJakBar()}</div>
        <div class="Areas" id="JakartaUtara"><h2 class="inter-extrabold">Jakarta Utara</h2>${renderJakUt()}</div>
        <div class="Areas" id="JakartaTimur"><h2 class="inter-extrabold">Jakarta Timur</h2>${renderJakTim()}</div>
      </div>
      <div class="eachLocation locationLefttwocolumn">
        <div class="Areas" id="JakartaSelatan"><h2 class="inter-extrabold">Jakarta Selatan</h2>${renderJakSel()}</div>
        <div class="Areas" id="JakartaPusat"><h2 class="inter-extrabold">Jakarta Pusat</h2>${renderJakPus()}</div>
        <div class="Areas" id="Surabaya"><h2 class="inter-extrabold">Surabaya</h2>${renderSurabaya()}</div>
      </div>

      <div class="eachLocation locationRightonecolumn">
        <div class="Areas" id="Tangerang"><h2 class="inter-extrabold">Tangerang</h2>${renderTangerang()}</div>
        <div class="Areas" id="Depok"><h2 class="inter-extrabold">Depok</h2>${renderDepok()}</div>
        <div class="Areas" id="Bogor"><h2 class="inter-extrabold">Bogor</h2>${renderBogor()}</div>
      </div>
      <div class="eachLocation locationRighttwocolumn">
        <div class="Areas" id="Bekasi"><h2 class="inter-extrabold">Bekasi</h2>${renderBekasi()}</div>
        <div class="Areas" id="Malang"><h2 class="inter-extrabold">Malang</h2>${renderMalang()}</div>
        <div class="Areas" id="Bandung"><h2 class="inter-extrabold">Bandung</h2>${renderBandung()}</div>
      </div>
    </section>
`;