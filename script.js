const navTrack = document.getElementById('navTrack');
const bead = document.getElementById('activeBead');
const dock = document.querySelector('.dock');
const items = [...document.querySelectorAll('.nav-item')];
const title = document.getElementById('pageTitle');
const subline = document.getElementById('subline');
const preview = document.getElementById('preview');
const previewLabel = document.getElementById('previewLabel');
const previewTitle = document.getElementById('previewTitle');
const previewText = document.getElementById('previewText');
const previewNumber = document.getElementById('previewNumber');
const themeToggle = document.getElementById('themeToggle');
const heroHeader = document.querySelector('.hero');
const languagesShowcase = document.getElementById('languagesShowcase');
const exploreShowcase = document.getElementById('exploreShowcase');
const workShowcase = document.getElementById('workShowcase');
const projectsShowcase = document.getElementById('projectsShowcase');
const connectProfiles = document.getElementById('connectProfiles');
const featuredProjectPreview = document.getElementById('featuredProjectPreview');

if (heroHeader) {
  heroHeader.addEventListener('click', () => {
    window.location.reload();
  });
  heroHeader.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      window.location.reload();
    }
  });
}

document.getElementById('year').textContent = new Date().getFullYear();

const sections = {

  Explore: {
    subline: 'Explore code, tools, and ideas.',
    label: 'EXPLORE / 01',
    title: 'Build. Break. Learn. Repeat.',
    text: 'A comprehensive full-stack ecosystem: deep architectural structure of frontend and backend development, essential daily developer tools, hands-on startup MVP blueprints, and structured daily study roadmaps with curated courses.',
    number: '01'
  },

  Work: {
    subline: 'In-demand career paths, roles, and developer opportunities.',
    label: 'WORK / 02',
    title: 'Developer Career Paths & Roles.',
    text: 'Explore the wide spectrum of developer jobs available today — from Frontend and Backend engineering to Full-Stack, Cloud DevOps, Mobile, and AI Systems.',
    number: '02'
  },

  Projects: {
    subline: 'Production-ready web applications and commercial business systems.',
    label: 'PROJECT / 03',
    title: 'Real-World Software & Systems.',
    text: 'Explore production-grade software applications built for real businesses — including full-scale e-commerce storefronts, student management portals, B2B CRM engines, healthcare systems, and SaaS platforms.',
    number: '03'
  },

  Connect: {
    subline: 'Let’s build something together.',
    label: 'CONNECT / 04',
    title: 'Let’s build something.',
    text: 'Open to interesting collaborations, creative projects, and conversations about web development. Feel free to reach out via any of my channels below.',
    number: '04'
  },

  Languages: {
    subline: 'The tools and technologies behind the code.',
    label: 'LANGUAGES / 05',
    title: 'Languages & Frameworks.',
    text: 'A showcase of core programming languages and technologies used to build modern, responsive, and dynamic web experiences.',
    number: '05'
  }

};

let current = Math.max(0, items.findIndex(item => item.classList.contains('active')));
let resizeFrame;

function positionBead(animate = true) {
  const active = items[current];
  if (!active) return;
  const trackRect = navTrack.getBoundingClientRect();
  const itemRect = active.getBoundingClientRect();
  const left = itemRect.left - trackRect.left;
  bead.style.transitionDuration = animate ? '' : '0ms';
  bead.style.left = `${left}px`;
  bead.style.width = `${itemRect.width}px`;
  dock.style.setProperty('--glow-left', `${left + itemRect.width / 2}px`);
}

function animateTitle(nextTitle) {
  title.style.opacity = '0';
  title.style.transform = 'translateY(7px) skewX(-2deg)';
  window.setTimeout(() => {
    title.textContent = nextTitle;
    title.style.opacity = '1';
    title.style.transform = 'translateY(0) skewX(0)';
  }, 125);
}

