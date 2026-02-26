// ===================================================
//  Your Guide – India Tourism Website | script.js
// ===================================================

/* ─── Destination Data (for modal) ─────────────────── */
const destinationData = {
  'taj-mahal': {
    title: 'Taj Mahal',
    state: 'Uttar Pradesh',
    location: 'Agra, Uttar Pradesh',
    category: 'UNESCO World Heritage Site',
    bestTime: 'Oct – Mar',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80',
    desc: 'The Taj Mahal is an ivory-white marble mausoleum on the south bank of the Yamuna river in Agra, commissioned by Mughal emperor Shah Jahan to house the tomb of his beloved wife Mumtaz Mahal. Considered the jewel of Muslim art in India and one of the universally admired masterpieces of the world\'s heritage, it was declared a UNESCO World Heritage Site in 1983 and one of the New Seven Wonders of the World in 2007.',
    highlights: [
      'Stunning white marble inlaid with 28 types of precious stones',
      'Perfectly symmetrical Mughal gardens across 42 acres',
      'Best viewed at sunrise when the marble glows pink',
      'Entrance: ₹50 (Indian) / ₹1100 (Foreign nationals)',
    ]
  },
  'jaipur': {
    title: 'Jaipur City Palace',
    state: 'Rajasthan',
    location: 'Jaipur, Rajasthan',
    category: 'Royal Palace & Museum',
    bestTime: 'Oct – Feb',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80',
    desc: 'The City Palace in Jaipur is a palace complex that was established in Jaipur city, which is the capital of Rajasthan, India. The complex includes the Chandra Mahal and Mubarak Mahal palaces among other buildings. It was constructed between 1727 and 1732 by Maharaja Sawai Jai Singh II, the ruler of Jaipur, who planned the architecturally planned city of Jaipur.',
    highlights: [
      'Blend of Rajput, Mughal and European architectural styles',
      'Home to the Royal Textile Museum with exquisite garments',
      'Massive silver urns (Gangajali) — the world\'s largest silver vessels',
      'The royal family still resides in part of the complex',
    ]
  },
  'gateway': {
    title: 'Gateway of India',
    state: 'Maharashtra',
    location: 'Mumbai, Maharashtra',
    category: 'Historical Monument',
    bestTime: 'Nov – Feb',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&q=80',
    desc: 'The Gateway of India is an arch-monument built in the early 20th century in the city of Mumbai, India. The monument was erected to commemorate the landing of King George V and Queen Mary at Apollo Bunder on their visit to India in 1911. The foundation stone for the Gateway of India was laid on 31st March 1913. It is now used as a symbolic boating point and is a prominent tourist attraction in the city.',
    highlights: [
      'Built in Indo-Saracenic architectural style',
      'Standing 26 metres tall at the waterfront of the Arabian Sea',
      'The last British troops left India through this gate in 1948',
      'Gateway to Elephanta Island boat trips depart from here',
    ]
  },
  'kerala': {
    title: 'Kerala Backwaters',
    state: 'Kerala',
    location: 'Alleppey (Alappuzha), Kerala',
    category: 'Natural & Cultural Landscape',
    bestTime: 'Sep – Mar',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80',
    desc: 'The Kerala Backwaters are a network of interconnected canals, rivers, lakes, and inlets formed by major rivers and surrounding sea. They stretch for hundreds of kilometres, total about 900 km of waterways. The backwaters are unique to Kerala and were formed by the action of waves and shore currents creating low barrier islands between the sea and the mainland. A houseboat (Kettuvallam) cruise is the most popular way to explore.',
    highlights: [
      'Over 900 km of tranquil interconnected waterways',
      'Traditional Kerala rice houseboat (Kettuvallam) cruises',
      'Verdant paddy fields, coconut palms and mangroves',
      'Famous Nehru Trophy Boat Race held in August each year',
    ]
  },
  'golden-temple': {
    title: 'Golden Temple',
    state: 'Punjab',
    location: 'Amritsar, Punjab',
    category: 'Religious & Spiritual Site',
    bestTime: 'Oct – Mar',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80',
    desc: 'The Harmandir Sahib, also known as Darbar Sahib, and informally referred to as the Golden Temple, is the holiest Gurdwara, the most sacred site of Sikhism, located in Amritsar, Punjab, India. The Gurdwara is built around a man-made pool (sarovar) that was completed by the fourth Sikh Guru, Guru Ram Das, in 1577. The temple is also open to all regardless of caste, creed, gender or religion.',
    highlights: [
      'Covered in 750 kg of pure gold — shimmering reflection in the holy pond',
      'Free langar (community kitchen) serves 100,000+ meals daily',
      'Amrit Sarovar — the sacred pool with healing properties',
      'Most visited place in India, surpassing the Taj Mahal in footfall',
    ]
  },
  'qutub': {
    title: 'Qutub Minar',
    state: 'Delhi',
    location: 'New Delhi, Delhi',
    category: 'UNESCO World Heritage Site',
    bestTime: 'Oct – Mar',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80',
    desc: 'The Qutub Minar is a minaret that forms part of the Qutb complex, a UNESCO World Heritage Site in the Mehrauli area of South Delhi. The tower is 72.5 metres (238 ft) tall with 379 stairs to climb. The complex includes the world\'s first mosque in India, the Quwwat-ul-Islam Mosque, and the Iron Pillar, which has stood rust-free for more than 1600 years — a metallurgical marvel of ancient India.',
    highlights: [
      'World\'s tallest brick minaret at 72.5 metres with intricate patterns',
      'India\'s first mosque, Quwwat-ul-Islam, built in 1193 AD',
      '1600-year-old Iron Pillar that hasn\'t rusted to this day',
      'A UNESCO World Heritage Site since 1993',
    ]
  },
  'charminar': {
    title: 'Charminar',
    state: 'Telangana',
    location: 'Hyderabad, Telangana',
    category: 'Historical Monument',
    bestTime: 'Oct – Feb',
    image: 'https://images.unsplash.com/photo-1626011711916-5b891b2c548e?w=800&q=80',
    desc: 'The Charminar is a monument and mosque located in Hyderabad. The landmark was built in 1591 by Muhammad Quli Qutb Shah, the fifth ruler of the Qutb Shahi dynasty. According to popular legend, Quli Qutb built the Charminar to commemorate the eradication of the deadly plague from Hyderabad. The name Charminar translates to "Four Minarets". It has 4 grand arches facing 4 cardinal directions each leading to busy bazaars.',
    highlights: [
      '4 intricately crafted minarets standing 56 metres tall',
      'A functioning mosque on the 2nd floor — the oldest in Hyderabad',
      'Laad Bazaar — famous for bangles, pearls and bridal wear',
      'Best viewed at dusk when it is illuminated with golden lights',
    ]
  },
  'hampi': {
    title: 'Hampi',
    state: 'Karnataka',
    location: 'Hospete, Karnataka',
    category: 'UNESCO World Heritage Site',
    bestTime: 'Oct – Feb',
    image: 'https://images.unsplash.com/photo-1590766940554-7d1f5ac6fcf2?w=800&q=80',
    desc: 'Hampi is an ancient village in the south Indian state of Karnataka. The ruins of Hampi — a UNESCO World Heritage Site — are now a collection of open-air temples, royal pavilions and bazaars dotting a surreal landscape with giant boulders and banana plantations. Once the glorious capital of the Vijayanagara Empire (14th–17th century), it was one of the largest cities in the medieval world with a population of over 500,000.',
    highlights: [
      'Over 1,600 ancient monuments spread across 4,187 hectares',
      'Virupaksha Temple — still an active place of worship since the 7th century',
      'The musical pillars of Vittala Temple that produce musical notes when tapped',
      'Stone Chariot of Vittala Temple — the most iconic image of Hampi',
    ]
  }
};

