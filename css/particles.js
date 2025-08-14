document.addEventListener("DOMContentLoaded", () => {
  tsParticles.load("tsparticles", {
    background: {
      color: "transparent"
    },
    fpsLimit: 60,
    interactivity: {
      events: {
        onHover: { enable: true, mode: "grab" },
        onClick: { enable: true, mode: "push" },
        resize: true
      },
      modes: {
        grab: {
          distance: 140,
          links: {
            opacity: 0.6
          }
        },
        push: {
          quantity: 6
        }
      }
    },
    particles: {
      color: {
        value: ["#7c3aed", "#f97316"]
      },
      links: {
        color: "#999",
        distance: 120,
        enable: true,
        opacity: 0.3,
        width: 1
      },
      move: {
        enable: true,
        speed: 1.5,
        random: true,
        direction: "none",
        outModes: { default: "bounce" } // ⚠️ importante: que reboten, no se destruyan
      },
      number: {
        value: 100,
        density: { enable: true, area: 800 }
      },
      opacity: { value: 0.6 },
      shape: { type: "circle" },
      size: { value: { min: 1, max: 4 } }
    },
    detectRetina: true
  });
});


