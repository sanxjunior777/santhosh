/* ==========================================
   SANX PORTFOLIO
   Developed by SANTHOSH.R
   ========================================== */

// Change this PIN before publishing your website.
const ADMIN_PIN = "7958";
const STORAGE_KEY = "sanxPortfolioData";

const defaults = {
  name: "SANTHOSH",
  heroBio: "A curious mind creating digital experiences, editing stories and exploring technology.",
  aboutBio: "Hey! I'm Santhosh, also known as SANX. I'm a Computer Science Engineering student passionate about technology, creativity and solving problems.",
  education: "B.E. CSE · 2025–2029 · GIET",
  roles: [
    "WEB DEVELOPER",
    "VIDEO & PHOTO EDITOR",
    "FOOTBALLER",
    "ATHLETE",
    "DESIGNER",
    "FREELANCER"
  ],
  coding: ["C", "C++", "Java", "Python", "HTML", "CSS", "JavaScript"],
  editing: [
    "CapCut", "Alight Motion", "DaVinci Resolve",
    "Picsart", "Snapseed", "Lightroom"
  ],
  projects: [
    {
      name: "TASDONEX",
      category: "PRODUCTIVITY APPLICATION",
      description: "A task management and productivity application designed to organize tasks and improve daily productivity.",
      link: ""
    }
  ],
  events: [
    {
      place: "CHENNAI · SATHYABAMA",
      name: "Hack the Planet",
      description: "Participated in a 24-hour hackathon."
    },
    {
      place: "COIMBATORE · P.K. DAS UNIVERSITY",
      name: "24-Hour Hackathon",
      description: "Participated in a 24-hour hackathon experience."
    },
    {
      place: "MELVISHARAM · HAKEEM",
      name: "Technical Symposiums",
      description: "Participated in 3+ technical symposiums and a 12-hour mini hackathon."
    },
    {
      place: "RANIPET · ANNAI MIRA",
      name: "TECHNOBLITZ 2026",
      description: "WebArena achiever."
    }
  ],
  email: "santhoshrjd.689@gmail.com",
  instagram: "@sanxjr7",
  github: "santhoshxcodes",
  youtube: "@TheSanthoshUniverse",
  accent: "#a78bfa",
  heroImage: "",
  profileImage: "",
  extraImage: ""
};

let data = loadData();
let currentTab = "profile";

// Load saved portfolio information
function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...defaults, ...JSON.parse(saved) } : structuredClone(defaults);
  } catch (error) {
    console.error("Could not load portfolio data:", error);
    return structuredClone(defaults);
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    alert("Storage is full. Try using smaller images.");
    console.error(error);
    return false;
  }
}

// Safe HTML output
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// Image selection: use uploaded image or default local file
function imageSource(uploaded, fallback) {
  return uploaded || fallback;
}

// ==========================================
// LOADER - EXACT 3 SECOND DISPLAY
// ==========================================

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loaderScreen").classList.add("hide");
    document.body.style.overflow = "auto";
  }, 3000);
});

// ==========================================
// HERO ROLE ANIMATION
// ==========================================

let roleIndex = 0;

function changeRole() {
  const role = document.getElementById("roleText");
  if (!role || !data.roles.length) return;

  role.classList.add("fade");

  setTimeout(() => {
    roleIndex = (roleIndex + 1) % data.roles.length;
    role.textContent = data.roles[roleIndex];
    role.classList.remove("fade");
  }, 220);
}

setInterval(changeRole, 1700);

// ==========================================
// PORTFOLIO RENDERING
// ==========================================

