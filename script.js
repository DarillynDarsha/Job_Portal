// ===== Dynamic Logo Loader =====
function getLogo(company) {
  return `https://via.placeholder.com/80x80.png?text=${encodeURIComponent(company)}`;
}

// ===== JOB DATA =====
const jobsData = {
  Chennai: [
    { company: "Tata Consultancy Services (TCS)", role: "Software Engineer", logo: getLogo("TCS") },
    { company: "Cognizant", role: "System Analyst", logo: getLogo("Cognizant") },
    { company: "Capgemini", role: "Full Stack Developer", logo: getLogo("Capgemini") },
    { company: "Zoho Corporation", role: "Backend Developer", logo: getLogo("Zoho") },
    { company: "Infosys", role: "Frontend Developer", logo: getLogo("Infosys") },
    { company: "HCL Technologies", role: "Testing Engineer", logo: getLogo("HCL") },
    { company: "Wipro", role: "Cloud Engineer", logo: getLogo("Wipro") },
    { company: "Tech Mahindra", role: "Data Analyst", logo: getLogo("Tech Mahindra") },
    { company: "Accenture", role: "Java Developer", logo: getLogo("Accenture") },
    { company: "Hexaware Technologies", role: "DevOps Engineer", logo: getLogo("Hexaware") },
    { company: "LTIMindtree", role: "AI/ML Engineer", logo: getLogo("LTIMindtree") }
  ],

  Bengaluru: [
    { company: "Infosys", role: "Software Engineer", logo: getLogo("Infosys") },
    { company: "Wipro", role: "Backend Developer", logo: getLogo("Wipro") },
    { company: "TCS", role: "AI Engineer", logo: getLogo("TCS") },
    { company: "Accenture", role: "Java Developer", logo: getLogo("Accenture") },
    { company: "HCL Technologies", role: "Testing Engineer", logo: getLogo("HCL") },
    { company: "Capgemini", role: "Full Stack Developer", logo: getLogo("Capgemini") },
    { company: "Cognizant", role: "System Analyst", logo: getLogo("Cognizant") },
    { company: "Oracle", role: "Database Engineer", logo: getLogo("Oracle") },
    { company: "IBM", role: "Cyber Security Engineer", logo: getLogo("IBM") },
    { company: "Google", role: "Cloud Engineer", logo: getLogo("Google") },
    { company: "Microsoft", role: "AI/ML Engineer", logo: getLogo("Microsoft") },
    { company: "Amazon", role: "AWS Engineer", logo: getLogo("Amazon") },
    { company: "Mindtree", role: "Frontend Developer", logo: getLogo("Mindtree") },
    { company: "Mphasis", role: "Support Engineer", logo: getLogo("Mphasis") }
  ],

  Hyderabad: [
    { company: "Accenture", role: "Cloud Engineer", logo: getLogo("Accenture") },
    { company: "Amazon", role: "Backend Developer", logo: getLogo("Amazon") },
    { company: "Cognizant", role: "QA Analyst", logo: getLogo("Cognizant") },
    { company: "Capgemini", role: "Data Engineer", logo: getLogo("Capgemini") },
    { company: "Deloitte", role: "Consultant", logo: getLogo("Deloitte") },
    { company: "Google", role: "AI Engineer", logo: getLogo("Google") },
    { company: "HCL Technologies", role: "Frontend Developer", logo: getLogo("HCL") },
    { company: "Infosys", role: "Software Engineer", logo: getLogo("Infosys") },
    { company: "Microsoft", role: "DevOps Engineer", logo: getLogo("Microsoft") },
    { company: "Oracle", role: "Database Engineer", logo: getLogo("Oracle") },
    { company: "Tech Mahindra", role: "Support Engineer", logo: getLogo("Tech Mahindra") },
    { company: "TCS", role: "Software Developer", logo: getLogo("TCS") },
    { company: "Wipro", role: "QA Analyst", logo: getLogo("Wipro") },
    { company: "Wells Fargo", role: "Banking IT Specialist", logo: getLogo("Wells Fargo") },
    { company: "Genpact", role: "Process Associate", logo: getLogo("Genpact") },
    { company: "PayPal", role: "Payments Engineer", logo: getLogo("PayPal") },
    { company: "UiPath", role: "Automation Developer", logo: getLogo("UiPath") }
  ],

  Mumbai: [
    { company: "TCS", role: "Software Engineer", logo: getLogo("TCS") },
    { company: "LTIMindtree", role: "Cloud Engineer", logo: getLogo("LTIMindtree") },
    { company: "Accenture", role: "Java Developer", logo: getLogo("Accenture") },
    { company: "Tech Mahindra", role: "QA Analyst", logo: getLogo("Tech Mahindra") },
    { company: "Hexaware", role: "Data Analyst", logo: getLogo("Hexaware") },
    { company: "Capgemini", role: "Backend Developer", logo: getLogo("Capgemini") },
    { company: "IBM", role: "Cyber Security Engineer", logo: getLogo("IBM") },
    { company: "Microsoft", role: "AI Developer", logo: getLogo("Microsoft") },
    { company: "Jio", role: "Network Engineer", logo: getLogo("Jio") }
  ],

  Delhi: [
    { company: "HCL Technologies", role: "Software Engineer", logo: getLogo("HCL") },
    { company: "Accenture", role: "Consultant", logo: getLogo("Accenture") },
    { company: "Wipro", role: "Frontend Developer", logo: getLogo("Wipro") },
    { company: "Tech Mahindra", role: "Backend Developer", logo: getLogo("Tech Mahindra") },
    { company: "Genpact", role: "Process Associate", logo: getLogo("Genpact") },
    { company: "Infosys", role: "QA Analyst", logo: getLogo("Infosys") },
    { company: "Microsoft", role: "AI Engineer", logo: getLogo("Microsoft") },
    { company: "Adobe", role: "UX Designer", logo: getLogo("Adobe") },
    { company: "Google", role: "Cloud Engineer", logo: getLogo("Google") }
  ],

  Pune: [
    { company: "Persistent Systems", role: "Software Engineer", logo: getLogo("Persistent") },
    { company: "Infosys", role: "Backend Developer", logo: getLogo("Infosys") },
    { company: "Tech Mahindra", role: "Frontend Developer", logo: getLogo("Tech Mahindra") },
    { company: "Wipro", role: "QA Engineer", logo: getLogo("Wipro") },
    { company: "Accenture", role: "Cloud Engineer", logo: getLogo("Accenture") },
    { company: "Capgemini", role: "Data Engineer", logo: getLogo("Capgemini") },
    { company: "IBM", role: "Cyber Security", logo: getLogo("IBM") },
    { company: "Microsoft", role: "AI Developer", logo: getLogo("Microsoft") }
  ],

  Kolkata: [
    { company: "TCS", role: "Software Engineer", logo: getLogo("TCS") },
    { company: "Cognizant", role: "Backend Developer", logo: getLogo("Cognizant") },
    { company: "Wipro", role: "QA Engineer", logo: getLogo("Wipro") },
    { company: "Accenture", role: "Frontend Developer", logo: getLogo("Accenture") },
    { company: "HCL Technologies", role: "Testing Engineer", logo: getLogo("HCL") },
    { company: "Tech Mahindra", role: "Cloud Engineer", logo: getLogo("Tech Mahindra") },
    { company: "IBM", role: "System Engineer", logo: getLogo("IBM") },
    { company: "Oracle", role: "Database Admin", logo: getLogo("Oracle") }
  ],

  Ahmedabad: [
    { company: "TCS", role: "Software Engineer", logo: getLogo("TCS") },
    { company: "Radixweb", role: "Developer", logo: getLogo("Radixweb") },
    { company: "TatvaSoft", role: "QA Analyst", logo: getLogo("TatvaSoft") },
    { company: "Infosys", role: "Data Engineer", logo: getLogo("Infosys") },
    { company: "Wipro", role: "System Engineer", logo: getLogo("Wipro") },
    { company: "Capgemini", role: "Frontend Developer", logo: getLogo("Capgemini") },
    { company: "Tech Mahindra", role: "AI Engineer", logo: getLogo("Tech Mahindra") },
    { company: "IBM", role: "Cloud Engineer", logo: getLogo("IBM") },
    { company: "Cognizant", role: "Support Engineer", logo: getLogo("Cognizant") },
    { company: "Accenture", role: "Java Developer", logo: getLogo("Accenture") }
  ],

  Jaipur: [
    { company: "TCS", role: "Software Engineer", logo: getLogo("TCS") },
    { company: "Infosys", role: "Backend Developer", logo: getLogo("Infosys") },
    { company: "Wipro", role: "QA Engineer", logo: getLogo("Wipro") },
    { company: "Capgemini", role: "Frontend Developer", logo: getLogo("Capgemini") },
    { company: "HCL Technologies", role: "Testing Engineer", logo: getLogo("HCL") },
    { company: "Tech Mahindra", role: "Cloud Engineer", logo: getLogo("Tech Mahindra") },
    { company: "Genpact", role: "Process Associate", logo: getLogo("Genpact") },
    { company: "Accenture", role: "Java Developer", logo: getLogo("Accenture") }
  ],

  Lucknow: [
    { company: "HCL Technologies", role: "Software Engineer", logo: getLogo("HCL") },
    { company: "Wipro", role: "Backend Developer", logo: getLogo("Wipro") },
    { company: "Infosys", role: "QA Analyst", logo: getLogo("Infosys") },
    { company: "Tech Mahindra", role: "Frontend Developer", logo: getLogo("Tech Mahindra") },
    { company: "TCS", role: "AI Engineer", logo: getLogo("TCS") },
    { company: "Cognizant", role: "Data Engineer", logo: getLogo("Cognizant") },
    { company: "Genpact", role: "Support Engineer", logo: getLogo("Genpact") },
    { company: "Accenture", role: "Java Developer", logo: getLogo("Accenture") }
  ]
};

