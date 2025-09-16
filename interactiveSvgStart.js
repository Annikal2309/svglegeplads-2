document.addEventListener("DOMContentLoaded", function () {
  runProgram();
});

async function runProgram() {
  let selected;
  let selectedID;
  let color;
  let active;
  let punkter;
  let infoboks;
  let steder;
  let svg;

  //   //hent json
  //   let myJson = await fetch("museum.json");
  //   steder = await myJson.json();
  console.log(window.innerWidth);
  // 1. Load svg map
  //------------------------------------------------------------------------------------
  if (window.innerWidth < 768) {
    let mySvg = await fetch("svglegeplads4.svg");
    svg = await mySvg.text();
  } else {
    let mySvg = await fetch("svglegeplads2.svg");
    svg = await mySvg.text();
  }

  document.querySelector("#map").innerHTML = svg;

  // 2. find infobokse og skjul dem
  //------------------------------------------------------------------------------
  let info_1 = document.querySelector("#map #info-1");
  let info_2 = document.querySelector("#map #info-2");
  let info_3 = document.querySelector("#map #info-3");
  let info_4 = document.querySelector("#map #info-4");
  let info_5 = document.querySelector("#map #info-5");

  [info_1, info_2, info_3, info_4, info_5].forEach((el) => {
    el.style.visibility = "hidden";
  });

  punkter = document.querySelector("#map #punkter");

  // 3. Skift farve ved klik, og vis tekst
  //-----------------------------------------------------------------------
  punkter.addEventListener("click", function (evt) {
    clicked(evt);
  });

  //function clicked
  //--------------------------------------------------------------------
  function clicked(evt) {
    if (infoboks) {
      infoboks.style.visibility = "hidden";
    }
    // a. find det klikkede element
    //----------------------------------------------
    selected = evt.target;

    // b. find det klikkede elementets ID
    //---------------------------------------------

    selectedID = selected.getAttribute("id");

    // c. find  det klikkede elements fillfarve
    //---------------------------------------------

    let color = selected.getAttribute("fill");

    if (!selected.hasAttribute("data-original-fill")) {
      selected.setAttribute("data-original-fill", color);
    }

    if (active) {
      let originalColor = active.getAttribute("data-original-fill");
      active.setAttribute("fill", originalColor);
    }

    // vis json
    // steder.forEach((sted) => {
    //   if (sted.sted == selectedID) {
    //     document.querySelector("#tekst").textContent = sted.tekst;
    //     document.querySelector("#billede").setAttribute("src", "billeder/" + sted.billede + ".jpeg");
    //   }
    // });

    // d. vis infobokse
    //--------------------------------------------
    const infoMap = {
      trampolin: info_1,
      rutjsebane: info_2,
      toys: info_3,
      bassin: info_4,
      gynge: info_5,
    };

    if (infoMap[selectedID]) {
      infoMap[selectedID].style.visibility = "visible";
      infoboks = infoMap[selectedID];
    }
    // 4. hvis der tidligere har været klikket skal det forige element skifte farve til original
    //------------------------------------------------------------------------------------

    //gør det klikkede til det aktive
    //-------------------------------------------------------------------------
    active = selected;
    console.log(active);
    //skift farve på det valgte
    //-------------------------------------------------------------------------

    //reset farve og skjul tekst hvis valgt elementet allerede er aktivt
    //--------------------------------------------------------------------------
    selected.setAttribute("fill", "#123456");
  }
}