function renderPortfolio() {
  document.documentElement.style.setProperty("--accent", data.accent);

  document.getElementById("heroName").innerHTML =
    `${escapeHTML(data.name)}<span>.</span>`;

  document.getElementById("heroBio").textContent = data.heroBio;
  document.getElementById("aboutBio").textContent = data.aboutBio;
  document.getElementById("educationText").textContent = data.education;

  document.getElementById("emailLink").textContent =
    data.email + " ↗";
  document.getElementById("emailLink").href =
    "mailto:" + data.email;

  // Hero background
  const hero = document.querySelector(".hero");
  const heroBackground = data.heroImage
    ? `url("${data.heroImage}")`
    : 'url("santhoshbg.jpeg")';

  hero.style.backgroundImage = heroBackground;
  hero.style.backgroundSize = "cover";
  hero.style.backgroundPosition = "center";

  // About photographs
  document.querySelector(".main-photo").src =
    imageSource(data.profileImage, "santhoshpark.jpeg");

  document.querySelector(".secondary-photo").src =
    imageSource(data.extraImage, "santhoshpose.jpeg");

  // Animated roles
  roleIndex = 0;
  document.getElementById("roleText").textContent =
    data.roles[0] || "CREATOR";

  // Coding skills
  document.getElementById("codingSkills").innerHTML =
    data.coding.map(skill =>
      `<span>${escapeHTML(skill)}</span>`
    ).join("");

  // Editing skills
  document.getElementById("editingSkills").innerHTML =
    data.editing.map(skill =>
      `<span>${escapeHTML(skill)}</span>`
    ).join("");

  renderProjects();
  renderEvents();
  renderSocials();

  document.getElementById("year").textContent =
    new Date().getFullYear();
}

// ==========================================
// PROJECT CARDS
// ==========================================

function renderProjects() {
  const container = document.getElementById("projectList");

  container.innerHTML = data.projects.map((project, index) => {
    const link = safeLink(project.link);

    return `
      <article class="project-card reveal visible">
        <div class="project-top">
          <span>PROJECT 0${index + 1}</span>
          <span>↗</span>
        </div>
        <div>
          <span class="eyebrow">${escapeHTML(project.category)}</span>
          <h3>${escapeHTML(project.name)}</h3>
          <p>${escapeHTML(project.description)}</p>
          ${link
            ? `<a class="project-link" href="${link}" target="_blank" rel="noopener noreferrer">VIEW PROJECT ↗</a>`
            : `<span class="project-link">PERSONAL PROJECT</span>`
          }
        </div>
      </article>
    `;
  }).join("");
}

// Only allow safe web URLs for external links
function safeLink(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol)
      ? escapeHTML(url.href)
      : "";
  } catch {
    return "";
  }
}

// ==========================================
// ACHIEVEMENT TIMELINE
// ==========================================

function renderEvents() {
  document.getElementById("achievementList").innerHTML =
    data.events.map(event => `
      <article class="timeline-item reveal visible">
        <span>${escapeHTML(event.place)}</span>
        <h3>${escapeHTML(event.name)}</h3>
        <p>${escapeHTML(event.description)}</p>
      </article>
    `).join("");
}

// ==========================================
// SOCIAL LINKS
// ==========================================

function renderSocials() {
  const links = [
    {
      name: "INSTAGRAM",
      url: "https://instagram.com/" +
        data.instagram.replace(/^@/, "")
    },
    {
      name: "GITHUB",
      url: "https://github.com/" +
        data.github.replace(/^@/, "")
    },
    {
      name: "YOUTUBE",
      url: "https://youtube.com/" +
        data.youtube.replace(/^@/, "")
    }
  ];

  document.getElementById("socialLinks").innerHTML =
    links.map(item => `
      <a href="${escapeHTML(item.url)}"
         target="_blank"
         rel="noopener noreferrer">
         ${item.name} ↗
      </a>
    `).join("");
}

// ==========================================
// MOBILE NAVIGATION
// ==========================================

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("show");
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("show");
  });
});

// ==========================================
// SCROLL REVEAL
// ==========================================

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

function observeReveals() {
  document.querySelectorAll(".reveal:not(.visible)").forEach(element => {
    observer.observe(element);
  });
}

