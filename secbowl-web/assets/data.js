var pageIndex = `
    <section class="content">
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
      <h1 class="title inter-extrabold">Location</h1>
      <a class="button" id="btnGotoLocation">Learn More</a>
      </main>
    </section>
`;


var pageAbout = `
    <section class="content pgAboutHero">
      <main class="container">
        <div class="foldcontainer">
          <div class="fold" style="left:0; background-image: linear-gradient(rgba(0,0,0,0.28), rgba(0,0,0,0.28)), url('assets/images/aboutthree.jpg'); background-size: cover; background-position: center;"></div>
        </div>
        <h1 class="title inter-extrabold">About Us</h1>
      </main>
    </section>

    <section class="content pgSection">
      <div class="pgAboutQuoteHeading">&ldquo;We are the <strong>Salted Egg-spert</strong>&rdquo;</div>
      <div class="pgAboutQuoteBox">
        <h3>The Salted Egg-spert:<br>Spirited Experts, Creating Bowls Oozing with Love.</h3>
        <p>From a bold comfort-food staple in 2016 to Indonesia's leading salted egg specialist, Sec Bowl is here to prove that great flavor isn't a passing trend&mdash;it's a timeless classic.</p>
      </div>
    </section>

    <section class="content pgSection">
      <div class="pgAboutSlideRow">
        <div class="pgPlaceholder pgAboutSlideImage">Slide</div>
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
          <div class="pgPlaceholder">Picture</div>
          <div class="pgPlaceholder">Picture</div>
          <div class="pgPlaceholder">Picture</div>
        </div>
        <div class="pgAboutStarText">
          Even salted eggs are shaped by time. The longer they cure in salt, the richer the flavor&mdash;and the longer they endure. Here's to learning from the very salted egg we love.
        </div>
        <div class="pgAboutStarColumn">
          <div class="pgPlaceholder">Picture</div>
          <div class="pgPlaceholder">Picture</div>
        </div>
      </div>
    </section>

    <section class="content pgSection pgSectionFull pgAboutFounder">
      <div class="pgContainer pgAboutFounderContainer">
        <div class="pgAboutFounderLeft">
          <div class="pgPlaceholder" style="height:210px; background:#3a3a3a; color:#bdbdbd;">Picture</div>
          <div class="pgAboutFounderTag">
            RIUS VERNANDES<br><br>+<br><br>THE ULTIMATE<br>CHILI HACK
          </div>
          <div class="pgPlaceholder" style="height:210px; background:#3a3a3a; color:#bdbdbd;">Picture</div>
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
    <section class="content pgSection pgSectionFull pgFoodHero">
      <div class="pgContainer pgFoodHeroContainer">
        <h1>Discover<br>Your<br>Comfort</h1>
        <div class="pgPlaceholder pgFoodHeroImage">Picture</div>
      </div>
    </section>

    <section class="content pgSection">
      <div class="pgFoodPorsiRow">
        <div class="pgFoodPorsiCard" onclick="showPorsi('reguler')">
          <div class="pgFoodPorsiImage" style="background-color:#fff; background-image:url('assets/images/menuthree.jpg');"></div>
          <div class="pgPillButton">PORSI REGULER</div>
        </div>
        <div class="pgFoodPorsiCard" onclick="showPorsi('lite')">
          <div class="pgPlaceholder pgFoodPorsiImage">Picture</div>
          <div class="pgPillButton">PORSI LITE</div>
        </div>
      </div>
    </section>

    <section class="content pgSection pgFoodAlaCarte">
      <div class="pgPlaceholder pgFoodAlaCarteImage">Picture</div>
      <div class="pgFoodAlaCarteBody">
        <h2>Ala Carte<br>(Chicken Only)</h2>
        <div class="pgFoodAlaCarteLink">More on <a>Shop</a></div>
      </div>
    </section>

    <section class="content pgSection pgSectionFull pgFoodChipsBanner">
      <div class="pgFoodChipsSubtitle">SALTED EGG</div>
      <div class="pgFoodChipsTitle">CHIPS</div>
      <div class="pgPlaceholder" style="width:360px; max-width:85%; height:240px; margin:20px auto 16px; background:rgba(0,0,0,0.16); color:#F9C724;">Picture</div>
      <div class="pgFoodChipsCaption">Straight from the wok!</div>
    </section>

    <section class="content pgSection">
      <div class="pgFoodDrinksTitle">Drinks</div>
      <div class="pgFoodDrinksRow">
        <div class="pgFoodDrinksButton" id="btnDrinksLeft"></div>
        <div class="pgFoodDrinksViewport">
          <div class="pgFoodDrinksTrack" id="drinksTrack">
            <div class="pgPlaceholder pgFoodDrinksImage" id="drinkFarLeft">Drink 5</div>
            <div class="pgPlaceholder pgFoodDrinksImage" id="drinkLeft">Drink 1</div>
            <div class="pgPlaceholder pgFoodDrinksImageMain" id="drinkMain">Drink 2</div>
            <div class="pgPlaceholder pgFoodDrinksImage" id="drinkRight">Drink 3</div>
            <div class="pgPlaceholder pgFoodDrinksImage" id="drinkFarRight">Drink 4</div>
          </div>
        </div>
        <div class="pgFoodDrinksButton" id="btnDrinksRight"></div>
      </div>
    </section>
`;


// LOCATION PAGE (no design yet skrg pake foto yang udah ada)
var pageLocations = `
    <section class="content">
      <main class="container">
        <div class="foldcontainer">
          <div class="fold SLIDEone" style="background-image: url('assets/images/locationone.jpg'); background-size: cover; background-position: center;"></div>
          <div class="fold SLIDEtwo" style="background-image: url('assets/images/locationtwo.jpg'); background-size: cover; background-position: center;"></div>
          <div class="fold SLIDEthree" style="background-image: url('assets/images/locationthree.jpg'); background-size: cover; background-position: center;"></div>
        </div>
        <h1 class="title inter-extrabold">Our Stores</h1>
      </main>
    </section>
`;

// porsi cards (dipake di both halaman porsi lite and reguler)
var porsiCards = '';
for (var i = 0; i < 7; i++) {
  porsiCards += '<div class="pgPorsiCard">'
    + '<div class="pgPorsiCardImageBox">'
    + '<div class="pgPorsiCardBadge">Non Pedas</div>'
    + '<div class="pgPorsiCardPicture">Picture</div>'
    + '</div>'
    + '<div class="pgPorsiCardTitle">Salted Egg<br>Chicken Polos</div>'
    + '</div>';
}

var pagePorsiLite = `
    <section class="content pgSection" style="margin-top:24px;">
      <div class="pgPorsiHeader"><h1>Porsi LITE</h1></div>
      <div class="pgPlaceholder pgPorsiHeroImage">Picture</div>
    </section>

    <section class="content pgSection pgPorsiGrid">
      ${porsiCards}
    </section>

    <section class="content pgSection" style="text-align:center;">
      <a class="pgPillButton" onclick="showFood()">Back to Menu</a>
    </section>
`;

var pagePorsiReguler = `
    <section class="content pgSection" style="margin-top:24px;">
      <div class="pgPorsiHeader"><h1>Porsi Reguler</h1></div>
      <div class="pgPlaceholder pgPorsiHeroImage">Picture</div>
    </section>

    <section class="content pgSection pgPorsiGrid">
      ${porsiCards}
    </section>

    <section class="content pgSection" style="text-align:center;">
      <a class="pgPillButton" onclick="showFood()">Back to Menu</a>
    </section>
`;