// 1. Ultra-Realistic 3D WebGL Background (Three.js)
function initThreeBackground() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Floating Golden 3D Structure (Icosahedron)
  const coreGeo = new THREE.IcosahedronGeometry(7, 1);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0xd4af37,
    wireframe: true,
    transparent: true,
    opacity: 0.25
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.position.set(14, 4, -8);
  scene.add(coreMesh);

  // Secondary Golden 3D Torus Knot
  const knotGeo = new THREE.TorusKnotGeometry(4.5, 1.2, 80, 12);
  const knotMat = new THREE.MeshBasicMaterial({
    color: 0xb4860b,
    wireframe: true,
    transparent: true,
    opacity: 0.16
  });
  const knotMesh = new THREE.Mesh(knotGeo, knotMat);
  knotMesh.position.set(-16, -6, -10);
  scene.add(knotMesh);

  // Golden Meteoroids with Glowing Tails
  const meteors = [];
  for (let i = 0; i < 12; i++) {
    const group = new THREE.Group();
    const headGeo = new THREE.OctahedronGeometry(0.42, 0);
    const headMat = new THREE.MeshBasicMaterial({ color: 0xd4af37 });
    const head = new THREE.Mesh(headGeo, headMat);

    const tailGeo = new THREE.ConeGeometry(0.28, 4.5, 8);
    tailGeo.rotateZ(Math.PI / 2);
    tailGeo.translate(-2.25, 0, 0);
    const tailMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.45
    });
    const tail = new THREE.Mesh(tailGeo, tailMat);

    group.add(head);
    group.add(tail);
    group.position.set(
      (Math.random() - 0.5) * 60,
      (Math.random() - 0.5) * 40,
      -5 - Math.random() * 15
    );
    group.rotation.z = -0.35;
    group.userData.speed = 0.08 + Math.random() * 0.12;
    scene.add(group);
    meteors.push(group);
  }

  // Subtle Golden Dust Particles
  const particleCount = 450;
  const posArray = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 90;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
  const particleMat = new THREE.PointsMaterial({
    size: 0.2,
    color: 0xd4af37,
    transparent: true,
    opacity: 0.45
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate() {
    requestAnimationFrame(animate);
    coreMesh.rotation.x += 0.002;
    coreMesh.rotation.y += 0.003;
    knotMesh.rotation.x -= 0.002;
    knotMesh.rotation.y += 0.0025;
    particles.rotation.y += 0.0005;

    meteors.forEach((m) => {
      m.position.x += m.userData.speed;
      m.position.y -= m.userData.speed * 0.36;
      if (m.position.x > 35 || m.position.y < -25) {
        m.position.x = -35;
        m.position.y = 10 + Math.random() * 20;
      }
    });

    camera.position.x += (mouseX * 2.5 - camera.position.x) * 0.03;
    camera.position.y += (-mouseY * 2.5 - camera.position.y) * 0.03;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }
  animate();
}

// 2. 3D Tilt & Cursor Job Tooltip
const tooltip = document.getElementById("cursor-tooltip");
const tooltipTitle = document.getElementById("tooltip-title");
const tooltipJob = document.getElementById("tooltip-job");

function attach3DTilt(card, tool) {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;

    if (tool) {
      tooltipTitle.textContent = tool.name;
      tooltipJob.textContent = tool.job;
      tooltip.classList.remove("hidden");
      tooltip.style.left = `${Math.min(e.clientX + 18, window.innerWidth - 300)}px`;
      tooltip.style.top = `${Math.min(e.clientY + 18, window.innerHeight - 130)}px`;
    }
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    tooltip.classList.add("hidden");
  });
}

// 3. Render Cards
function createToolCard(tool, isUltra = false) {
  const card = document.createElement("div");
  card.className = `tilt-card ${isUltra ? "ultra-card" : ""}`;
  card.innerHTML = `
    <div class="card-3d-inner">
      <div class="card-top">
        <div class="tool-icon">${tool.icon}</div>
        <span class="price-badge">${tool.price}</span>
      </div>
      <span class="card-category">${tool.category}</span>
      <h3 class="card-title">${tool.name}</h3>
      <p class="card-desc">${tool.job}</p>
      <p class="card-howto" style="font-size:0.8rem;color:#9a7109;background:rgba(212,175,55,0.1);padding:0.45rem 0.65rem;border-radius:10px;margin-bottom:0.9rem;">
        <strong>How to use:</strong> ${tool.steps && tool.steps[0] ? tool.steps[0] : "Open the link and follow the prompt."}
      </p>
      <div class="card-footer">
        <span>Click for Guide</span>
        <span>Open ↗</span>
      </div>
    </div>
  `;
  attach3DTilt(card, tool);
  card.addEventListener("click", () => openModal(tool));
  return card;
}

