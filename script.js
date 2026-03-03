function init3DBackground() {
  const canvas = document.getElementById("bg3d");
  if (!canvas || !window.THREE) {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 38;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const group = new THREE.Group();
  scene.add(group);

  const light = new THREE.PointLight(0x7dd3fc, 1.35, 180);
  light.position.set(16, 18, 26);
  scene.add(light);
  scene.add(new THREE.AmbientLight(0x4064d9, 0.3));

  const geo = new THREE.TorusKnotGeometry(8, 2.1, 240, 28);
  const mat = new THREE.MeshStandardMaterial({
    color: 0x40c9ff,
    metalness: 0.45,
    roughness: 0.25,
    emissive: 0x1f3fa3,
    emissiveIntensity: 0.32
  });
  const knot = new THREE.Mesh(geo, mat);
  group.add(knot);

  const particlesGeo = new THREE.BufferGeometry();
  const pCount = 420;
  const positions = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 120;
    positions[i + 1] = (Math.random() - 0.5) * 120;
    positions[i + 2] = (Math.random() - 0.5) * 120;
  }
  particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particlesMat = new THREE.PointsMaterial({ color: 0xbad7ff, size: 0.22, transparent: true, opacity: 0.8 });
  const particles = new THREE.Points(particlesGeo, particlesMat);
  scene.add(particles);

  let targetX = 0;
  let targetY = 0;
  window.addEventListener("pointermove", (event) => {
    targetX = (event.clientX / window.innerWidth - 0.5) * 0.8;
    targetY = (event.clientY / window.innerHeight - 0.5) * 0.6;
  });

  function animate() {
    requestAnimationFrame(animate);
    group.rotation.y += 0.0045;
    group.rotation.x += 0.0019;
    group.rotation.y += (targetX - group.rotation.y) * 0.03;
    group.rotation.x += (targetY - group.rotation.x) * 0.03;
    particles.rotation.y -= 0.0007;
    renderer.render(scene, camera);
  }

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  animate();
}

function initTilt() {
  const items = document.querySelectorAll(".tilt");
  items.forEach((item) => {
    item.addEventListener("mousemove", (event) => {
      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -8;
      const ry = ((x / rect.width) - 0.5) * 8;
      item.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
    });
    item.addEventListener("mouseleave", () => {
      item.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateZ(0)";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const nav = document.getElementById("mainNav");
  const navToggle = document.getElementById("navToggle");
  if (nav && navToggle) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const form = document.getElementById("contactForm");
  const formMsg = document.getElementById("formMsg");
  if (form && formMsg) {
    const emailField = document.getElementById("email");
    const replyToField = document.getElementById("replyToField");
    form.addEventListener("submit", (event) => {
      if (emailField && replyToField) {
        replyToField.value = emailField.value.trim();
      }
      formMsg.textContent = "Sending message...";
    });
  }

  const sections = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.14 }
  );
  sections.forEach((section) => observer.observe(section));

  if (window.gsap) {
    gsap.from(".hero-title", { y: 26, opacity: 0, duration: 0.85, ease: "power2.out" });
    gsap.from(".lead", { y: 20, opacity: 0, duration: 0.85, delay: 0.14, ease: "power2.out" });
    gsap.from(".profile-ring", { scale: 0.78, opacity: 0, duration: 0.8, delay: 0.2, ease: "back.out(1.7)" });
    gsap.from(".hero-card", { x: 26, opacity: 0, duration: 0.75, delay: 0.22, ease: "power2.out" });
  }

  const skills = [
    "Python",
    "C",
    "Java",
    "HTML",
    "CSS",
    "SQL",
    "PHP",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Azure"
  ];

  const skillsList = document.querySelector(".skills");
  if (skillsList) {
    skillsList.innerHTML = "";
    skills.forEach((skill) => {
      const item = document.createElement("li");
      item.textContent = skill;
      skillsList.appendChild(item);
    });
  }

  const chartCanvas = document.getElementById("skillsChart");
  if (chartCanvas && window.Chart) {
    new Chart(chartCanvas, {
      type: "radar",
      data: {
        labels: skills,
        datasets: [{
          data: [85, 72, 70, 88, 84, 76, 68, 73, 70, 65, 62],
          borderColor: "#40c9ff",
          backgroundColor: "rgba(64, 201, 255, 0.18)",
          pointBackgroundColor: "#40c9ff",
          pointRadius: 3,
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        scales: {
          r: {
            beginAtZero: true,
            min: 0,
            max: 100,
            ticks: {
              stepSize: 20,
              backdropColor: "transparent",
              color: "#a4b5d4"
            },
            grid: {
              color: "rgba(228, 235, 255, 0.14)"
            },
            angleLines: {
              color: "rgba(228, 235, 255, 0.16)"
            },
            pointLabels: {
              color: "#e6f0ff",
              font: {
                size: 11,
                family: "Plus Jakarta Sans"
              }
            }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: { enabled: true }
        }
      }
    });
  }

  initTilt();
  init3DBackground();
});