function selectSection(index, animate = true) {
  current = (index + items.length) % items.length;
  const item = items[current];
  const page = item.dataset.page;
  const data = sections[page];

  items.forEach((el, i) => {
    const active = i === current;
    el.classList.toggle('active', active);
    el.setAttribute('aria-current', active ? 'page' : 'false');
  });

  positionBead(animate);
  animateTitle(page);

  subline.style.opacity = '0';
  window.setTimeout(() => {
    subline.textContent = data.subline;
    subline.style.opacity = '1';
  }, 100);

  preview.classList.remove('visible');
  window.setTimeout(() => {
    previewLabel.textContent = data.label;
    previewTitle.textContent = data.title;
    previewText.textContent = data.text;
    previewNumber.textContent = data.number;
    preview.classList.add('visible');
  }, 150);

  // Show/hide the Explore showcase section
  if (exploreShowcase) {
    if (page === 'Explore') {
      window.setTimeout(() => {
        exploreShowcase.classList.add('visible');
      }, 150);
    } else {
      exploreShowcase.classList.remove('visible');
    }
  }

  // Show/hide Connect profiles showcase
  if (connectProfiles) {
    if (page === 'Connect') {
      window.setTimeout(() => {
        connectProfiles.style.display = 'flex';
      }, 150);
    } else {
      connectProfiles.style.display = 'none';
    }
  }

  // Show/hide Work showcase section (Developer Careers & Jobs List)
  if (workShowcase) {
    if (page === 'Work') {
      window.setTimeout(() => {
        workShowcase.classList.add('visible');
      }, 150);
    } else {
      workShowcase.classList.remove('visible');
    }
  }

  // Show/hide Featured Project showcase (ONLY for Projects tab, NOT Work)
  if (featuredProjectPreview) {
    if (page === 'Projects') {
      window.setTimeout(() => {
        featuredProjectPreview.style.display = 'block';
      }, 150);
    } else {
      featuredProjectPreview.style.display = 'none';
    }
  }

  // Show/hide Projects showcase section (Real-World Business Systems)
  if (projectsShowcase) {
    if (page === 'Projects') {
      window.setTimeout(() => {
        projectsShowcase.classList.add('visible');
      }, 150);
    } else {
      projectsShowcase.classList.remove('visible');
    }
  }

  // Show/hide the Languages showcase section
  if (languagesShowcase) {
    if (page === 'Languages') {
      window.setTimeout(() => {
        languagesShowcase.classList.add('visible');
      }, 200);
    } else {
      languagesShowcase.classList.remove('visible');
    }
  }
}

// Explore Category Sub-Tabs Filtering
const exploreTabs = document.querySelectorAll('.explore-tab');
const exploreCategories = document.querySelectorAll('.explore-category');

if (exploreTabs.length && exploreCategories.length) {
  exploreTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      
      exploreTabs.forEach(t => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      exploreCategories.forEach(cat => {
        if (target === 'all' || cat.dataset.category === target) {
          cat.classList.remove('hidden-cat');
        } else {
          cat.classList.add('hidden-cat');
        }
      });
    });
  });
}

// Work / Developer Jobs Sub-Tabs Filtering
const workTabs = document.querySelectorAll('.work-tab');
const jobCards = document.querySelectorAll('.job-card');

if (workTabs.length && jobCards.length) {
  workTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.job;

      workTabs.forEach(t => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      jobCards.forEach(card => {
        if (target === 'all' || card.dataset.cat === target) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// Projects Sub-Tabs Filtering
const projectTabs = document.querySelectorAll('.projects-tab');
const realProjectCards = document.querySelectorAll('.real-project-card');

if (projectTabs.length && realProjectCards.length) {
  projectTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.filter;

      projectTabs.forEach(t => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      realProjectCards.forEach(card => {
        if (target === 'all' || card.dataset.cat === target) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

items.forEach((item, index) => {
  item.addEventListener('click', () => selectSection(index));
});

document.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  if (event.target.matches('input, textarea, select')) return;
  event.preventDefault();
  selectSection(current + (event.key === 'ArrowRight' ? 1 : -1));
});

themeToggle.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  localStorage.setItem('devspace-theme', dark ? 'dark' : 'light');
});

if (localStorage.getItem('devspace-theme') === 'dark') {
  document.body.classList.add('dark');
}

window.addEventListener('resize', () => {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(() => positionBead(false));
});

window.addEventListener('load', () => {
  positionBead(false);
  selectSection(current, false);
});
