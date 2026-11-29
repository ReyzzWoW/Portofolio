window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");
  if (!loader) {
    document.body.classList.add("loaded");
    return;
  }
  setTimeout(() => {
    loader.classList.add("hide");
    document.body.classList.add("loaded");
  }, 550);
});

const typingElement = document.getElementById("typing");
if (typingElement) {
  const words = [
    "Network Enthusiast",
    "TKJ Student",
    "Linux Learner",
    "Web Developer (pemula)"
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeLoop() {
    const currentWord = words[wordIndex];

    if (!deleting) {
      typingElement.textContent = currentWord.slice(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentWord.length) {
        deleting = true;
        setTimeout(typeLoop, 1500);
        return;
      }
    } else {
      typingElement.textContent = currentWord.slice(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    setTimeout(typeLoop, deleting ? 50 : 100);
  }

  typeLoop();
}

const menuButton = document.getElementById("menuButton");
const navMenu = document.querySelector(".nav-menu");

if (menuButton && navMenu) {
  menuButton.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// Beri jeda bertahap (stagger) pada kartu di dalam grid sebelum di-observe
document.querySelectorAll(".skills-grid .reveal, .projects-grid .reveal").forEach((card, index) => {
  card.style.setProperty("--delay", `${(index % 3) * 0.1}s`);
});

const revealElements = document.querySelectorAll(".reveal");
if (revealElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

const navbar = document.querySelector(".navbar");
const backTop = document.getElementById("backTop");
const scrollProgress = document.getElementById("scrollProgress");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");
let scrollTicking = false;

window.addEventListener(
  "scroll",
  () => {
    if (scrollTicking) return;
    scrollTicking = true;

    requestAnimationFrame(() => {
      const scrollPos = window.scrollY;
      document.documentElement.style.setProperty("--scroll-y", `${scrollPos}px`);

      if (scrollProgress) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? scrollPos / maxScroll : 0;
        scrollProgress.style.transform = `scaleX(${Math.min(Math.max(ratio, 0), 1)})`;
      }

      if (navbar) {
        navbar.classList.toggle("scrolled", scrollPos > 50);
      }

      if (backTop) {
        backTop.classList.toggle("show", scrollPos > 500);
      }

      if (sections.length > 0 && navLinks.length > 0) {
        let currentSection = "";

        sections.forEach((section) => {
          const top = section.offsetTop - 150;
          const height = section.clientHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            currentSection = section.getAttribute("id");
          }
        });

        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
          );
        });
      }

      scrollTicking = false;
    });
  },
  { passive: true }
);

if (backTop) {
  backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const heroImage = document.querySelector(".hero-image");
if (heroImage) {
  document.addEventListener("mousemove", (event) => {
    if (window.innerWidth < 900) return;
    const x = (window.innerWidth / 2 - event.clientX) / 45;
    const y = (window.innerHeight / 2 - event.clientY) / 45;
    heroImage.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });
}

document.querySelectorAll(".glow-card").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    if (window.innerWidth < 900) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);

    if (card.classList.contains("project-card")) {
      const rotateX = (y - rect.height / 2) / 18;
      const rotateY = (rect.width / 2 - x) / 18;
      card.style.transition = "none";
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    }
  });

  card.addEventListener("mouseleave", () => {
    if (card.classList.contains("project-card")) {
      card.style.transition = "";
      card.style.transform = "";
    }
  });
});


/* ============================================================
   Kalkulator Subnet & VLSM (IPv4)
   Semua angka diproses sebagai bilangan 32-bit tanpa tanda.
   ============================================================ */