function renderTopFive() {
  const grid = document.getElementById("top-five-grid");
  grid.innerHTML = "";
  TOP_FIVE_TOOLS.forEach((tool) => grid.appendChild(createToolCard(tool, true)));
}

let activeCategory = "All";
let searchQuery = "";

function renderCategories() {
  const container = document.getElementById("category-filters");
  const categories = ["All", ...new Set(ALL_TOOLS.map((t) => t.category))];
  container.innerHTML = "";
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = `filter-btn ${cat === activeCategory ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderCategories();
      renderAllTools();
    });
    container.appendChild(btn);
  });
}

function renderAllTools() {
  const grid = document.getElementById("tools-grid");
  const noResults = document.getElementById("no-results");
  const countEl = document.getElementById("tool-count");

  const filtered = ALL_TOOLS.filter((tool) => {
    return activeCategory === "All" || tool.category === activeCategory;
  });

  grid.innerHTML = "";
  countEl.textContent = filtered.length;
  noResults.classList.add("hidden");

  if (activeCategory === "All") {
    grid.style.display = "block";
    const categories = [...new Set(ALL_TOOLS.map((t) => t.category))].sort();
    categories.forEach((cat) => {
      const catTools = filtered
        .filter((t) => t.category === cat)
        .sort((a, b) => a.name.localeCompare(b.name));
      const section = document.createElement("div");
      section.style.marginBottom = "3rem";
      section.innerHTML = `
        <h3 style="font-family:'Playfair Display',serif;font-size:1.55rem;margin-bottom:1.1rem;color:#b4860b;border-bottom:1px solid rgba(212,175,55,0.28);padding-bottom:0.45rem;">
          ${cat} <span style="font-size:0.9rem;color:#52525b;font-family:'Plus Jakarta Sans',sans-serif;">(${catTools.length} tools)</span>
        </h3>
      `;
      const catGrid = document.createElement("div");
      catGrid.className = "tools-grid";
      catTools.forEach((tool) => catGrid.appendChild(createToolCard(tool, false)));
      section.appendChild(catGrid);
      grid.appendChild(section);
    });
  } else {
    grid.style.display = "grid";
    filtered
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name))
      .forEach((tool) => grid.appendChild(createToolCard(tool, false)));
  }
  if (typeof observeCards === "function") observeCards();
}

// 4. Modal
const modal = document.getElementById("tool-modal");
function openModal(tool) {
  document.getElementById("modal-icon").textContent = tool.icon;
  document.getElementById("modal-category").textContent = tool.category;
  document.getElementById("modal-title").textContent = tool.name;
  document.getElementById("modal-price").textContent = tool.price;
  document.getElementById("modal-job").textContent = tool.job;
  document.getElementById("modal-link").href = tool.url;

  const stepsEl = document.getElementById("modal-steps");
  stepsEl.innerHTML = "";
  tool.steps.forEach((s) => {
    const li = document.createElement("li");
    li.textContent = s;
    stepsEl.appendChild(li);
  });

  modal.classList.remove("hidden");
}

document.getElementById("modal-close").addEventListener("click", () => modal.classList.add("hidden"));
document.getElementById("modal-backdrop").addEventListener("click", () => modal.classList.add("hidden"));

// 5. Search removed — category-wise browsing active

// 6. YouTube Helper
const ytInput = document.getElementById("yt-link-input");
const ytStatus = document.getElementById("yt-status");

document.getElementById("yt-download-btn").addEventListener("click", () => {
  const url = ytInput.value.trim();
  if (!url) {
    ytStatus.textContent = "Please paste a YouTube link first, then click Open Free Downloader.";
    return;
  }
  navigator.clipboard?.writeText(url).catch(() => {});
  ytStatus.textContent = "Link copied! Paste it into Cobalt.tools (opening in a new tab).";
  window.open("https://cobalt.tools", "_blank", "noopener,noreferrer");
});

document.getElementById("yt-summary-btn").addEventListener("click", () => {
  const url = ytInput.value.trim();
  if (!url) {
    ytStatus.textContent = "Please paste a YouTube link first.";
    return;
  }
  navigator.clipboard?.writeText(`Summarize this YouTube video: ${url}`).catch(() => {});
  ytStatus.textContent = "Prompt copied! Paste it into Google Gemini (opening in a new tab).";
  window.open("https://gemini.google.com", "_blank", "noopener,noreferrer");
});

// 8. Smooth Scroll Reveal Effect (initialized before first render)
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        entry.target.classList.remove("reveal-pending");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

function observeCards() {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.classList.add("reveal-pending");
    revealObserver.observe(card);
  });
}

// Init
initThreeBackground();
renderTopFive();
renderCategories();
renderAllTools();


// 7. Student Guides & GitHub Integration Page
const STUDENT_GUIDES = [
  {
    id: "guide-github",
    name: "GitHub (Upload Your Project)",
    icon: "🐙",
    category: "Code & Hosting",
    price: "100% FREE",
    job: "Step-by-step guide to upload your school/college code project to GitHub.",
    url: "https://github.com",
    steps: [
      "Create a free account at github.com and click the '+' icon -> 'New repository'.",
      "Name your project (e.g., my-ai-website), keep it Public, and click 'Create repository'.",
      "Click 'uploading an existing file', drag and drop your project folder/files (like index.html), and click 'Commit changes'.",
      "To host it free: go to Settings -> Pages -> select 'main' branch -> Save. Your live link will appear in 1 minute!"
    ]
  },
  {
    id: "guide-vercel",
    name: "Vercel (Host Any Website Free)",
    icon: "▲",
    category: "Free Hosting",
    price: "100% FREE",
    job: "Deploy your GitHub project or HTML/React site to a live URL in 30 seconds.",
    url: "https://vercel.com",
    steps: [
      "Go to vercel.com and click 'Sign Up' -> 'Continue with GitHub'.",
      "Click 'Add New...' -> 'Project' and import your GitHub repository.",
      "Click 'Deploy'. Vercel gives you a free live .vercel.app link automatically."
    ]
  },
  {
    id: "guide-youtube",
    name: "YouTube + Cobalt (Download & Embed)",
    icon: "🎬",
    category: "Video Integration",
    price: "100% FREE",
    job: "Download YouTube videos for class presentations or embed them in your website.",
    url: "https://cobalt.tools",
    steps: [
      "Copy any YouTube video URL.",
      "To download MP4/MP3: paste the URL into cobalt.tools and click '>>'.",
      "To embed in your website: on YouTube click Share -> Embed -> copy the <iframe> code and paste it into your HTML."
    ]
  },
  {
    id: "guide-replit",
    name: "Replit (Run Code Online)",
    icon: "💻",
    category: "Online Coding",
    price: "FREE TIER",
    job: "Run Python, HTML, or Node.js projects in your browser without installing anything.",
    url: "https://replit.com",
    steps: [
      "Sign in free at replit.com and click '+ Create Repl'.",
      "Pick a template (Python or HTML, CSS, JS) and paste your code.",
      "Click the green 'Run' button at the top to see your project live."
    ]
  },
  {
    id: "guide-huggingface",
    name: "Hugging Face Spaces (Host AI Apps)",
    icon: "🤗",
    category: "AI Hosting",
    price: "100% FREE",
    job: "Host Python AI demos (Gradio/Streamlit) for free with a shareable link.",
    url: "https://huggingface.co/spaces",
    steps: [
      "Create a free account at huggingface.co and click 'Spaces' -> 'Create new Space'.",
      "Choose Gradio or Static HTML, then upload your app.py or index.html.",
      "Your AI app builds automatically and gives you a free public link."
    ]
  },
  {
    id: "guide-canva",
    name: "Canva (Embed Designs & Slides)",
    icon: "🎨",
    category: "Design Integration",
    price: "FREE TIER",
    job: "Create presentations or posters and share or embed them in any project.",
    url: "https://www.canva.com",
    steps: [
      "Design your slide deck or poster on canva.com.",
      "Click 'Share' -> 'More' -> 'Embed' (or Download as PDF/PNG).",
      "Paste the embed link into Notion, Google Sites, or your HTML page."
    ]
  },
  {
    id: "guide-wallpaper",
    name: "Change Wallpaper (Windows & Mac)",
    icon: "🖼️",
    category: "Laptop Basics",
    price: "100% FREE",
    job: "Step-by-step guide to change your desktop background on Windows or Apple Mac.",
    url: "https://support.microsoft.com/en-us/windows",
    steps: [
      "Windows: Right-click any empty spot on your desktop -> click 'Personalize' -> 'Background' -> pick a photo or 'Browse photos'.",
      "Mac (Apple): Click the Apple logo (top-left) -> 'System Settings' -> 'Wallpaper' -> choose any image or 'Add Photo'."
    ]
  },
  {
    id: "guide-screenshare",
    name: "Screen Share to Classroom Board",
    icon: "📺",
    category: "Classroom & Casting",
    price: "100% FREE",
    job: "Connect your Windows laptop, Mac, or phone to a big classroom smart/sensor board.",
    url: "https://support.microsoft.com/en-us/windows",
    steps: [
      "With HDMI cable: Plug HDMI into your laptop and the board; press Win + P (Windows) and pick 'Duplicate'.",
      "Wireless (Windows): Press Win + K, then select your classroom board name.",
      "Mac/iPhone: Open Control Center -> click 'Screen Mirroring' -> select the board."
    ]
  },
  {
    id: "guide-bluetooth",
    name: "Turn On & Connect Bluetooth",
    icon: "🎧",
    category: "Laptop Basics",
    price: "100% FREE",
    job: "Pair headphones, speakers, or phones to your Windows laptop or Mac.",
    url: "https://support.microsoft.com/en-us/windows",
    steps: [
      "Windows: Click the Wi-Fi/Sound area (bottom-right) -> click Bluetooth to turn it on -> 'Add device' -> select your headphones/phone.",
      "Mac: Click Apple logo -> 'System Settings' -> 'Bluetooth' -> turn it on and click 'Connect' next to your device."
    ]
  },
  {
    id: "guide-apps",
    name: "Download & Install Apps Safely",
    icon: "⬇️",
    category: "Laptop Basics",
    price: "100% FREE",
    job: "Install safe apps on Windows or Mac without viruses or adware.",
    url: "https://apps.microsoft.com",
    steps: [
      "Windows: Open 'Microsoft Store' from the Start menu, search for the app, and click 'Get'. Or download from the official website (.exe).",
      "Mac: Open the 'App Store' or download the .dmg file from the official site and drag the app into 'Applications'."
    ]
  },
  {
    id: "guide-shortcuts",
    name: "Essential Laptop Shortcuts",
    icon: "⌨️",
    category: "Productivity",
    price: "100% FREE",
    job: "Use your laptop faster with must-know keyboard shortcuts for students.",
    url: "https://support.microsoft.com/en-us/windows",
    steps: [
      "Copy & Paste: Ctrl + C / Ctrl + V (Windows) or Cmd + C / Cmd + V (Mac).",
      "Screenshot: Win + Shift + S (Windows) or Cmd + Shift + 4 (Mac).",
      "Switch Apps Fast: Alt + Tab (Windows) or Cmd + Tab (Mac)."
    ]
  },
  {
    id: "guide-phone-pc",
    name: "Connect Phone to Laptop",
    icon: "📱",
    category: "Phone & PC",
    price: "100% FREE",
    job: "Share photos, files, and screens between your Android/iPhone and laptop.",
    url: "https://pairdrop.net",
    steps: [
      "Fastest wireless way (any phone + any laptop): Open pairdrop.net on both devices on the same Wi-Fi and tap to send files.",
      "Windows + Android: Open 'Phone Link' on Windows and scan the QR code.",
      "iPhone + Mac: Turn on Wi-Fi & Bluetooth on both and use AirDrop."
    ]
  }
];

function switchView(view) {
  const mainEl = document.querySelector("main.container");
  const guidesEl = document.getElementById("guides-view");
  if (view === "guides") {
    mainEl.classList.add("hidden");
    guidesEl.classList.remove("hidden");
    guidesEl.querySelectorAll(".tilt-card").forEach((c) => {
      c.classList.remove("reveal-pending");
      c.classList.add("revealed");
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    guidesEl.classList.add("hidden");
    mainEl.classList.remove("hidden");
  }
}

function renderGuides() {
  const grid = document.getElementById("guides-grid");
  if (!grid) return;
  grid.innerHTML = "";
  STUDENT_GUIDES.forEach((guide) => grid.appendChild(createToolCard(guide, true)));
}

document.querySelectorAll(".nav-tab-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetHref = link.getAttribute("href");
    switchView(link.dataset.view);
    if (targetHref === "#top-five" || targetHref === "#youtube-helper" || targetHref === "#all-tools") {
      document.querySelector(targetHref)?.scrollIntoView({ behavior: "smooth" });
      if (targetHref === "#youtube-helper") {
        document.getElementById("yt-link-input")?.focus();
      }
    }
  });
});

document.getElementById("open-guides-top")?.addEventListener("click", () => switchView("guides"));
document.getElementById("open-guides-bottom")?.addEventListener("click", () => switchView("guides"));
document.getElementById("back-to-tools")?.addEventListener("click", () => switchView("home"));

renderGuides();


// Scroll observer already initialized above
