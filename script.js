/* ============================================
   Data
   ============================================ */
const projects = [
  {
    title: 'Customer Churn Prediction',
    description:
      'Built a gradient boosting model to predict customer churn for a telecom dataset, achieving 0.87 AUC after feature engineering and class balancing.',
    link: 'https://github.com/',
    tags: ['Python', 'scikit-learn', 'XGBoost'],
  },
  {
    title: 'Sales Forecasting Dashboard',
    description:
      'Developed an interactive dashboard with time-series forecasting (Prophet) to project quarterly sales and surface seasonality trends.',
    link: 'https://github.com/',
    tags: ['Pandas', 'Prophet', 'Plotly'],
  },
  {
    title: 'NLP Sentiment Analysis',
    description:
      'Fine-tuned a transformer model to classify product reviews into sentiment buckets, reaching 92% accuracy on a held-out test set.',
    link: 'https://github.com/',
    tags: ['Python', 'Transformers', 'NLTK'],
  },
  {
    title: 'Exploratory Data Analysis',
    description:
      'Performed a comprehensive EDA on a public health dataset, producing visualizations and statistical summaries that informed policy recommendations.',
    link: 'https://github.com/',
    tags: ['Pandas', 'Matplotlib', 'Seaborn'],
  },
];

const skills = [
  { name: 'Python', level: 90 },
  { name: 'SQL', level: 80 },
  { name: 'Machine Learning', level: 85 },
  { name: 'Data Visualization', level: 88 },
  { name: 'Statistics', level: 82 },
  { name: 'Pandas / NumPy', level: 90 },
];

/* ============================================
   Render project cards
   ============================================ */
function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = projects
    .map(
      (project) => `
      <article class="project-card">
        <h3 class="project-card__title">${project.title}</h3>
        <p class="project-card__desc">${project.description}</p>
        <div class="project-card__tags">
          ${project.tags.map((tag) => `<span class="project-card__tag">${tag}</span>`).join('')}
        </div>
        <a class="project-card__link" href="${project.link}" target="_blank" rel="noopener noreferrer">
          View Project &rarr;
        </a>
      </article>
    `
    )
    .join('');
}

/* ============================================
   Render skill bars
   ============================================ */
function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;

  grid.innerHTML = skills
    .map(
      (skill) => `
      <div class="skill-card">
        <div class="skill-card__header">
          <span class="skill-card__name">${skill.name}</span>
          <span class="skill-card__level">${skill.level}%</span>
        </div>
        <div class="skill-card__track">
          <div class="skill-card__fill" style="width: ${skill.level}%"></div>
        </div>
      </div>
    `
    )
    .join('');
}

/* ============================================
   Mobile nav toggle
   ============================================ */
function initNav() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('nav__links--open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu when a link is clicked
  links.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      links.classList.remove('nav__links--open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ============================================
   Contact form validation
   ============================================ */
function setError(field, message) {
  const errorEl = document.querySelector(`[data-error-for="${field}"]`);
  const input = document.getElementById(field);
  if (errorEl) errorEl.textContent = message;
  if (input) input.classList.toggle('input--error', Boolean(message));
}

function validateForm(form) {
  let valid = true;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name) {
    setError('name', 'Please enter your name.');
    valid = false;
  } else {
    setError('name', '');
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    setError('email', 'Please enter your email.');
    valid = false;
  } else if (!emailPattern.test(email)) {
    setError('email', 'Please enter a valid email address.');
    valid = false;
  } else {
    setError('email', '');
  }

  if (!message) {
    setError('message', 'Please enter a message.');
    valid = false;
  } else {
    setError('message', '');
  }

  return valid;
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(form)) {
      if (status) {
        status.textContent = 'Please fix the errors above.';
        status.className = 'form-status form-status--error';
      }
      return;
    }

    if (status) {
      status.textContent = 'Thanks! Your message has been sent.';
      status.className = 'form-status form-status--success';
    }
    form.reset();
  });

  // Clear errors as the user types
  ['name', 'email', 'message'].forEach((field) => {
    const input = document.getElementById(field);
    if (input) {
      input.addEventListener('input', () => setError(field, ''));
    }
  });
}

/* ============================================
   Footer year
   ============================================ */
function initYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ============================================
   Init
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  renderSkills();
  initNav();
  initContactForm();
  initYear();
});
