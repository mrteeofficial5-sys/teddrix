const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");

function closeNav() {
  mainNav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open menu");
}

navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNav();
});

document.addEventListener("click", (event) => {
  if (!mainNav.contains(event.target) && !navToggle.contains(event.target)) closeNav();
});

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  revealItems.forEach((item) => {
    const siblings = Array.from(item.parentElement.children).filter((el) => el.classList.contains("reveal"));
    item.style.transitionDelay = `${Math.min(siblings.indexOf(item), 3) * 65}ms`;
    observer.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const projects = {
  restaurant: {
    label: "Restaurant Website",
    title: "Restaurant Website",
    summary: "A mobile-first site for a busy Nairobi restaurant that needed more direct bookings and fewer phone calls asking the same questions.",
    built: [
      "Menu pages with categories, prices, and photos",
      "Table booking form with confirmation",
      "Location map, opening hours, and WhatsApp contact",
      "Fast loading and Google-ready page structure"
    ],
    result: "Diners can find the menu, reserve a table, and get directions in a few taps — even on a slow mobile connection."
  },
  shop: {
    label: "E-commerce",
    title: "Clothing Online Shop",
    summary: "An online store that lets a fashion business keep selling after the physical shop closes.",
    built: [
      "Product catalogue with sizes, colours, and stock",
      "Shopping cart and M-Pesa checkout",
      "Order tracking and delivery details",
      "Admin panel for adding products and viewing orders"
    ],
    result: "Customers browse and pay at any hour, while the owner manages orders from one clear dashboard."
  },
  school: {
    label: "Education",
    title: "School Website",
    summary: "A clear, trustworthy website for a school whose admissions process was overwhelming the front office.",
    built: [
      "Admissions requirements and online application form",
      "School news, events calendar, and term dates",
      "Parent portal for notices and documents",
      "Mobile-friendly layout for parents on the go"
    ],
    result: "Parents find answers online before they call, and applications arrive already filled in."
  },
  church: {
    label: "Community",
    title: "Church Website",
    summary: "A welcoming online home for a growing congregation and people planning their first visit.",
    built: [
      "Service times, location, and visitor guide",
      "Sermon archive and upcoming events",
      "Giving information and contact details",
      "Simple layout that works well on every phone"
    ],
    result: "New visitors know exactly where to go and what to expect before they arrive."
  },
  booking: {
    label: "Web App",
    title: "Booking App",
    summary: "A custom booking system built around how the business takes appointments — without double bookings or manual reminders.",
    built: [
      "Live calendar with available slots",
      "Customer booking and rescheduling flow",
      "Automatic SMS and WhatsApp reminders",
      "Admin dashboard with reports and customer list"
    ],
    result: "Appointments fill themselves and no-shows drop because clients get timely reminders."
  },
  company: {
    label: "Corporate",
    title: "Company Website",
    summary: "A professional company site built to turn search traffic into qualified business enquiries.",
    built: [
      "Service pages written for real buyer questions",
      "Case studies and company profile",
      "Lead forms routed to the right team member",
      "SEO setup and fast, secure hosting guidance"
    ],
    result: "The sales team receives enquiries from people who already understand the services and are ready to talk."
  }
};

const dialog = document.getElementById("project-dialog");
const dialogLabel = document.getElementById("dialog-label");
const dialogTitle = document.getElementById("dialog-title");
const dialogSummary = document.getElementById("dialog-summary");
const dialogBuilt = document.getElementById("dialog-built");
const dialogResult = document.getElementById("dialog-result");
const dialogCta = document.getElementById("dialog-cta");

function openProject(key) {
  const project = projects[key];
  if (!project) return;

  dialogLabel.textContent = project.label;
  dialogTitle.textContent = project.title;
  dialogSummary.textContent = project.summary;
  dialogBuilt.replaceChildren(...project.built.map((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    return li;
  }));
  dialogResult.textContent = project.result;

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

document.querySelectorAll(".project-link").forEach((button) => {
  button.addEventListener("click", () => openProject(button.dataset.project));
});

document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
dialogCta.addEventListener("click", () => {
  if (dialog.open) dialog.close();
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelectorAll("[data-plan]").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("need").value = link.dataset.plan;
  });
});

const form = document.getElementById("project-form");
const success = document.getElementById("form-success");

const messages = {
  name: "Please enter your name.",
  business: "Please enter your business name.",
  phone: "Please enter a valid phone number.",
  need: "Please choose what you need.",
  budget: "Please choose your budget range.",
  details: "Please tell us a little about your project."
};

function setError(field, message) {
  const wrapper = field.closest(".field");
  const existing = wrapper.querySelector(".field-error");
  if (existing) existing.remove();

  if (message) {
    field.setAttribute("aria-invalid", "true");
    const error = document.createElement("span");
    error.className = "field-error";
    error.textContent = message;
    wrapper.appendChild(error);
  } else {
    field.removeAttribute("aria-invalid");
  }
}

form.addEventListener("input", (event) => {
  if (event.target.closest(".field")) {
    setError(event.target, "");
    success.hidden = true;
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let firstInvalid = null;

  Object.keys(messages).forEach((name) => {
    const field = form.elements[name];
    const value = field.value.trim();
    let error = "";

    if (!value) {
      error = messages[name];
    } else if (name === "phone" && (value.replace(/\D/g, "").length < 7 || /[a-z]/i.test(value))) {
      error = messages.phone;
    }

    setError(field, error);
    if (error && !firstInvalid) firstInvalid = field;
  });

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  const values = {};
  Object.keys(messages).forEach((name) => {
    values[name] = form.elements[name].value.trim();
  });

  const message = [
    "New project request for TEDDRIX",
    "",
    `Name: ${values.name}`,
    `Business name: ${values.business}`,
    `Phone / WhatsApp: ${values.phone}`,
    `What I need: ${values.need}`,
    `Budget: ${values.budget}`,
    "",
    "Project details:",
    values.details
  ].join("\n");

  const whatsappUrl = `https://wa.me/254746537849?text=${encodeURIComponent(message)}`;
  const whatsappWindow = window.open(whatsappUrl, "_blank");
  if (whatsappWindow) {
    whatsappWindow.opener = null;
  } else {
    window.location.href = whatsappUrl;
  }

  success.hidden = false;
  success.focus();
  form.reset();
  success.scrollIntoView({ behavior: "smooth", block: "center" });
});
