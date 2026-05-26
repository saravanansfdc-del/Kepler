/* DEFAULT VALUES */
let defaultBalance = 50000;
let defaultPoints = 0;
let defaultAccountType = "normal";

/* PAGE SWITCH */
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
}

/* LOGIN */
function login() {
  const name = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (name === "" || password === "") {
    alert("Enter details");
    return;
  }

  localStorage.setItem("keplerUser", name);

  if (!localStorage.getItem("balance")) {
    localStorage.setItem("balance", defaultBalance);
    localStorage.setItem("points", defaultPoints);
    localStorage.setItem("accountType", defaultAccountType);
    localStorage.setItem("feiverUnlocked", false);
  }

  document.getElementById("displayName").innerText = name;
  showPage("welcomePage");
}

/* NAVIGATION */
function goToProjects() {
  showPage("projectsPage");
  loadProjects();
}

function goToShop() {
  showPage("shopPage");
  loadShop();
}

function goToBalance() {
  showPage("balancePage");
  updateBalance();
}

function goToSettings() {
  showPage("settingsPage");
  updateSettings();
}

/* PROJECTS */
function loadProjects() {
  const list = document.getElementById("projectList");
  list.innerHTML = "";

  for (let i = 1; i <= 22; i++) {
    let name = i === 22 ? "Kepler-22b" : "Kepler-" + i;

    const div = document.createElement("div");
    div.className = "project";
    div.innerText = name;
    list.appendChild(div);
  }
}

/* SHOP */
function loadShop() {
  const shop = document.getElementById("shopList");
  shop.innerHTML = "";

  for (let i = 1; i <= 5; i++) {
    let price = i * 5000;

    const item = document.createElement("div");
    item.className = "project";

    item.innerHTML = `
      Kepler Item ${i} - ${price} AMC
      <br>
      <button onclick="buyItem(${price})">Buy</button>
    `;

    shop.appendChild(item);
  }
}

function buyItem(price) {
  let balance = Number(localStorage.getItem("balance"));

  if (balance >= price) {
    balance -= price;
    localStorage.setItem("balance", balance);
    alert("Purchased!");
  } else {
    alert("Not enough AMC!");
  }
}

/* BALANCE */
function updateBalance() {
  let balance = Number(localStorage.getItem("balance"));
  let type = localStorage.getItem("accountType");

  document.getElementById("balanceAmount").innerText = balance;
  document.getElementById("accountTypeText").innerText = type;
}

/* FEIVER */
function goToFeiver() {
  let unlocked = localStorage.getItem("feiverUnlocked") === "true";
  let balance = Number(localStorage.getItem("balance"));
  let type = localStorage.getItem("accountType");

  let cost = type === "premium" ? 1000 : 6000;

  if (!unlocked) {
    if (confirm(`Unlock Feiver for ${cost} AMC?`)) {
      if (balance >= cost) {
        balance -= cost;
        localStorage.setItem("balance", balance);
        localStorage.setItem("feiverUnlocked", true);
        alert("Unlocked!");
      } else {
        alert("Not enough AMC!");
        return;
      }
    } else {
      return;
    }
  }

  showPage("feiverPage");
  updatePoints();
}

function doOffer() {
  let points = Number(localStorage.getItem("points"));
  points += 4000;
  localStorage.setItem("points", points);
  updatePoints();
}

function convertPoints() {
  let points = Number(localStorage.getItem("points"));
  let balance = Number(localStorage.getItem("balance"));

  if (points >= 4000) {
    points -= 4000;
    balance += 300;

    localStorage.setItem("points", points);
    localStorage.setItem("balance", balance);

    alert("Converted to 300 AMC!");
    updatePoints();
  } else {
    alert("Not enough points!");
  }
}

function updatePoints() {
  let points = Number(localStorage.getItem("points"));
  document.getElementById("pointsAmount").innerText = points;
}

/* SETTINGS */
function setAccount(type) {
  localStorage.setItem("accountType", type);
  alert("Changed to " + type);
  updateSettings();
}

function updateSettings() {
  let type = localStorage.getItem("accountType");
  document.getElementById("currentAccount").innerText = type;
}