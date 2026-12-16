const SUBJECT_DETAILS = {
  java: {
    themeClass: "theme-java",
    category: "Programming",
    title: "Java",
    subtitle: "Object-Oriented Programming & JVM",
    description:
      "Java teaches clean object-oriented architecture, strong static typing, and platform-independent execution on the Java Virtual Machine (JVM), forming a cornerstone for enterprise backends and Android systems.",
    outcomes: [
      "Design modular software using encapsulation, inheritance, polymorphism, and abstraction.",
      "Understand how bytecode, classloaders, heap/stack memory, and garbage collection work on the JVM.",
      "Choose the right Collections Framework structures (List, Set, Map) and write type-safe generics.",
      "Handle runtime errors cleanly with checked/unchecked exceptions and try-with-resources.",
      "Build concurrent programs using threads, executors, and synchronization primitives."
    ]
  },
  ddco: {
    themeClass: "theme-ddco",
    category: "Hardware & Systems",
    title: "DDCO",
    subtitle: "Digital Design & Computer Organization",
    description:
      "Digital Design and Computer Organization bridges Boolean algebra and real processor hardware—explaining how transistors and logic gates combine to decode instructions, execute arithmetic, and manage memory.",
    outcomes: [
      "Simplify Boolean expressions using Karnaugh maps and build combinational circuits (muxes, adders, decoders).",
      "Design sequential logic using latches, flip-flops, registers, counters, and finite state machines.",
      "Understand binary arithmetic, ALU design, control units, and datapath execution cycles.",
      "Explain Instruction Set Architecture (ISA), addressing modes, and instruction pipelining hazards.",
      "Analyze cache mapping, memory hierarchy, and I/O interfacing for system performance."
    ]
  },
  ds: {
    themeClass: "theme-ds",
    category: "Programming",
    title: "Data Structures (DS)",
    subtitle: "Efficient Storage & Algorithmic Thinking",
    description:
      "Data Structures focuses on how information is organized in memory so programs can search, insert, traverse, and scale efficiently—forming the backbone of technical interviews and high-performance software.",
    outcomes: [
      "Evaluate algorithm efficiency using Big-O time and space complexity analysis.",
      "Implement linear structures—arrays, linked lists, stacks, and queues—and know their trade-offs.",
      "Solve hierarchical and network problems using binary trees, BSTs, heaps, and graph traversals (BFS/DFS).",
      "Design fast O(1) average-time lookups using hash tables and collision-resolution strategies.",
      "Apply recursion and core algorithmic patterns to real-world optimization problems."
    ]
  },
  os: {
    themeClass: "theme-os",
    category: "Hardware & Systems",
    title: "Operating Systems (OS)",
    subtitle: "Resource Management & Kernel Architecture",
    description:
      "Operating Systems explains the core software layer between applications and hardware—how the kernel shares CPU time, isolates memory across processes, prevents deadlocks, and persists data on disk.",
    outcomes: [
      "Distinguish processes and threads, context switching, and CPU scheduling algorithms (FCFS, SJF, Round Robin).",
      "Prevent race conditions using mutexes, semaphores, and monitors in concurrent programs.",
      "Understand deadlock conditions and strategies for prevention, avoidance, and recovery.",
      "Explain virtual memory, paging, segmentation, TLBs, and page replacement algorithms.",
      "Navigate file system structures, disk scheduling, and system call interfaces."
    ]
  },
  git: {
    themeClass: "theme-git",
    category: "Dev Tools",
    title: "Git",
    subtitle: "Distributed Version Control & Collaboration",
    description:
      "Git is the industry standard for tracking source code history and collaborating safely—allowing developers to experiment on isolated branches, review changes, and ship reliable software together.",
    outcomes: [
      "Initialize repositories, stage changes selectively, and write clear, atomic commit histories.",
      "Create, switch, and manage feature branches without disrupting stable mainlines.",
      "Integrate code using fast-forward merges, three-way merges, and interactive rebasing.",
      "Diagnose and resolve merge conflicts confidently while preserving intended changes.",
      "Collaborate via remotes, pull requests, code reviews, tags, and bisecting regressions."
    ]
  }
};

// Category filtering + keyword search
const filterButtons = document.querySelectorAll(".filter-btn");
const subjectCards = document.querySelectorAll(".subject-card");
const searchInput = document.getElementById("subject-search");
const emptyState = document.getElementById("empty-state");

let activeCategory = "all";

function applyFilters() {
  const query = (searchInput?.value || "").trim().toLowerCase();
  let visibleCount = 0;

  subjectCards.forEach((card) => {
    const categoryMatch = activeCategory === "all" || card.dataset.category === activeCategory;
    const textContent = card.textContent.toLowerCase();
    const searchMatch = !query || textContent.includes(query);
    const shouldShow = categoryMatch && searchMatch;

    card.classList.toggle("is-hidden", !shouldShow);
    if (shouldShow) {
      visibleCount += 1;
    }
  });

  if (emptyState) {
    emptyState.hidden = visibleCount > 0;
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter || "all";

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    applyFilters();
  });
});

searchInput?.addEventListener("input", applyFilters);

// Subject Details Modal ("View Key Outcomes")
const modal = document.getElementById("subject-modal");
const modalCard = modal?.querySelector(".modal-card");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalSubtitle = document.getElementById("modal-subtitle");
const modalDescription = document.getElementById("modal-description");
const modalOutcomesList = document.getElementById("modal-outcomes-list");
const modalCloseBtn = document.getElementById("modal-close");
const subjectButtons = document.querySelectorAll("[data-open-subject]");

let lastFocusedElement = null;
const THEME_CLASSES = ["theme-java", "theme-ddco", "theme-ds", "theme-os", "theme-git"];

function openSubjectModal(subjectKey, triggerEl) {
  const data = SUBJECT_DETAILS[subjectKey];
  if (!data || !modal || !modalCard) return;

  lastFocusedElement = triggerEl || document.activeElement;

  modalCard.classList.remove(...THEME_CLASSES);
  modalCard.classList.add(data.themeClass);

  if (modalCategory) modalCategory.textContent = data.category;
  if (modalTitle) modalTitle.textContent = data.title;
  if (modalSubtitle) modalSubtitle.textContent = data.subtitle;
  if (modalDescription) modalDescription.textContent = data.description;

  if (modalOutcomesList) {
    modalOutcomesList.innerHTML = "";
    data.outcomes.forEach((outcome) => {
      const li = document.createElement("li");
      li.textContent = outcome;
      modalOutcomesList.appendChild(li);
    });
  }

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalCloseBtn?.focus();
}

function closeSubjectModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = "";

  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

subjectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openSubjectModal(button.dataset.openSubject, button);
  });
});

modalCloseBtn?.addEventListener("click", closeSubjectModal);

modal?.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeSubjectModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal && !modal.hidden) {
    closeSubjectModal();
  }
});

// Mobile navigation toggle
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle?.addEventListener("click", () => {
  const isOpen = navMenu?.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

navMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// Light / dark theme toggle with localStorage persistence
const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;
const savedTheme = localStorage.getItem("cse-theme");

if (savedTheme === "dark") {
  root.setAttribute("data-theme", "dark");
}

themeToggle?.addEventListener("click", () => {
  const isDark = root.getAttribute("data-theme") === "dark";
  if (isDark) {
    root.removeAttribute("data-theme");
    localStorage.setItem("cse-theme", "light");
  } else {
    root.setAttribute("data-theme", "dark");
    localStorage.setItem("cse-theme", "dark");
  }
});
