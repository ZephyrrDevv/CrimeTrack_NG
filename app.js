const totalCase = document.getElementById("stat-total");
const unsolvedCase = document.getElementById("stat-unsolved");
const solvedCase = document.getElementById("stat-solved");
const highThreatCase = document.getElementById("stat-high");
const searchCase = document.getElementById("search-input");
const severitiesCase = document.getElementById("severity-filter");
const caseType = document.getElementById("type-filter");
const resetBtn = document.getElementById("reset-btn");
const resultBar = document.getElementById("results-count");
const reportContainer = document.getElementById("reports-container");

const crimes = [
  {
    id: "CR001",
    type: "Robbery",
    location: "Ikeja, Lagos",
    severity: "High",
    solved: false,
  },

  {
    id: "CR002",
    type: "Fraud",
    location: "Surulere, Lagos",
    severity: "Medium",
    solved: true,
  },

  {
    id: "CR003",
    type: "Assault",
    location: "Bodija, Ibadan",
    severity: "High",
    solved: false,
  },

  {
    id: "CR004",
    type: "Kidnapping",
    location: "Wuse, Abuja",
    severity: "High",
    solved: false,
  },

  {
    id: "CR005",
    type: "Vandalism",
    location: "Enugu, Enugu",
    severity: "Low",
    solved: true,
  },

  {
    id: "CR006",
    type: "Fraud",
    location: "Kano, Kano",
    severity: "Medium",
    solved: false,
  },

  {
    id: "CR007",
    type: "Robbery",
    location: "Oshodi, Lagos",
    severity: "High",
    solved: true,
  },

  {
    id: "CR008",
    type: "Assault",
    location: "Benin City, Edo",
    severity: "Medium",
    solved: false,
  },

  {
    id: "CR009",
    type: "Vandalism",
    location: "Abeokuta, Ogun",
    severity: "Low",
    solved: true,
  },

  {
    id: "CR010",
    type: "Kidnapping",
    location: "Maiduguri, Borno",
    severity: "High",
    solved: false,
  },
];

function renderCards(list) {
  reportContainer.innerHTML = list
    .map((crime) => {
      return `
    <div class="report-card">
          <div class="card-top">
            <span class="card-id">${crime.id}</span>
            <span class="sev-badge sev-${crime.severity}">${crime.severity}</span>
          </div>
          <p class="card-type">${crime.type}</p>
          <p class="card-location">${crime.location}</p>
          <div class="card-footer">
            <span class="solved-tag ${crime.solved ? "yes" : "no"}">
              <span class="solved-pip"></span>
              ${crime.solved ? "Solved" : "Unsolved"}
            </span>
            <button class="details-btn">View details</button>
          </div>
          <div class="card-details">
            <div class="detail-row">
              <span class="d-label">Report ID</span>
              <span class="d-value">${crime.id}</span>
            </div>
            <div class="detail-row">
              <span class="d-label">Type</span>
              <span class="d-value">${crime.type}</span>
            </div>
            <div class="detail-row">
              <span class="d-label">Severity</span>
              <span class="d-value">${crime.severity}</span>
            </div>
            <div class="detail-row">
              <span class="d-label">Location</span>
              <span class="d-value">${crime.location}</span>
            </div>
            <div class="detail-row">
              <span class="d-label">Status</span>
              <span class="d-value">${crime.solved ? "Solved" : "Unsolved"}</span>
            </div>
          </div>
        </div>
    `;
    })
    .join("");
}

renderCards(crimes);

function updateStats() {
  totalCase.textContent = crimes.length;
  solvedCase.textContent = crimes.filter(
    (crime) => crime.solved === true,
  ).length;
  unsolvedCase.textContent = crimes.filter(
    (crime) => crime.solved === false,
  ).length;
  highThreatCase.textContent = crimes.filter(
    (crime) => crime.severity === "High",
  ).length;
}

function applyFilters() {
  let filtered = crimes;
  let highCase = severitiesCase.value;
  if (highCase !== "all") {
    filtered = filtered.filter((crime) => crime.severity === highCase);
  }

  if (caseType.value !== "all") {
    filtered = filtered.filter((crime) => crime.type === caseType.value);
  }

  let search = searchCase.value;
  if (search !== "") {
    const result = filtered.find((crime) => crime.id === search);
    filtered = result ? [result] : [];
  }

  renderCards(filtered);
}

severitiesCase.addEventListener("change", applyFilters);
caseType.addEventListener("change", applyFilters);
searchCase.addEventListener("input", applyFilters);
resetBtn.addEventListener("click", () => {
  severitiesCase.value = "all";
  caseType.value = "all";
  searchCase.value = "";
  applyFilters();
});

reportContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("details-btn")) {
    const card = e.target.closest(".report-card");
    const details = card.querySelector(".card-details");
    details.classList.toggle("open");
    e.target.textContent = details.classList.contains("open")
      ? "Hide details"
      : "View details";
  }
});

updateStats();
renderCards(crimes);
