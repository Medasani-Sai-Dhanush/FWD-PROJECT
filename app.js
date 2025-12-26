/* =========================
   STORAGE KEYS
========================= */
const PROJECT_KEY = "projects";
const SUBMISSION_KEY = "submissions";

/* =========================
   ADMIN: CREATE PROJECT
========================= */
function createProject() {
  const title = document.getElementById("title").value;
  const group = document.getElementById("group").value;
  const deadline = document.getElementById("deadline").value;
  const milestones = document.getElementById("milestones").value;

  if (!title || !group || !deadline || !milestones) {
    alert("Please fill all fields");
    return;
  }

  const project = {
    title,
    group,
    deadline,
    milestones,
    progress: 0
  };

  const projects = JSON.parse(localStorage.getItem(PROJECT_KEY)) || [];
  projects.push(project);
  localStorage.setItem(PROJECT_KEY, JSON.stringify(projects));

  alert("Project created successfully");
  loadAdminProjects();
}

/* =========================
   ADMIN: LOAD PROJECTS
========================= */
function loadAdminProjects() {
  const list = document.getElementById("projectList");
  if (!list) return;

  list.innerHTML = "";
  const projects = JSON.parse(localStorage.getItem(PROJECT_KEY)) || [];

  if (projects.length === 0) {
    list.innerHTML = "<li>No projects assigned</li>";
    return;
  }

  projects.forEach((p, i) => {
    list.innerHTML += `
      <li>
        <b>${p.title}</b> (${p.group}) – 
        Deadline: ${p.deadline} – 
        Progress: ${p.progress}%
      </li>
    `;
  });
}

/* =========================
   ADMIN: DELETE ALL
========================= */
function deleteAllProjects() {
  if (!confirm("Are you sure you want to delete all projects?")) return;

  localStorage.removeItem(PROJECT_KEY);
  localStorage.removeItem(SUBMISSION_KEY);

  loadAdminProjects();
  loadSubmissions();

  alert("All projects deleted");
}

/* =========================
   STUDENT: LOAD PROJECT
========================= */
function loadStudentProject() {
  const projectInfo = document.getElementById("projectInfo");
  if (!projectInfo) return;

  const projects = JSON.parse(localStorage.getItem(PROJECT_KEY)) || [];

  if (projects.length === 0) {
    projectInfo.innerText = "No project assigned yet.";
    return;
  }

  const p = projects[0]; // demo: first project

  projectInfo.innerHTML = `
    <b>Title:</b> ${p.title}<br>
    <b>Group:</b> ${p.group}<br>
    <b>Deadline:</b> ${p.deadline}<br>
    <b>Milestones:</b> ${p.milestones}
  `;

  updateProgressBar(p.progress);
}

/* =========================
   STUDENT: TASKS
========================= */
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");

  if (!taskInput.value) {
    alert("Enter a task");
    return;
  }

  const li = document.createElement("li");
  li.textContent = taskInput.value;

  li.onclick = function () {
    li.style.textDecoration = "line-through";
    updateProgress();
  };

  taskList.appendChild(li);
  taskInput.value = "";
}

/* =========================
   STUDENT: PROGRESS
========================= */
function updateProgress() {
  const tasks = document.querySelectorAll("#taskList li");
  if (tasks.length === 0) return;

  let completed = 0;
  tasks.forEach(t => {
    if (t.style.textDecoration === "line-through") completed++;
  });

  const percent = Math.round((completed / tasks.length) * 100);
  updateProgressBar(percent);

  const projects = JSON.parse(localStorage.getItem(PROJECT_KEY)) || [];
  if (projects.length > 0) {
    projects[0].progress = percent;
    localStorage.setItem(PROJECT_KEY, JSON.stringify(projects));
  }
}

function updateProgressBar(value) {
  const bar = document.getElementById("progressBar");
  if (!bar) return;

  bar.style.width = value + "%";
  bar.innerText = value + "%";
}

/* =========================
   STUDENT: SUBMISSION
========================= */
function submitWork() {
  const text = document.getElementById("submission").value;
  if (!text) {
    alert("Please enter submission details");
    return;
  }

  const submissions = JSON.parse(localStorage.getItem(SUBMISSION_KEY)) || [];
  submissions.push({
    project: "Project 1",
    content: text,
    time: new Date().toLocaleString()
  });

  localStorage.setItem(SUBMISSION_KEY, JSON.stringify(submissions));
  alert("Project submitted successfully 🎉");
}

/* =========================
   ADMIN: VIEW SUBMISSIONS
========================= */
function loadSubmissions() {
  const box = document.getElementById("submissionList");
  if (!box) return;

  const submissions = JSON.parse(localStorage.getItem(SUBMISSION_KEY)) || [];
  box.innerHTML = "";

  if (submissions.length === 0) {
    box.innerHTML = "<p>No submissions yet</p>";
    return;
  }

  submissions.forEach(s => {
    box.innerHTML += `
      <div style="margin-bottom:10px;">
        <b>${s.project}</b><br>
        ${s.content}<br>
        <small>${s.time}</small>
      </div>
      <hr>
    `;
  });
}

/* =========================
   AUTO LOAD
========================= */
window.onload = function () {
  loadAdminProjects();
  loadSubmissions();
  loadStudentProject();
};