/* ─── Utility ───────────────────────────────────────── */
function $(id) { return document.getElementById(id); }
function slug(str) { return str.toLowerCase().trim(); }

/* ─── Navbar ────────────────────────────────────────── */
const navbar    = $('navbar');
const hamburger = $('hamburger');
const navMenu   = $('navMenu');
const navLinks  = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  $('backToTop').classList.toggle('show', window.scrollY > 400);
  highlightNavLink();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('open');
});
hamburger.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    hamburger.click();
    e.preventDefault();
  }
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
  });
});

function highlightNavLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

/* ─── Hero Particles ────────────────────────────────── */
function createParticles() {
  const container = $('heroParticles');
  if (!container) return;
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 14 + 6;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      bottom:${Math.random() * 40}%;
      animation-duration:${Math.random() * 8 + 6}s;
      animation-delay:${Math.random() * 5}s;
      opacity:${Math.random() * 0.5 + 0.2};
    `;
    container.appendChild(p);
  }
}
createParticles();

/* ─── Hero Search → scroll to destinations & filter ── */
$('searchBtn').addEventListener('click', heroSearch);
$('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') heroSearch();
});

function heroSearch() {
  const val = $('searchInput').value.trim();
  if (val.length < 1) {
    document.querySelector('#destinations').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  $('filterSearch').value = val;
  document.querySelector('#destinations').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => applyFilters(), 600);
}

/* ─── Destination Filtering ─────────────────────────── */
const cards      = document.querySelectorAll('.card');
const noResults  = $('noResults');

$('filterSearch').addEventListener('input', applyFilters);
$('stateFilter').addEventListener('change', applyFilters);
$('resetBtn').addEventListener('click', resetFilters);

function applyFilters() {
  const search = slug($('filterSearch').value);
  const state  = $('stateFilter').value;
  let visible  = 0;

  cards.forEach(card => {
    const nameMatch  = card.dataset.name.includes(search);
    const stateMatch = !state || card.dataset.state === state;
    const show       = nameMatch && stateMatch;
    card.classList.toggle('hidden', !show);
    if (show) visible++;
  });

  noResults.style.display = visible === 0 ? 'block' : 'none';
}

function resetFilters() {
  $('filterSearch').value  = '';
  $('stateFilter').value   = '';
  $('searchInput').value   = '';
  cards.forEach(c => c.classList.remove('hidden'));
  noResults.style.display  = 'none';
}

/* ─── Modal ─────────────────────────────────────────── */
const modalOverlay = $('modalOverlay');
const modalClose   = $('modalClose');

function openModal(key) {
  const d = destinationData[key];
  if (!d) return;

  $('modalImg').src          = d.image;
  $('modalImg').alt          = d.title;
  $('modalTitle').textContent = d.title;
  $('modalBadge').textContent = d.state;
  $('modalLocation').innerHTML  = `<i class="fas fa-map-pin"></i> ${d.location}`;
  $('modalCategory').innerHTML  = `<i class="fas fa-tag"></i> ${d.category}`;
  $('modalBestTime').innerHTML  = `<i class="fas fa-calendar"></i> Best: ${d.bestTime}`;
  $('modalDesc').textContent    = d.desc;

  const hl = $('modalHighlights');
  hl.innerHTML = '<h4><i class="fas fa-star" style="color:var(--saffron);margin-right:6px"></i>Highlights</h4>';
  d.highlights.forEach(h => {
    const item = document.createElement('div');
    item.className = 'highlight-item';
    item.innerHTML = `<i class="fas fa-circle-check"></i><span>${h}</span>`;
    hl.appendChild(item);
  });

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ─── Back to Top ───────────────────────────────────── */
$('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─── Contact Form Validation ───────────────────────── */
const contactForm = $('contactForm');

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  if (validateForm()) {
    submitForm();
  }
});

function getVal(id) { return $(id).value.trim(); }

function showError(fieldId, errId, msg) {
  const wrap = $(fieldId).closest('.input-wrap');
  wrap.classList.add('error');
  $(errId).textContent = msg;
}

function clearError(fieldId, errId) {
  const wrap = $(fieldId).closest('.input-wrap');
  wrap.classList.remove('error');
  $(errId).textContent = '';
}

function validateForm() {
  let valid = true;
  clearError('nameInput',    'nameError');
  clearError('emailInput',   'emailError');
  clearError('messageInput', 'messageError');

  const name    = getVal('nameInput');
  const email   = getVal('emailInput');
  const message = getVal('messageInput');

  if (!name) {
    showError('nameInput', 'nameError', 'Please enter your full name.');
    valid = false;
  } else if (name.length < 2) {
    showError('nameInput', 'nameError', 'Name must be at least 2 characters.');
    valid = false;
  }

  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    showError('emailInput', 'emailError', 'Please enter your email address.');
    valid = false;
  } else if (!emailReg.test(email)) {
    showError('emailInput', 'emailError', 'Please enter a valid email address.');
    valid = false;
  }

  if (!message) {
    showError('messageInput', 'messageError', 'Please enter your message.');
    valid = false;
  } else if (message.length < 10) {
    showError('messageInput', 'messageError', 'Message must be at least 10 characters.');
    valid = false;
  }

  return valid;
}

function submitForm() {
  const btn  = $('submitBtn');
  btn.disabled  = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

  // Simulate network request
  setTimeout(() => {
    contactForm.reset();
    btn.disabled  = false;
    btn.innerHTML = '<span class="btn-text">Send Message</span><i class="fas fa-paper-plane"></i>';
    const success = $('formSuccess');
    success.classList.add('show');
    setTimeout(() => success.classList.remove('show'), 6000);
  }, 1500);
}

// Live validation feedback on blur
['nameInput', 'emailInput', 'messageInput'].forEach(id => {
  const errId = id.replace('Input', 'Error');
  $(id).addEventListener('blur', () => {
    if ($(id).value.trim()) clearError(id, errId);
  });
  $(id).addEventListener('input', () => {
    if ($(id).closest('.input-wrap').classList.contains('error')) {
      clearError(id, errId);
    }
  });
});

/* ─── Scroll Reveal Animation ───────────────────────── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.card, .feature-card, .contact-info-item, .about-text p').forEach(el => {
  el.classList.add('fade-in-up');
  observer.observe(el);
});

/* ─── Smooth scroll for anchor links ───────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