// ==========================================
// ADMIN DASHBOARD
// ==========================================

const modal = document.getElementById("adminModal");
const loginArea = document.getElementById("adminLogin");
const dashboard = document.getElementById("adminDashboard");

document.getElementById("adminOpen").onclick = () => {
  modal.classList.add("open");
};

document.getElementById("adminClose").onclick = () => {
  modal.classList.remove("open");
};

modal.addEventListener("click", event => {
  if (event.target === modal) modal.classList.remove("open");
});

// Admin PIN
document.getElementById("loginBtn").onclick = () => {
  const entered = document.getElementById("adminPin").value;

  if (entered === ADMIN_PIN) {
    loginArea.hidden = true;
    dashboard.hidden = false;
    renderAdminFields();
  } else {
    document.getElementById("loginError").textContent =
      "Incorrect PIN. Please try again.";
  }
};

document.getElementById("adminPin").addEventListener("keydown", event => {
  if (event.key === "Enter") {
    document.getElementById("loginBtn").click();
  }
});

document.getElementById("logoutBtn").onclick = () => {
  dashboard.hidden = true;
  loginArea.hidden = false;
  document.getElementById("adminPin").value = "";
};

// Admin tabs
document.querySelectorAll(".admin-tabs button").forEach(button => {
  button.addEventListener("click", () => {
    currentTab = button.dataset.tab;

    document.querySelectorAll(".admin-tabs button").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderAdminFields();
  });
});

// ==========================================
// ADMIN FORM FIELD GENERATOR
// ==========================================

function inputField(label, key, value, type = "text") {
  return `
    <div class="admin-field">
      <label>${escapeHTML(label)}</label>
      <input type="${type}" data-key="${key}"
        value="${escapeHTML(value)}">
    </div>
  `;
}

function textField(label, key, value, hint = "") {
  return `
    <div class="admin-field">
      <label>${escapeHTML(label)}</label>
      <textarea data-key="${key}">${escapeHTML(value)}</textarea>
      ${hint ? `<small>${escapeHTML(hint)}</small>` : ""}
    </div>
  `;
}

function imageField(label, key, fallback) {
  const current = data[key];

  return `
    <div class="admin-field">
      <label>${escapeHTML(label)}</label>
      <img class="image-preview"
        src="${current || fallback}"
        alt="${escapeHTML(label)} preview">
      <input type="file" data-image="${key}" accept="image/*">
      <small>Select an image to replace the current one.</small>
    </div>
  `;
}

