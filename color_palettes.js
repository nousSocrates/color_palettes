const palettes = [
  {
    name: "Royal Navy & Gold",
    colors: {
      "--bg-color": "#0a0f2c",
      "--text-color": "#bbb9b9ff",
      "--accent-color": "#bfa14a",
      "--highlight-color": "#ffd700",
      "--nav-bg": "#1d2951",
    },
  },
  {
    name: "Verdant Jade",
    colors: {
      "--bg-color": "#c6b980ff",
      "--text-color": "#252524ff",
      "--accent-color": "#1a9872ff",
      "--highlight-color": "#05cb75ff",
      "--nav-bg": "#025745ff",
    },
  },
  {
    name: "Twilight Ember",
    colors: {
      "--bg-color": "#346338ff",
      "--text-color": "#fef3e2",
      "--accent-color": "#df98a1ff",
      "--highlight-color": "#007cf7ff",
      "--nav-bg": "#17223eff",
    },
  },
  {
    name: "Mystic Amethyst",
    colors: {
      "--bg-color": "#230f4bff",
      "--text-color": "#ccb5dfff",
      "--accent-color": "#0f0a70ef",
      "--highlight-color": "#1208dbff",
      "--nav-bg": "#a05d93ff",
    },
  },
  {
    name: "Platinum & Onyx",
    colors: {
      "--bg-color": "#0f0f0f",
      "--text-color": "#bdb0b0ff",
      "--accent-color": "#c0c0c0",
      "--highlight-color": "#f8f8ff",
      "--nav-bg": "#2c2c2c",
    },
  },
  {
    name: "Golden Onyx",
    colors: {
      "--bg-color": "#0f0f0f",
      "--text-color": "#e0e0e0",
      "--accent-color": "#bfa14a",
      "--highlight-color": "#f8f8ff",
      "--nav-bg": "#2c2c2c",
    },
  },
  {
    name: "Obsidian Royal",
    colors: {
      "--bg-color": "#0b0c10",
      "--text-color": "#e5ecf4",
      "--accent-color": "#bfa14a",
      "--highlight-color": "#2563eb",
      "--nav-bg": "#112240",
    },
  },
  {
    name: "Midnight Teal",
    colors: {
      "--bg-color": "#1c1f28ff",
      "--text-color": "#9da5afff",
      "--accent-color": "#017561ff",
      "--highlight-color": "#0a55f8ff",
      "--nav-bg": "#011230ff",
    },
  },
  {
    name: "Pearl Orchid",
    colors: {
      "--bg-color": "#faf9fc",
      "--text-color": "#362246ff",
      "--accent-color": "#6a0dad",
      "--highlight-color": "#c084fc",
      "--nav-bg": "#d6cff3ff",
    },
  },
  {
    name: "Royal Blue Elegance",
    colors: {
      "--bg-color": "#f0f4ff",
      "--text-color": "#0a1a4f",
      "--accent-color": "#1d4ed8",
      "--highlight-color": "#3b82f6",
      "--nav-bg": "#93c5fd",
    },
  },
  {
    name: "Royal Blue Elegance",
    colors: {
      "--bg-color": "#3d2f36ff",
      "--text-color": "#cbccd0ff",
      "--accent-color": "#9d8f99ff",
      "--highlight-color": "#59033eff",
      "--nav-bg": "#19020ff6",
    },
  },
  {
    name: "Royal Blue Elegance",
    colors: {
      "--bg-color": "#474748ff",
      "--text-color": "#d3d3dbff",
      "--accent-color": "#6d696cff",
      "--highlight-color": "#3e022049",
      "--nav-bg": "#323233ff",
    },
  },
  {
    name: "Royal Blue Elegance",
    colors: {
      "--bg-color": "#adac42fc",
      "--text-color": "#f5f5f4ff",
      "--accent-color": "#c5c530e5",
      "--highlight-color": "#f7e703fc",
      "--nav-bg": "#020245ff",
    },
  },
  {
    name: "Royal Blue Elegance",
    colors: {
      "--bg-color": "#bec7c7b5",
      "--text-color": "#080808ff",
      "--accent-color": "#8b8b86e5",
      "--highlight-color": "#5c8ef2fc",
      "--nav-bg": "#3a3a45ff",
    },
  },
];

// Palette functions
let currentPalette = 0;

function applyPalette(palette, index) {
  for (let key in palette.colors) {
    document.documentElement.style.setProperty(key, palette.colors[key]);
  }
  document.getElementById("paletteName").innerText = `Current Palette: ${
    index + 1
  }/${palettes.length} — ${palette.name}`;
}

function nextPalette() {
  currentPalette = (currentPalette + 1) % palettes.length;
  applyPalette(palettes[currentPalette], currentPalette);
}

function prevPalette() {
  currentPalette = (currentPalette - 1 + palettes.length) % palettes.length;
  applyPalette(palettes[currentPalette], currentPalette);
}

// Initialize with first palette
document.addEventListener("DOMContentLoaded", () => {
  applyPalette(palettes[currentPalette], currentPalette);
});

//toogle Menu
function toggleMenu() {
  document.getElementById("menu").classList.toggle("active");
}
//skills progress
document.addEventListener("DOMContentLoaded", () => {
  const progressBars = document.querySelectorAll(".progress");

  const options = { threshold: 0.3 };

  const animateProgress = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        progressBars.forEach((bar) => {
          const value = parseInt(bar.getAttribute("data-value"));
          bar.style.width = value + "%";

          let counter = 0;
          const interval = setInterval(() => {
            if (counter >= value) {
              clearInterval(interval);
            } else {
              counter++;
              bar.textContent = counter + "%";
            }
          }, 15);
        });
        observer.disconnect(); // run once
      }
    });
  };

  const observer = new IntersectionObserver(animateProgress, options);
  observer.observe(document.querySelector("#skills"));
});
