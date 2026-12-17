const search = document.getElementById("search");
const sort = document.getElementById("sort");
const tbody = document.getElementById("tbody");
const count = document.getElementById("count");
const message = document.getElementById("message");
const address = document.getElementById("address");
const pinBox = document.getElementById("pinBox");
const copyBtn = document.getElementById("copyBtn");

let data = [];

// load the json file
fetch("data.json")
  .then(res => res.json())
  .then(json => {
    data = json;
    showRecords();
  })
  .catch(() => {
    message.textContent = "Could not load data. Please use Live Server.";
  });

// filter, sort and show the rows
function showRecords() {
  const text = search.value.toLowerCase().trim();

  let list = data.filter(r =>
    r.pin.includes(text) ||
    r.area.toLowerCase().includes(text) ||
    r.district.toLowerCase().includes(text)
  );

  if (sort.value === "pin") {
    list.sort((a, b) => a.pin.localeCompare(b.pin));
  } else if (sort.value === "area") {
    list.sort((a, b) => a.area.localeCompare(b.area));
  }

  tbody.innerHTML = "";

  if (list.length === 0) {
    message.textContent = "No records found";
    count.textContent = "";
    return;
  }

  message.textContent = "";
  count.textContent = "Showing " + list.length + " of " + data.length + " records";

  list.forEach(r => {
    const row = document.createElement("tr");
    row.innerHTML =
      "<td>" + r.pin + "</td>" +
      "<td>" + r.area + "</td>" +
      "<td>" + r.district + "</td>" +
      "<td class='state'>" + r.state + "</td>";

    // click: show address
    row.onclick = function () {
      const old = document.querySelector("tr.selected");
      if (old) old.classList.remove("selected");
      row.classList.add("selected");
      address.innerHTML = r.area + "<br>" + r.district + ", " + r.state + " - " + r.pin;
    };

    // double click: put pin in the box
    row.ondblclick = function () {
      pinBox.value = r.pin;
    };

    tbody.appendChild(row);
  });
}

search.addEventListener("input", showRecords);
sort.addEventListener("change", showRecords);

copyBtn.addEventListener("click", function () {
  if (pinBox.value === "") return;
  navigator.clipboard.writeText(pinBox.value);
  copyBtn.textContent = "Copied!";
  setTimeout(function () {
    copyBtn.textContent = "Copy PIN";
  }, 1000);
});

// show only the page that matches the link (#home, #pinfinder, #about)
function showPage() {
  const id = location.hash.slice(1) || "home";

  document.querySelectorAll(".page").forEach(p => {
    p.hidden = p.id !== id;
  });

  document.querySelectorAll("nav a").forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + id);
  });
}

window.addEventListener("hashchange", showPage);
showPage();