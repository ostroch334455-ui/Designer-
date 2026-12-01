// بيانات تجريبية للموقع؛ تُنسخ إلى التخزين المحلي عند أول استخدام للوحة الإدارة.
const initialContent = {
  services: [
    { id: 's1', title: 'تصميم المنازل', description: 'مساحات سكنية مدروسة تجمع الدفء والوظيفة في تفاصيلها اليومية.', icon: '⌂' },
    { id: 's2', title: 'تصميم الفلل', description: 'حلول متكاملة للفلل، من توزيع الفراغات إلى اختيار المواد والتشطيبات.', icon: '◇' },
    { id: 's3', title: 'المكاتب والشركات', description: 'بيئات عمل تعكس هوية علامتك وتدعم الإبداع والإنتاجية.', icon: '▤' },
    { id: 's4', title: 'التصميم ثلاثي الأبعاد', description: 'تصوّر واقعي للمساحة يساعدك على رؤية التفاصيل قبل التنفيذ.', icon: '▧' },
    { id: 's5', title: 'الإشراف والتنفيذ', description: 'متابعة دقيقة للموقع والخامات وجودة التنفيذ حتى التسليم.', icon: '⌁' }
  ],
  projects: [
    { id: 'p1', title: 'تصور مساحة سكنية ١', description: 'تصور بصري توضيحي بألوان هادئة وخامات طبيعية.', category: 'residential', categoryName: 'سكني', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85' },
    { id: 'p2', title: 'تصور مساحة سكنية ٢', description: 'إلهام بصري لغرفة معيشة معاصرة وإضاءة طبيعية.', category: 'residential', categoryName: 'سكني', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85' },
    { id: 'p3', title: 'تصور مساحة تجارية ١', description: 'مثال توضيحي لمساحة عمل بتوزيع مفتوح.', category: 'commercial', categoryName: 'تجاري', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85' },
    { id: 'p4', title: 'تصور مساحة سكنية ٣', description: 'لوحة إلهامية تجمع الدرجات الترابية والتفاصيل البسيطة.', category: 'residential', categoryName: 'سكني', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85' },
    { id: 'p5', title: 'تصور مساحة لفيلا', description: 'مرجع بصري لأفكار المساحات السكنية الواسعة.', category: 'villa', categoryName: 'فلل', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85' },
    { id: 'p6', title: 'تصور مساحة تجارية ٢', description: 'إلهام بصري لبيئة عمل هادئة وعملية.', category: 'commercial', categoryName: 'تجاري', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85' },
    { id: 'p7', title: 'تصور مساحة سكنية ٤', description: 'مثال بصري لتنسيق مريح بأقمشة وخامات دافئة.', category: 'residential', categoryName: 'سكني', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85' },
    { id: 'p8', title: 'تصور مساحة لفيلا ٢', description: 'مرجع إلهامي لتوازن التفاصيل المعمارية والداخلية.', category: 'villa', categoryName: 'فلل', image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85' }
  ],
  articles: [
    { id: 'a1', title: 'كيف تختار لوحة ألوان تعيش معك طويلًا؟', description: 'خطوات عملية لبناء لوحة متوازنة تبدأ من الضوء الطبيعي، وتنسجم مع خامات المكان وشخصيته.', categoryName: 'دليل الألوان', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85' },
    { id: 'a2', title: 'الهدوء المدروس: ملامح التصميم المعاصر', description: 'كيف تمنح المساحة البسيطة عمقًا بصريًا من خلال الخامات والإضاءة والتفاصيل الدقيقة؟', categoryName: 'اتجاهات التصميم', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85' },
    { id: 'a3', title: 'خمس أفكار تجعل منزلك أكثر دفئًا', description: 'من توزيع الإضاءة إلى اختيار الأقمشة الطبيعية، تفاصيل صغيرة تصنع فرقًا كبيرًا في المنزل.', categoryName: 'نصائح منزلية', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85' }
  ]
};

const storageKeys = {
  services: 'athar-services-v1',
  projects: 'athar-projects-v2',
  articles: 'athar-articles-v1',
  theme: 'athar-theme-v2'
};

function readCollection(collection) {
  try {
    const saved = localStorage.getItem(storageKeys[collection]);
    if (!saved) return initialContent[collection];
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.every((item) => item && typeof item === 'object')) return parsed;
    console.error(`بيانات ${collection} المحفوظة ليست قائمة صالحة؛ ستُعرض البيانات الافتراضية.`);
    return initialContent[collection];
  } catch (error) {
    console.error(`تعذر قراءة بيانات ${collection} من التخزين المحلي.`, error);
    return initialContent[collection];
  }
}

function saveCollection(collection, items) {
  try {
    localStorage.setItem(storageKeys[collection], JSON.stringify(items));
    return true;
  } catch (error) {
    console.error(`تعذر حفظ بيانات ${collection} في التخزين المحلي.`, error);
    return false;
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function renderServices() {
  document.querySelectorAll('[data-managed-list="services"]').forEach((list) => {
    const items = readCollection('services');
    const limit = Number(list.dataset.limit) || items.length;
    list.innerHTML = items.slice(0, limit).map((item, index) => `
      <article class="service-card reveal is-visible">
        <div class="service-number"><span>${String(index + 1).padStart(2, '0')}</span><span class="service-icon" aria-hidden="true">${escapeHtml(item.icon || '◇')}</span></div>
        <h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p>
      </article>`).join('');
  });
}

function renderProjects() {
  document.querySelectorAll('[data-managed-list="projects"]').forEach((list) => {
    const items = readCollection('projects');
    const limit = Number(list.dataset.limit) || items.length;
    const visibleItems = items.slice(0, limit);
    if (!visibleItems.length) {
      list.innerHTML = '<p class="empty-state">لا توجد مشاريع لعرضها حاليًا.</p>';
      return;
    }

    list.innerHTML = visibleItems.map((item) => {
      const category = escapeHtml(item.category || 'residential');
      const categoryName = escapeHtml(item.categoryName || 'سكني');
      const image = escapeHtml(item.image || initialContent.projects[0].image);
      if (list.dataset.details === 'true') {
        const projectFacts = item.date
          ? `<span>تاريخ التنفيذ: <strong>${escapeHtml(item.date)}</strong></span>`
          : '<span>الحالة: <strong>تصور توضيحي — غير منفذ</strong></span>';
        return `<article class="project-card reveal is-visible" data-category="${category}">
          <img src="${image}" alt="${escapeHtml(item.title)}" loading="lazy">
          <div class="project-card-copy"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p>
            <div class="project-facts"><span>المساحة: <strong>${escapeHtml(item.area || 'غير محددة')}</strong></span>${projectFacts}</div>
          </div></article>`;
      }
      return `<article class="portfolio-card reveal is-visible" data-category="${category}">
        <div class="portfolio-image"><img src="${image}" alt="صورة إلهامية لمساحة ${categoryName} — تصور غير منفذ" loading="lazy"></div>
        <div class="portfolio-meta"><div><h3>${escapeHtml(item.title)}</h3><p>${categoryName} · ${escapeHtml(item.description)}</p></div><span>${escapeHtml(item.date || 'تصور توضيحي')}</span></div>
      </article>`;
    }).join('');
  });
}

function renderArticles() {
  document.querySelectorAll('[data-managed-list="articles"]').forEach((list) => {
    const items = readCollection('articles');
    list.innerHTML = items.length ? items.map((item) => `
      <article class="article-card reveal is-visible">
        <img src="${escapeHtml(item.image || initialContent.articles[0].image)}" alt="${escapeHtml(item.title)}" loading="lazy">
        <div class="article-copy"><span class="article-category">${escapeHtml(item.categoryName || 'أفكار وإلهام')}</span>
          <h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p><div class="article-meta">${escapeHtml(item.date || 'مقال إرشادي')}</div>
        </div></article>`).join('') : '<p class="empty-state">لا توجد مقالات لعرضها حاليًا.</p>';
  });
}

function updateContent() {
  renderServices();
  renderProjects();
  renderArticles();
  observeReveals();
}

function observeReveals() {
  const targets = document.querySelectorAll('.reveal:not([data-reveal-observed])');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((element) => element.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  targets.forEach((element) => {
    element.dataset.revealObserved = 'true';
    observer.observe(element);
  });
}

function initializeNavigation() {
  const currentPage = document.body.dataset.page;
  const currentLink = document.querySelector(`.main-nav a[href="${currentPage === 'home' ? 'index' : currentPage}.html"]`);
  if (currentLink) {
    currentLink.classList.add('is-current');
    currentLink.setAttribute('aria-current', 'page');
  }

  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    nav?.classList.toggle('is-open', open);
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'فتح القائمة');
  }));
}

function initializeTheme() {
  const toggle = document.querySelector('.theme-toggle');
  let theme = 'dark';
  try {
    theme = localStorage.getItem(storageKeys.theme) || 'dark';
  } catch (error) {
    console.error('تعذر قراءة تفضيل المظهر من التخزين المحلي.', error);
  }
  document.body.classList.toggle('dark-mode', theme === 'dark');
  toggle?.setAttribute('aria-label', theme === 'dark' ? 'التبديل إلى المظهر الفاتح' : 'التبديل إلى المظهر الداكن');
  toggle?.addEventListener('click', () => {
    const dark = document.body.classList.toggle('dark-mode');
    try {
      localStorage.setItem(storageKeys.theme, dark ? 'dark' : 'light');
    } catch (error) {
      console.error('تعذر حفظ تفضيل المظهر.', error);
    }
    toggle.setAttribute('aria-label', dark ? 'التبديل إلى المظهر الفاتح' : 'التبديل إلى المظهر الداكن');
  });
}

function initializeScrollControls() {
  const header = document.querySelector('.site-header');
  const button = document.querySelector('.back-to-top');
  const update = () => {
    const scrolled = window.scrollY > 24;
    header?.classList.toggle('is-scrolled', scrolled);
    button?.classList.toggle('is-visible', window.scrollY > 360);
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
  button?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.querySelectorAll('[data-year]').forEach((element) => { element.textContent = new Date().getFullYear(); });
}

function initializeFilters() {
  const filters = document.querySelectorAll('.filter-button');
  const projectList = document.querySelector('.portfolio-page-grid');
  if (!filters.length || !projectList) return;

  filters.forEach((button) => button.addEventListener('click', () => {
    filters.forEach((filter) => {
      const active = filter === button;
      filter.classList.toggle('is-active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    const category = button.dataset.filter;
    projectList.querySelectorAll('.portfolio-card').forEach((card) => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    });
  }));
  filters[0].setAttribute('aria-pressed', 'true');
}

function initializeContactForm() {
  const form = document.querySelector('.contact-form');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const feedback = form.querySelector('.form-feedback');
    if (feedback) {
      feedback.textContent = 'تم التحقق من البيانات فقط. يتطلب إرسال الرسائل ربط النموذج بخدمة خلفية قبل النشر.';
      feedback.setAttribute('role', 'status');
    }
    form.reset();
  });
}

function createAdminDialog() {
  const dialog = document.createElement('dialog');
  dialog.className = 'admin-dialog';
  dialog.setAttribute('aria-labelledby', 'admin-title');
  dialog.innerHTML = `
    <div class="admin-panel">
      <div class="admin-top"><div><span class="eyebrow">إدارة المحتوى</span><h2 id="admin-title">لوحة أثر</h2><p class="admin-guidance">أدخل بيانات موثّقة فقط. التصورات الافتراضية في المعرض ليست مشاريع منفّذة.</p></div><button class="admin-close" type="button" aria-label="إغلاق">×</button></div>
      <form class="admin-form">
        <label for="admin-type">نوع المحتوى</label>
        <select id="admin-type" name="type"><option value="projects">مشروع</option><option value="services">خدمة</option><option value="articles">مقال</option></select>
        <input name="title" type="text" placeholder="العنوان (استخدم بيانات حقيقية فقط)" required maxlength="100">
        <input name="description" type="text" placeholder="وصف مختصر" required maxlength="240">
        <input name="categoryName" type="text" placeholder="التصنيف (اختياري)" maxlength="40">
        <input name="area" type="text" placeholder="المساحة الموثقة — للمشاريع فقط" maxlength="30">
        <input name="date" type="text" placeholder="تاريخ التنفيذ الموثق — للمشاريع فقط" maxlength="40">
        <input name="image" type="url" placeholder="رابط الصورة (https://...)" aria-label="رابط الصورة">
        <button class="button button-gold" type="submit">إضافة محتوى <span aria-hidden="true">↗</span></button>
        <p class="admin-status" aria-live="polite"></p>
      </form>
      <div class="admin-list" aria-live="polite"></div>
    </div>`;
  document.body.append(dialog);
  const closeButton = dialog.querySelector('.admin-close');
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => document.querySelector('.admin-trigger')?.focus());

  const typeSelect = dialog.querySelector('[name="type"]');
  const form = dialog.querySelector('.admin-form');
  const list = dialog.querySelector('.admin-list');
  const status = dialog.querySelector('.admin-status');

  function populateList() {
    const collection = typeSelect.value;
    const content = readCollection(collection);
    list.innerHTML = content.length ? content.map((item) => `
      <div class="admin-row"><span>${escapeHtml(item.title)}</span><button type="button" data-delete-id="${escapeHtml(item.id)}" aria-label="حذف ${escapeHtml(item.title)}">حذف</button></div>
    `).join('') : '<p class="empty-state">لا يوجد محتوى في هذه القائمة.</p>';
    list.querySelectorAll('[data-delete-id]').forEach((button) => button.addEventListener('click', () => {
      const remaining = readCollection(collection).filter((item) => item.id !== button.dataset.deleteId);
      if (!saveCollection(collection, remaining)) {
        status.textContent = 'تعذر حفظ التغيير. تحقق من مساحة التخزين في المتصفح.';
        return;
      }
      status.textContent = 'تم حذف المحتوى.';
      updateContent();
      populateList();
    }));
  }

  typeSelect.addEventListener('change', () => {
    form.querySelector('[name="area"]').hidden = typeSelect.value !== 'projects';
    populateList();
    status.textContent = '';
  });
  form.querySelector('[name="area"]').hidden = true;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const collection = typeSelect.value;
    const categoryName = String(values.get('categoryName') || '').trim();
    const item = {
      id: `${collection}-${Date.now()}`,
      title: String(values.get('title')).trim(),
      description: String(values.get('description')).trim(),
      categoryName: categoryName || (collection === 'articles' ? 'أفكار وإلهام' : 'سكني'),
      date: String(values.get('date') || '').trim(),
      image: String(values.get('image') || '').trim()
    };
    if (collection === 'projects') {
      item.category = categoryName.includes('فلل') ? 'villa' : categoryName.includes('تجاري') ? 'commercial' : 'residential';
      item.area = String(values.get('area') || '').trim() || '—';
    } else if (collection === 'services') {
      item.icon = '◇';
    }
    const updated = [...readCollection(collection), item];
    if (!saveCollection(collection, updated)) {
      status.textContent = 'تعذر حفظ المحتوى. تحقق من مساحة التخزين في المتصفح.';
      return;
    }
    status.textContent = 'تمت الإضافة وحفظ التغييرات على هذا الجهاز.';
    form.reset();
    form.querySelector('[name="area"]').hidden = true;
    updateContent();
    populateList();
  });
  document.querySelectorAll('.admin-trigger').forEach((button) => button.addEventListener('click', () => {
    populateList();
    if (!dialog.open) dialog.showModal();
  }));
  populateList();
}

document.addEventListener('DOMContentLoaded', () => {
  initializeNavigation();
  initializeTheme();
  initializeScrollControls();
  initializeFilters();
  initializeContactForm();
  updateContent();
  createAdminDialog();
});