(function () {
  const subnetForm = document.getElementById("subnetForm");
  const vlsmForm = document.getElementById("vlsmForm");
  if (!subnetForm || !vlsmForm) return;

  function parseIp(text) {
    const parts = text.trim().split(".");
    if (parts.length !== 4) return null;
    let value = 0;
    for (const part of parts) {
      if (!/^\d{1,3}$/.test(part)) return null;
      const n = Number(part);
      if (n > 255) return null;
      value = value * 256 + n;
    }
    return value;
  }

  function toIp(value) {
    return [24, 16, 8, 0].map((shift) => (value >>> shift) & 255).join(".");
  }

  function maskFromPrefix(prefix) {
    return prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  }

  function parseCidr(text) {
    const match = text.trim().match(/^([\d.]+)\/(\d{1,2})$/);
    if (!match) return null;
    const ip = parseIp(match[1]);
    const prefix = Number(match[2]);
    if (ip === null || prefix > 32) return null;
    return { ip, prefix };
  }

  function describe(ip, prefix) {
    const mask = maskFromPrefix(prefix);
    const network = (ip & mask) >>> 0;
    const broadcast = (network | (~mask >>> 0)) >>> 0;
    const total = 2 ** (32 - prefix);
    let hosts;
    let first;
    let last;
    if (prefix === 32) {
      hosts = 1; first = network; last = network;
    } else if (prefix === 31) {
      hosts = 2; first = network; last = broadcast;
    } else {
      hosts = total - 2; first = network + 1; last = broadcast - 1;
    }
    return { mask, network, broadcast, total, hosts, first, last };
  }

  function ipClass(ip) {
    const first = ip >>> 24;
    if (first < 128) return "A";
    if (first < 192) return "B";
    if (first < 224) return "C";
    if (first < 240) return "D (multicast)";
    return "E (reserved)";
  }

  function isPrivate(ip) {
    const a = ip >>> 24;
    const b = (ip >>> 16) & 255;
    return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
  }

  function addRow(list, label, value) {
    const row = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    row.append(dt, dd);
    list.appendChild(row);
  }

  subnetForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = document.getElementById("subnetError");
    const result = document.getElementById("subnetResult");
    result.textContent = "";
    error.textContent = "";

    const parsed = parseCidr(document.getElementById("subnetInput").value);
    if (!parsed) {
      error.textContent = "Format tidak valid. Contoh: 192.168.10.70/26";
      return;
    }
    const d = describe(parsed.ip, parsed.prefix);
    addRow(result, "Network", `${toIp(d.network)}/${parsed.prefix}`);
    addRow(result, "Subnet mask", toIp(d.mask));
    addRow(result, "Wildcard mask", toIp(~d.mask >>> 0));
    addRow(result, "Broadcast", toIp(d.broadcast));
    addRow(result, "Host pertama", toIp(d.first));
    addRow(result, "Host terakhir", toIp(d.last));
    addRow(result, "Jumlah host usable", d.hosts.toLocaleString("id-ID"));
    addRow(result, "Total alamat", d.total.toLocaleString("id-ID"));
    addRow(result, "Kelas / jenis", `${ipClass(parsed.ip)} / ${isPrivate(parsed.ip) ? "private" : "public"}`);
  });

  vlsmForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = document.getElementById("vlsmError");
    const result = document.getElementById("vlsmResult");
    result.textContent = "";
    error.textContent = "";

    const base = parseCidr(document.getElementById("vlsmNetwork").value);
    if (!base) {
      error.textContent = "Network awal tidak valid. Contoh: 192.168.10.0/24";
      return;
    }

    const lines = document.getElementById("vlsmHosts").value
      .split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length === 0) {
      error.textContent = "Isi minimal satu kebutuhan host.";
      return;
    }

    const needs = [];
    for (const line of lines) {
      const match = line.match(/^(.+?)\s*[:=,]\s*(\d+)$/);
      if (!match || Number(match[2]) < 1) {
        error.textContent = `Baris tidak valid: "${line}". Pakai format nama:jumlah`;
        return;
      }
      needs.push({ name: match[1].trim(), hosts: Number(match[2]) });
    }

    // Subnet terbesar dialokasikan lebih dulu agar tidak ada celah.
    needs.sort((a, b) => b.hosts - a.hosts);

    const baseMask = maskFromPrefix(base.prefix);
    let cursor = (base.ip & baseMask) >>> 0;
    const limit = (cursor | (~baseMask >>> 0)) >>> 0;
    const rows = [];

    for (const need of needs) {
      let hostBits = 2; // minimal /30 untuk host biasa
      while (2 ** hostBits - 2 < need.hosts) hostBits++;
      const prefix = 32 - hostBits;
      if (prefix < base.prefix) {
        error.textContent = `Kebutuhan "${need.name}" (${need.hosts} host) lebih besar dari network awal.`;
        return;
      }
      const size = 2 ** hostBits;
      if (cursor + size - 1 > limit) {
        error.textContent = `Ruang alamat habis saat mengalokasikan "${need.name}". Gunakan network yang lebih besar.`;
        return;
      }
      const d = describe(cursor, prefix);
      rows.push({ name: need.name, need: need.hosts, d, prefix });
      cursor += size;
    }

    const table = document.createElement("table");
    const head = document.createElement("tr");
    ["Subnet", "Butuh", "Network", "Mask", "Range host", "Broadcast"].forEach((text) => {
      const th = document.createElement("th");
      th.textContent = text;
      head.appendChild(th);
    });
    const thead = document.createElement("thead");
    thead.appendChild(head);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    rows.forEach((r) => {
      const tr = document.createElement("tr");
      [
        r.name,
        `${r.need} (${r.d.hosts} usable)`,
        `${toIp(r.d.network)}/${r.prefix}`,
        toIp(r.d.mask),
        `${toIp(r.d.first)} - ${toIp(r.d.last)}`,
        toIp(r.d.broadcast)
      ].forEach((text) => {
        const td = document.createElement("td");
        td.textContent = text;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    result.appendChild(table);
  });

  const tabs = document.querySelectorAll(".subnet-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      subnetForm.hidden = tab.dataset.tab !== "calc";
      vlsmForm.hidden = tab.dataset.tab !== "vlsm";
    });
  });

  // Tampilkan hasil awal supaya kalkulator tidak tampak kosong
  subnetForm.dispatchEvent(new Event("submit", { cancelable: true }));
})();
