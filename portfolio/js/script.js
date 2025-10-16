// Typing effect
const typing = document.getElementById("typing");
const roles = ["Web Developer", "Java Programmer", "Tech Enthusiast"];
let index = 0;
let charIndex = 0;

function type() {
  if (charIndex < roles[index].length) {
    typing.textContent += roles[index].charAt(charIndex);
    charIndex++;
    setTimeout(type, 120);
  } else {
    setTimeout(erase, 1500);
  }
}

function erase() {
  if (charIndex > 0) {
    typing.textContent = roles[index].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, 80);
  } else {
    index = (index + 1) % roles.length;
    setTimeout(type, 200);
  }
}

document.addEventListener("DOMContentLoaded", type);

// Scroll animations
ScrollReveal().reveal(".hero-text", {
  delay: 200,
  duration: 1000,
  origin: "left",
  distance: "50px",
});

ScrollReveal().reveal(".hero-img", {
  delay: 400,
  duration: 1000,
  origin: "right",
  distance: "50px",
});
// ===== Dynamic Projects =====
const projects = [
  {
    title: "Medical Record App",
    description: "A Java Spring Boot + MongoDB web app for managing patient data.",
    image: "images/project1.png",
    github: "https://github.com/username/medical-record-app",
    live: "#"
  },
  {
    title: "Auction Website",
    description: "Flask-based auction platform with real-time bidding using WebSockets.",
    image: "images/project2.png",
    github: "https://github.com/username/auction-app",
    live: "#"
  },
  {
    title: "SafeKeep Offline PWA",
    description: "Offline-first mobile app for small business data storage and auto-sync.",
    image: "images/project3.png",
    github: "https://github.com/username/safekeep",
    live: "#"
  }
];

const container = document.getElementById("project-container");
if (container) {
  projects.forEach(p => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="project-links">
        <a href="${p.github}" target="_blank">GitHub</a>
        <a href="${p.live}" target="_blank">Live Demo</a>
      </div>`;
    container.appendChild(card);
  });
}

// ===== Contact Form with EmailJS =====
if (document.getElementById("contact-form")) {
  emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key

  const form = document.getElementById("contact-form");
  const statusMsg = document.getElementById("msg-status");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
      .then(() => {
        statusMsg.textContent = "✅ Message sent successfully!";
        form.reset();
      })
      .catch(() => {
        statusMsg.textContent = "❌ Failed to send message. Try again.";
      });
  });
}