function renderAdminFields() {
  const area = document.getElementById("adminFields");

  if (currentTab === "profile") {
    area.innerHTML = `
      <h3>Profile settings</h3>
      ${inputField("Your display name", "name", data.name)}
      ${textField("Hero description", "heroBio", data.heroBio)}
      ${textField("About me description", "aboutBio", data.aboutBio)}
      ${inputField("Education line", "education", data.education)}
      ${textField("Animated roles (one per line)", "roles", data.roles.join("\n"))}
      ${imageField("Hero background", "heroImage", "santhoshbg.jpeg")}
      ${imageField("Profile photograph", "profileImage", "santhoshpark.jpeg")}
      ${imageField("Additional photograph", "extraImage", "santhoshpose.jpeg")}
    `;
  }

  if (currentTab === "skills") {
    area.innerHTML = `
      <h3>Skills management</h3>
      ${textField("Coding skills (one per line)", "coding", data.coding.join("\n"))}
      ${textField("Editing skills (one per line)", "editing", data.editing.join("\n"))}
    `;
  }

  if (currentTab === "projects") {
    area.innerHTML = `
      <h3>Project management</h3>
      <p style="color:#999;font-size:12px;margin:10px 0 20px">
        Edit one project per block. Use | to separate fields.
      </p>
      ${textField(
        "Projects: Name | Category | Description | URL",
        "projects",
        data.projects.map(p =>
          [p.name, p.category, p.description, p.link].join(" | ")
        ).join("\n\n"),
        "Add another project by adding a blank line and another block."
      )}
    `;
  }

  if (currentTab === "events") {
    area.innerHTML = `
      <h3>Achievements and events</h3>
      ${textField(
        "Events: Location | Event name | Description",
        "events",
        data.events.map(e =>
          [e.place, e.name, e.description].join(" | ")
        ).join("\n\n"),
        "One event per block. Separate each event with a blank line."
      )}
    `;
  }

  if (currentTab === "contact") {
    area.innerHTML = `
      <h3>Contact information</h3>
      ${inputField("Email address", "email", data.email, "email")}
      ${inputField("Instagram username", "instagram", data.instagram)}
      ${inputField("GitHub username", "github", data.github)}
      ${inputField("YouTube channel handle", "youtube", data.youtube)}
    `;
  }

  if (currentTab === "appearance") {
    area.innerHTML = `
      <h3>Appearance settings</h3>
      ${inputField("Accent color", "accent", data.accent, "color")}
      <div class="admin-field">
        <label>Preview color</label>
        <input type="color" id="colorPicker" value="${escapeHTML(data.accent)}">
      </div>
    `;

    const picker = document.getElementById("colorPicker");
    picker.addEventListener("input", () => {
      document.querySelector('[data-key="accent"]').value = picker.value;
    });
  }
}

// ==========================================
// SAVE ADMIN CHANGES
// ==========================================

function parseBlocks(value, count) {
  return value.split(/\n\s*\n/)
    .map(block => block.trim())
    .filter(Boolean)
    .map(block => {
      const fields = block.split("|").map(x => x.trim());
      return count === 4
        ? {
            name: fields[0] || "",
            category: fields[1] || "",
            description: fields[2] || "",
            link: fields[3] || ""
          }
        : {
            place: fields[0] || "",
            name: fields[1] || "",
            description: fields[2] || ""
          };
    });
}

document.getElementById("adminForm").addEventListener("submit", async event => {
  event.preventDefault();

  const form = document.getElementById("adminFields");
  const fields = form.querySelectorAll("[data-key]");
  const imageInputs = [...form.querySelectorAll("[data-image]")];

  const previous = { ...data };

  fields.forEach(field => {
    const key = field.dataset.key;
    const value = field.value.trim();

    if (key === "roles" || key === "coding" || key === "editing") {
      data[key] = value.split("\n").map(x => x.trim()).filter(Boolean);
    } else if (key === "projects") {
      data.projects = parseBlocks(value, 4);
    } else if (key === "events") {
      data.events = parseBlocks(value, 3);
    } else {
      data[key] = value;
    }
  });

  // Convert selected photos into local data URLs.
  for (const input of imageInputs) {
    const file = input.files[0];
    if (!file) continue;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      data = previous;
      return;
    }

    if (file.size > 1.5 * 1024 * 1024) {
      alert("Please choose an image under 1.5 MB to fit browser storage.");
      data = previous;
      return;
    }

    data[input.dataset.image] = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  if (!persist()) {
    data = previous;
    return;
  }

  renderPortfolio();
  renderAdminFields();
  observeReveals();

  document.getElementById("saveMessage").textContent =
    "✓ Your portfolio changes have been saved!";
});

// ==========================================
// RESET TO DEFAULT CONTENT
// ==========================================

document.getElementById("resetBtn").onclick = () => {
  if (!confirm("Reset all portfolio content to the original defaults?")) return;

  data = structuredClone(defaults);

  if (!persist()) return;

  renderPortfolio();
  renderAdminFields();
  observeReveals();

  document.getElementById("saveMessage").textContent =
    "Portfolio restored to defaults.";
};

// ==========================================
// START APPLICATION
// ==========================================

document.body.style.overflow = "hidden";

renderPortfolio();
observeReveals();