// ===== STATE =====
let appliedJobs = [];

// ===== RENDER JOBS =====
function renderJobs(city, searchTerm = "") {
  const jobListings = document.getElementById("job-listings");
  jobListings.innerHTML = "";

  if (!city || !jobsData[city]) {
    jobListings.innerHTML = "<p>Please select a city to see jobs.</p>";
    return;
  }

  const jobs = jobsData[city].filter(job =>
    job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (jobs.length === 0) {
    jobListings.innerHTML = "<p>No jobs found for your search.</p>";
    return;
  }

  jobs.forEach((job, index) => {
    const jobCard = document.createElement("div");
    jobCard.classList.add("job-card");
    jobCard.innerHTML = `
      <img src="${job.logo}" alt="${job.company} logo">
      <div class="job-info">
        <h3>${job.company}</h3>
        <p>Role: ${job.role}</p>
        <button onclick="applyJob('${city}', ${index})">Apply</button>
      </div>
    `;
    jobListings.appendChild(jobCard);
  });
}

// ===== APPLY JOB =====
function applyJob(city, jobIndex) {
  const job = jobsData[city][jobIndex];
  if (!appliedJobs.includes(job)) {
    appliedJobs.push(job);
    updateDashboard();
    alert(`You applied for ${job.role} at ${job.company}`);
  } else {
    alert("You already applied for this job.");
  }
}

// ===== UPDATE DASHBOARD =====
function updateDashboard() {
  const dashboard = document.getElementById("dashboard");
  dashboard.innerHTML = "<h2>Dashboard</h2>";

  if (appliedJobs.length === 0) {
    dashboard.innerHTML += "<p>No jobs applied yet.</p>";
    return;
  }

  appliedJobs.forEach(job => {
    const div = document.createElement("div");
    div.classList.add("job-card");
    div.innerHTML = `
      <img src="${job.logo}" alt="${job.company} logo">
      <div class="job-info">
        <h3>${job.company}</h3>
        <p>Role: ${job.role}</p>
      </div>
    `;
    dashboard.appendChild(div);
  });
}

// ===== EVENT LISTENERS =====
document.getElementById("citySelect").addEventListener("change", (e) => {
  renderJobs(e.target.value);
});

document.getElementById("searchBar").addEventListener("input", (e) => {
  const city = document.getElementById("citySelect").value;
  renderJobs(city, e.target.value);
});
