// Smooth scroll for navigation links
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 60,
        behavior: 'smooth'
      });
    }
  });
});

// Highlight active navigation link on scroll
window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY + 70;
  document.querySelectorAll('section').forEach(section => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      document.querySelectorAll('nav ul li a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === section.id) {
          link.classList.add('active');
        }
      });
    }
  });
});

// Testimonials fade-in effect
const testimonials = document.querySelectorAll('.testimonial');
window.addEventListener('scroll', () => {
  testimonials.forEach(testimonial => {
    const position = testimonial.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      testimonial.style.opacity = 1;
      testimonial.style.transform = 'translateY(0)';
    }
  });
});
// Smooth scroll for navigation links
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 60,
        behavior: 'smooth'
      });
    }
  });
});

// Fade-in animation for team members
const members = document.querySelectorAll('.member');
window.addEventListener('scroll', () => {
  members.forEach(member => {
    const position = member.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      member.style.opacity = 1;
      member.style.transform = 'translateY(0)';
    }
  });
});

// Highlight active nav link
window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY + 70;
  document.querySelectorAll('section').forEach(section => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      document.querySelectorAll('nav ul li a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === section.id) {
          link.classList.add('active');
        }
      });
    }
  });
});
// Login form validation
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const errorMsg = document.querySelector(".error");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (email.value.trim() === "" || password.value.trim() === "") {
      errorMsg.textContent = "Please fill in all fields.";
      errorMsg.style.display = "block";
    } else if (!email.value.includes("@")) {
      errorMsg.textContent = "Please enter a valid email address.";
      errorMsg.style.display = "block";
    } else {
      errorMsg.style.display = "none";
      alert("Login successful! Redirecting...");
      window.location.href = "index.html";
    }
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const studentForm = document.getElementById("student-form");
  const alumniForm = document.getElementById("alumni-form");

  // Student form validation
  studentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("student-name").value.trim();
    const pass = document.getElementById("student-password").value.trim();
    const confirm = document.getElementById("student-confirm").value.trim();
    const gradYear = document.getElementById("student-year").value.trim();

    if (!name || !pass || !confirm || !gradYear) {
      alert("Please fill in all student fields.");
    } else if (pass !== confirm) {
      alert("Passwords do not match.");
    } else {
      alert("Student registered successfully!");
      studentForm.reset();
    }
  });

  // Alumni form validation
  alumniForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const company = document.getElementById("alumni-company").value.trim();
    if (!company) {
      alert("Please enter your company/institution name.");
    } else {
      alert("Alumni registered successfully!");
      alumniForm.reset();
    }
  });
});
document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll for navigation links
  document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function(e) {
      if (this.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
          window.scrollTo({
            top: targetSection.offsetTop - 60,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Fade-in animation for event cards
  const cards = document.querySelectorAll('.event-card');
  window.addEventListener('scroll', () => {
    cards.forEach(card => {
      const position = card.getBoundingClientRect().top;
      if (position < window.innerHeight - 100) {
        card.style.opacity = 1;
        card.style.transform = 'translateY(0)';
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll for navigation links
  document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function(e) {
      if (this.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
          window.scrollTo({
            top: targetSection.offsetTop - 60,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Button click effect
  const buttons = document.querySelectorAll('.resource-card button');
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      alert(`Loading more information about ${button.parentElement.querySelector('h3').textContent}...`);
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!name.value.trim() || !email.value.trim() || !subject.value.trim() || !message.value.trim()) {
      alert("Please fill in all fields.");
    } else if (!email.value.includes("@")) {
      alert("Please enter a valid email address.");
    } else {
      alert("Message sent successfully!");
      form.reset();
    }
  });
});
