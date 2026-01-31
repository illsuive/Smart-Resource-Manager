document.getElementById("toggleSidebar").addEventListener("click", function () {
  document.querySelector(".sidebar").classList.toggle("show");
});

// chart js
const ctx = document.getElementById("utilChart");
new Chart(ctx, {
  type: "line",
  data: {
    labels: ["May", "June", "July", "Aug", "Sept", "Oct"],
    datasets: [
      {
        label: "OverAll Utilization",
        data: [62, 68, 78, 95, 48, 84],
        tension: 0.4,
        fill: true,
        backgroundColor: "rgba(15,100,255,0.09)",
        borderColor: "rgba(15,120,235,0.09)",
        pointRadius: 4,
      },
    ],
  },
  options: {
    responsiveness: true,
    plugins: { legend: { position: "top" } },
    scales: {
      y: {
        beginAtZero: false,
        min: 40,
        max: 100,
      },
    },
  },
});

//report chart

const barCtx = document.getElementById("reportBar");
new Chart(barCtx, {
  type: "bar",
  data: {
    labels: ["Payments", "Analytics", "Infra", "AI", "CRM"],
    datasets: [
      {
        label: "Project Efficiency (%)",
        data: [60, 89, 88, 87, 76],
        backgroundColor: "rgba(13,110,253,0.6)",
        borderRadius: 6,
      },
    ],
  },
  options: {
    responsiveness: true,
    scales: {
      y: { beginAtZero: true, max: 100 },
    },
  },
});

//pie chart
const pieCtx = document.getElementById("reportPie");
new Chart(pieCtx, {
  type: "doughnut",
  data: {
    labels: ["Front-end", "Backend", "Data science", "QA", "Devops"],
    datasets: [
      {
        data: [20, 30, 40, 24, 10],
        backgroundColor: [
          "rgba(13,110,253,0.8)",
          "rgba(25,135,84,0.8)",
          "rgba(255,193,7,0.8)",
          "rgba(220,53,69,0.8)",
          "rgba(102,16,242,0.8)",
        ],
      },
    ],
  },
  options: {
    plugins: { legend: { position: "bottom" } },
  },
});

// --- Add New Project Logic ---
document.getElementById("saveProjectBtn").addEventListener("click", function () {
  // 1. Gather Input Data
  const name = document.getElementById("projectName").value;
  const team = document.getElementById("projectTeam").value;
  const progress = document.getElementById("projectProgress").value;
  const dueInput = document.getElementById("projectDue").value;
  // Description is available but not used in the current card design
  // const description = document.getElementById("projectDescription").value;

  // 2. Basic Validation
  if (!name || !team || !progress || !dueInput) {
    alert("Please fill in all required fields.");
    return;
  }

  // 3. Format Date (YYYY-MM to "Mon YYYY")
  const [year, month] = dueInput.split("-");
  const dateObj = new Date(year, month - 1);
  const formattedDate = dateObj.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  // 4. Determine Progress Bar Color
  let progressColor = "bg-primary";
  if (progress >= 80) progressColor = "bg-success";
  else if (progress <= 40) progressColor = "bg-warning";

  // 5. Create Card HTML
  const newCardHTML = `
    <div class="col-md-6 col-lg-4">
      <div class="card border-0 shadow-sm h-100">
        <div class="card-body">
          <h6 class="fw-bold">${name}</h6>
          <p class="text-muted mb-2">
            Team: <strong>${team}</strong>
          </p>
          <div class="progress mb-2" style="height: 10px">
            <div class="progress-bar ${progressColor}" style="width: ${progress}%"></div>
          </div>
          <small class="text-muted">${progress}% complete</small>
        </div>
        <div class="card-footer bg-white border-0 d-flex justify-content-between">
          <span><i class="fa-regular fa-calendar"></i> Due: ${formattedDate}</span>
          <a href="#" class="btn btn-sm btn-outline-primary">View</a>
        </div>
      </div>
    </div>`;

  // 6. Append to the Projects List
  document.querySelector("#projects .row").insertAdjacentHTML("beforeend", newCardHTML);

  // 7. Close Modal & Reset Form
  const modalEl = document.getElementById("addProjectModal");
  const modalInstance = bootstrap.Modal.getInstance(modalEl);
  if (modalInstance) modalInstance.hide();
  document.getElementById("addProjectForm").reset();
});