class navBar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
            <header>
            <!-- Mobile Navigation Bar-->
            <div id="mySidenav" class="sidenav">
              <ul>
                <li>
                  <button onclick="closeNav()" class="closebtn">&times;</button>
                </li>

                <!-- <li>
                  <button onclick=toggleSubMenu(this) class="dropbtn">Credit Cards</button>
                  <ul class="sub-menu">
                    <div>
                      <a href="/Credit_Card/Amex/">American Express</a>
                      <a href="/Credit_Card/BoA/">Bank of America</a>
                      <a href="/Credit_Card/C1/">Capital One</a>
                      <a href="/Credit_Card/Chase/">Chase</a>
                      <a href="/Credit_Card/Citi/">Citi</a>
                      <a href="/Credit_Card/USBank/">US Bank</a>
                      <a href="/Credit_Card/WF/">Wells Fargo</a>
                      <a href="/Credit_Card/Other/">Other</a>
                    </div>
                  </ul>
                </li> -->

                <li>
                  <button onclick=toggleSubMenu(this) class="dropbtn">Airlines</button>
                  <ul class="sub-menu">
                    <div>
                      <!-- <a href="/Airlines/Air_Canada_Guide/">Air Canada</a>-->
                      <!-- <a href="/Airlines/Air_France_KLM_Guide">Air France/KLM</a>-->
                      <!-- <a href="/Airlines/Alaska_Airlines_Guide/">Alaska</a>-->
                      <a href="/Airlines/American_Airlines_Guide/">American</a>
                      <li><a href="/Airlines/Delta_Airlines_Guide/">Delta</a></li>
                      <!-- <a href="/Airlines/Frontier_Airlines_Guide/">Frontier</a>-->
                      <!-- <a href="/Airlines/Qatar_Airways_Guide/">Qatar Airways</a>-->
                      <!-- <a href="/Airlines/Southwest_Airlines_Guide/">Southwest</a>-->
                      <!-- <a href="/Airlines/Starlux_Airlines_Guide/">Starlux</a>-->
                      <li><a href="/Airlines/United_Airlines_Guide/">United</a></li>
                    </div>
                  </ul>
                </li>

                <li>
                  <button onclick=toggleSubMenu(this) class="dropbtn">Hotels</button>
                  <ul class="sub-menu">
                    <div>
                      <!-- <a href="/Hotels/Choice/">Choice</a>-->
                      <li><a href="/Hotels/Hilton_Guide/">Hilton</a></li>
                      <li><a href="/Hotels/Hyatt_Guide/">Hyatt</a></li>
                      <li><a href="/Hotels/IHG_Guide/">IHG</a></li>
                      <li><a href="/Hotels/Marriott_Guide/">Marriott</a></li>
                      <!-- <a href="/Hotels/Wyndham_Guide/">Wyndham</a>-->
                    </div>
                  </ul>
                </li>

                <li>
                  <button onclick=toggleSubMenu(this) class="dropbtn">Sweet Spots</button>
                  <ul class="sub-menu">
                    <div>
                      <li><a href="/Sweet_Spots/Domestic/">Domestic</a></li>
                      <li><a href="/Sweet_Spots/Europe">Europe</a></li>
                    </div>
                  </ul>
                </li>
                <li>
                  <!-- <a href="/Tierlist/">Tierlist</a> -->
                </li>
                <li>
                  <!-- <a href="/Travel_Review/">Travel Reviews</a> -->
                </li>
                <li>
                  <!-- <a href="/News_Archive/">News Archive</a> -->
                </li>
              </ul>
            </div>

            <div class="sidenavbtn">
              <!-- Use any element to open the sidenav -->
              <span style="font-size:15vw;cursor:pointer" onclick="openNav()">&#9776;</span>
            </div>


            <!-- Desktop Navigation Bar-->
            <a href="/">
              <img src="/assets/LogoNav.webp" alt="Worldly Express">
            </a>
            <nav>
              <!--<div class="dropdown">
                  <button onclick="myFunction()" class="dropbtn">Credit Cards</button>
                  <div class="dropdown-content">
                      <a href="/Credit_Card/Amex/">American Express</a>
                      <a href="/Credit_Card/BoA/">Bank of America</a>
                      <a href="/Credit_Card/C1/">Capital One</a>
                      <a href="/Credit_Card/Chase/">Chase</a>
                      <a href="/Credit_Card/Citi/">Citi</a>
                      <a href="/Credit_Card/USBank/">US Bank</a>
                      <a href="/Credit_Card/WF/">Wells Fargo</a>
                      <a href="/Credit_Card/Other/">Other</a>
                  </div>
              </div> -->

              <div class="dropdown">
                <button onclick="myFunction1()" class="dropbtn">Airlines</button>
                <div id="myAirline" class="dropdown-content">
                  <!-- <a href="/Airlines/Air_Canada_Guide/">Air Canada</a>-->
                  <!-- <a href="/Airlines/Air_France_KLM_Guide">Air France/KLM</a>-->
                  <!-- <a href="/Airlines/Alaska_Airlines_Guide/">Alaska</a>-->
                  <a href="/Airlines/American_Airlines_Guide/">American</a>
                  <a href="/Airlines/Delta_Airlines_Guide/">Delta</a>
                  <!-- <a href="/Airlines/Frontier_Airlines_Guide/">Frontier</a>-->
                  <!-- <a href="/Airlines/Qatar_Airways_Guide/">Qatar Airways</a>-->
                  <!-- <a href="/Airlines/Southwest_Airlines_Guide/">Southwest</a>-->
                  <!-- <a href="/Airlines/Starlux_Airlines_Guide/">Starlux</a>-->
                  <li><a href="/Airlines/United_Airlines_Guide/">United</a></li>
                </div>
              </div>

              <div class="dropdown">
                <button onclick="myFunction2()" class="dropbtn">Hotels</button>
                <div id="myHotel" class="dropdown-content">
                  <!-- <a href="/Hotels/Choice/">Choice</a>-->
                  <a href="/Hotels/Hilton_Guide/">Hilton</a>
                  <a href="/Hotels/Hyatt_Guide/">Hyatt</a>
                  <a href="/Hotels/IHG_Guide/">IHG</a>
                  <a href="/Hotels/Marriott_Guide/">Marriott</a>
                  <!-- <a href="/Hotels/Wyndham_Guide/">Wyndham</a>-->
                </div>
              </div>

              <div class="dropdown">
                <button onclick="myFunction3()" class="dropbtn">Sweet Spots</button>
                <div id="mySS" class="dropdown-content">
                  <a href="/Sweet_Spots/Domestic/">Domestic</a>
                  <a href="/Sweet_Spots/Europe/">Europe</a>
                </div>
              </div>
              <!-- <a href="/Tierlist">Tierlist</a> -->
              <!-- <a href="/Travel_Review">Travel Reviews</a> -->
              <!-- <a href="/Concierge">Concierge</a> -->
            </nav>
          </header>
        `;
  }
}

customElements.define("nav-bar", navBar);

const sidenav = document.getElementById("sidenav");

function toggleSubMenu(button) {
  button.nextElementSibling.classList.toggle("show");
}

function openNav() {
  document.getElementById("mySidenav").style.width = "100%";
}

function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
}

window.onclick = function (event) {
  if (!event.target.matches(".dropbtn")) {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    var i;
    for (i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains("show")) {
        openDropdown.classList.remove("show");
      }
    }
  }
};

(function () {
  var MARGIN = 8; // gap to keep from the edge, in px

  function position(tip) {
    var bubble = tip.querySelector(".info-tip-bubble");
    if (!bubble) return;

    // Reset, then measure where the bubble would sit when centered
    tip.style.setProperty("--tip-shift", "0px");
    var rect = bubble.getBoundingClientRect();

    // Stay inside the table's scroll area (if any) and the screen
    var box = tip.closest(".template-table-scroll");
    var boxRect = box
      ? box.getBoundingClientRect()
      : { left: 0, right: window.innerWidth };
    var minLeft = Math.max(boxRect.left, 0) + MARGIN;
    var maxRight = Math.min(boxRect.right, window.innerWidth) - MARGIN;

    var shift = 0;
    if (rect.left < minLeft) shift = minLeft - rect.left;
    else if (rect.right > maxRight) shift = maxRight - rect.right;

    tip.style.setProperty("--tip-shift", shift + "px");
  }

  // Works for every .info-tip, including ones added later
  ["mouseover", "focusin"].forEach(function (evt) {
    document.addEventListener(evt, function (e) {
      var tip = e.target.closest && e.target.closest(".info-tip");
      if (tip) position(tip);
    });
  });
})();

// Count number of columns in a table
document.querySelectorAll(".template-table").forEach(function (table) {
  var cols = table.querySelector("thead tr").children.length;
  table.style.setProperty("--cols", cols);
});

// Tabs in table code
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".tabbed-table").forEach(function (group) {
    var tabs = Array.from(group.querySelectorAll(".tab-btn"));

    function select(tab) {
      tabs.forEach(function (t) {
        var active = t === tab;
        t.setAttribute("aria-selected", active);
        t.tabIndex = active ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden =
          !active;
      });
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        select(tab);
      });

      // left / right arrow keys move between tabs
      tab.addEventListener("keydown", function (e) {
        var next =
          e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
        if (next === null) return;
        var target = tabs[(next + tabs.length) % tabs.length];
        target.focus();
        select(target);
      });
    });
  });
});

// Load the gtag script dynamically
(function () {
  var gtagScript = document.createElement("script");
  gtagScript.async = true;
  gtagScript.src = "https://www.googletagmanager.com/gtag/js?id=G-EFPT5EJVYB";
  document.head.appendChild(gtagScript);
})();

// Initialize dataLayer and gtag
window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}

// Configure GA
gtag("js", new Date());
gtag("config", "G-EFPT5EJVYB");
