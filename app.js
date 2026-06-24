let cricketData = [
  // IPL
  {
    series: "IPL",
    team: "Mumbai Indians",
    image: "https://placehold.co/300x250?text=Mumbai+Indians",
  },
  {
    series: "IPL",
    team: "Chennai Super Kings",
    image: "https://placehold.co/300x250?text=CSK",
  },
  {
    series: "IPL",
    team: "Royal Challengers Bengaluru",
    image: "https://placehold.co/300x250?text=RCB",
  },

  // PSL
  {
    series: "PSL",
    team: "Lahore Qalandars",
    image: "https://placehold.co/300x250?text=Lahore+Qalandars",
  },
  {
    series: "PSL",
    team: "Karachi Kings",
    image: "https://placehold.co/300x250?text=Karachi+Kings",
  },
  {
    series: "PSL",
    team: "Peshawar Zalmi",
    image: "https://placehold.co/300x250?text=Peshawar+Zalmi",
  },

  // BBL
  {
    series: "BBL",
    team: "Sydney Sixers",
    image: "https://placehold.co/300x250?text=Sydney+Sixers",
  },
  {
    series: "BBL",
    team: "Melbourne Stars",
    image: "https://placehold.co/300x250?text=Melbourne+Stars",
  },
  {
    series: "BBL",
    team: "Brisbane Heat",
    image: "https://placehold.co/300x250?text=Brisbane+Heat",
  },

  // CPL
  {
    series: "CPL",
    team: "Trinbago Knight Riders",
    image: "https://placehold.co/300x250?text=TKR",
  },
  {
    series: "CPL",
    team: "Guyana Amazon Warriors",
    image: "https://placehold.co/300x250?text=GAW",
  },
  {
    series: "CPL",
    team: "Barbados Royals",
    image: "https://placehold.co/300x250?text=Barbados+Royals",
  },

  // The Hundred
  {
    series: "The Hundred",
    team: "Oval Invincibles",
    image: "https://placehold.co/300x250?text=Oval+Invincibles",
  },
  {
    series: "The Hundred",
    team: "Southern Brave",
    image: "https://placehold.co/300x250?text=Southern+Brave",
  },
  {
    series: "The Hundred",
    team: "Manchester Originals",
    image: "https://placehold.co/300x250?text=Manchester+Originals",
  },

  // SA20
  {
    series: "SA20",
    team: "MI Cape Town",
    image: "https://placehold.co/300x250?text=MI+Cape+Town",
  },
  {
    series: "SA20",
    team: "Sunrisers Eastern Cape",
    image: "https://placehold.co/300x250?text=SEC",
  },
  {
    series: "SA20",
    team: "Pretoria Capitals",
    image: "https://placehold.co/300x250?text=Pretoria+Capitals",
  },

  // ILT20
  {
    series: "ILT20",
    team: "Dubai Capitals",
    image: "https://placehold.co/300x250?text=Dubai+Capitals",
  },
  {
    series: "ILT20",
    team: "Desert Vipers",
    image: "https://placehold.co/300x250?text=Desert+Vipers",
  },
  {
    series: "ILT20",
    team: "Abu Dhabi Knight Riders",
    image: "https://placehold.co/300x250?text=ADKR",
  },

  // MLC
  {
    series: "MLC",
    team: "Texas Super Kings",
    image: "https://placehold.co/300x250?text=Texas+Super+Kings",
  },
  {
    series: "MLC",
    team: "MI New York",
    image: "https://placehold.co/300x250?text=MI+New+York",
  },
  {
    series: "MLC",
    team: "Seattle Orcas",
    image: "https://placehold.co/300x250?text=Seattle+Orcas",
  },
];

let buttonsContainer = document.querySelector(".buttons");
let cardsContainer = document.querySelector(".cards");

function showCards(data) {
  cardsContainer.innerHTML = "";

  data.forEach((item) => {
    cardsContainer.innerHTML += `
            <div class="card">
                <img src="${item.image}" alt="${item.team}">
                <div class="card-content">
                    <h3>${item.team}</h3>
                    <p>${item.series}</p>
                </div>
            </div>
        `;
  });
}

function createButtons() {
  let seriesNames = ["All"];

  cricketData.forEach((item) => {
    if (!seriesNames.includes(item.series)) {
      seriesNames.push(item.series);
    }
  });

  seriesNames.forEach((series, index) => {
    let button = document.createElement("button");

    button.innerText = series;

    if (index === 0) {
      button.classList.add("active");
    }

    button.addEventListener("click", function () {
      document.querySelectorAll(".buttons button").forEach((btn) => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      if (series === "All") {
        showCards(cricketData);
      } else {
        let filteredData = cricketData.filter((item) => {
          return item.series === series;
        });

        showCards(filteredData);
      }
    });

    buttonsContainer.appendChild(button);
  });
}

createButtons();
showCards(cricketData);
