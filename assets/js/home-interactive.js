/**
 * UNLOST — Homepage Interactive Subject Explorer Modal
 * Opens structured degree, entrance exam, and career pathways for each subject tile.
 */

(function () {
  const SUBJECT_DATA = {
    physics: {
      title: 'Physics',
      tagline: 'Understand how matter, energy, space, and modern technology work from first principles.',
      degrees: ['B.S. / B.Sc. (Hons) Physics', 'B.Tech Engineering Physics', 'Integrated M.Sc. Physics (IISER / NISER)', 'B.Tech Aerospace / Mechanical'],
      exams: ['JEE Main & JEE Advanced', 'IAT (IISER Aptitude Test)', 'NEST (NISER / CEBS)', 'CUET UG'],
      careers: [
        { label: 'Physicist & Research Scientist', href: './career-details.html?id=physics-researcher' },
        { label: 'Aerospace & Aeronautical Engineer', href: './career-details.html?id=aerospace-engineer' },
        { label: 'Semiconductor & VLSI Engineer', href: './career-details.html?id=semiconductor-vlsi' }
      ],
      exploreHref: './career-explorer.html?q=Physics'
    },
    chemistry: {
      title: 'Chemistry',
      tagline: 'Design next-generation batteries, clean materials, pharmaceuticals, and sustainable industrial processes.',
      degrees: ['B.Sc. / B.S. Chemistry', 'B.Tech Chemical Engineering', 'B.Tech Materials Science & Metallurgy', 'B.Pharm / Pharmaceutical Sciences'],
      exams: ['JEE Main & JEE Advanced', 'IAT (IISER)', 'NEET UG (for Biotech/Med)', 'CUET UG'],
      careers: [
        { label: 'Chemist & Materials Scientist', href: './career-details.html?id=chemistry-materials' },
        { label: 'Bioinformatician & Computational Biologist', href: './career-details.html?id=bioinformatician' },
        { label: 'Interdisciplinary Deep-Tech Scientist', href: './career-details.html?id=academic-applied-research' }
      ],
      exploreHref: './career-explorer.html?q=Chemistry'
    },
    mathematics: {
      title: 'Mathematics',
      tagline: 'Turn logic, probability, and quantitative modeling into breakthroughs in AI, finance, and computing.',
      degrees: ['B.Stat / B.Math (ISI)', 'B.Sc. (Hons) Mathematics & Computing', 'B.Tech Mathematics & Computing', 'B.S. Data Science & Economics'],
      exams: ['ISI Admission Test', 'CMI Entrance Exam', 'JEE Main & JEE Advanced', 'CUET UG'],
      careers: [
        { label: 'Mathematician & Quantitative Researcher', href: './career-details.html?id=mathematics-quant' },
        { label: 'Data Scientist & Analytics Architect', href: './career-details.html?id=data-scientist' },
        { label: 'Investment Banker & Quant Analyst', href: './career-details.html?id=investment-banker' }
      ],
      exploreHref: './career-explorer.html?q=Data'
    },
    'computer-science': {
      title: 'Computer Science',
      tagline: 'Build intelligent software, cloud systems, AI models, and secure digital infrastructure used by millions.',
      degrees: ['B.Tech Computer Science & Engineering (CSE)', 'B.Tech Artificial Intelligence & Data Science', 'B.S. Computer Science (IISc / Plaksha)', 'BCA + MCA / Cloud Systems'],
      exams: ['JEE Main & JEE Advanced', 'BITSAT', 'UGEE (IIIT Hyderabad)', 'MHT-CET / VITEEE'],
      careers: [
        { label: 'Software Engineer / Systems Architect', href: './career-details.html?id=software-engineer' },
        { label: 'AI & Machine Learning Specialist', href: './career-details.html?id=ai-ml-specialist' },
        { label: 'Cybersecurity Analyst & Engineer', href: './career-details.html?id=cybersecurity-engineer' }
      ],
      exploreHref: './career-explorer.html?q=Software'
    },
    biology: {
      title: 'Biology',
      tagline: 'Advance human healthcare, clinical medicine, genomics, neuroscience, and computational biology.',
      degrees: ['MBBS (Bachelor of Medicine & Surgery)', 'B.S. Biological Sciences (IISc / IISER)', 'B.Tech Biotechnology & Bioinformatics', 'BDS / B.Sc. Clinical Research'],
      exams: ['NEET UG', 'IAT (IISER Aptitude Test)', 'CUET UG', 'GAT-B (Postgraduate)'],
      careers: [
        { label: 'General Physician & Internal Medicine', href: './career-details.html?id=general-physician' },
        { label: 'Clinical Neurosurgeon', href: './career-details.html?id=neurosurgeon' },
        { label: 'Bioinformatician & Computational Biologist', href: './career-details.html?id=bioinformatician' }
      ],
      exploreHref: './career-explorer.html?q=Medical'
    },
    commerce: {
      title: 'Commerce',
      tagline: 'Master financial markets, corporate strategy, accounting, public economics, and venture building.',
      degrees: ['B.Com (Hons) / B.A. (Hons) Economics', 'Chartered Accountancy (ICAI CA)', 'BBA / IPM (IIM Indore / Rohtak)', 'B.Sc. Finance & Quantitative Economics'],
      exams: ['CUET UG', 'CA Foundation (ICAI)', 'IPMAT', 'CAT (MBA)'],
      careers: [
        { label: 'Chartered Accountant (CA)', href: './career-details.html?id=chartered-accountant' },
        { label: 'Economist & Public Policy Analyst', href: './career-details.html?id=economics-policy' },
        { label: 'Entrepreneur & Venture Builder', href: './career-details.html?id=entrepreneurship' }
      ],
      exploreHref: './career-explorer.html?q=Finance'
    },
    humanities: {
      title: 'Humanities',
      tagline: 'Shape constitutional law, public governance, behavioral psychology, journalism, and visual storytelling.',
      degrees: ['B.A. LL.B (Hons) — 5-Year Integrated Law', 'B.A. (Hons) Psychology / Political Science', 'B.Des Communication & Product Design', 'B.A. Liberal Studies & Public Policy'],
      exams: ['CLAT & AILET', 'CUET UG', 'UCEED / NID DAT', 'UPSC CSE (Post-Graduation)'],
      careers: [
        { label: 'Corporate & Commercial Lawyer', href: './career-details.html?id=corporate-lawyer' },
        { label: 'Psychologist & Behavioral Scientist', href: './career-details.html?id=psychology-behavioral' },
        { label: 'Civil Services Officer (IAS / IPS / IFS)', href: './career-details.html?id=civil-servant-ias' }
      ],
      exploreHref: './career-explorer.html?q=Law'
    },
    engineering: {
      title: 'Engineering',
      tagline: 'Combine physics, math, electronics, and design to build hardware, robotics, chips, and cities.',
      degrees: ['B.Tech Electronics & Communication (ECE)', 'B.Tech Mechanical & Robotics Engineering', 'B.Arch Architecture & Urban Planning', 'B.Tech Electrical / Semiconductor Systems'],
      exams: ['JEE Main & JEE Advanced', 'BITSAT', 'NATA / JEE Paper 2 (B.Arch)', 'GATE (M.Tech / PSU)'],
      careers: [
        { label: 'Electronics & Communication Engineer', href: './career-details.html?id=ece-engineer' },
        { label: 'Robotics & Autonomous Systems Engineer', href: './career-details.html?id=robotics-engineer' },
        { label: 'Architect & Sustainable Urban Designer', href: './career-details.html?id=architecture-urban' }
      ],
      exploreHref: './career-explorer.html?q=Engineering'
    }
  };

  function initSubjectExplorer() {
    const tiles = Array.from(document.querySelectorAll('.subject-tile[data-subject]'));
    const modal = document.getElementById('subject-explorer-modal');
    if (!tiles.length || !modal) return;

    const titleEl = document.getElementById('subject-modal-title');
    const taglineEl = document.getElementById('subject-modal-tagline');
    const degreesEl = document.getElementById('subject-modal-degrees');
    const examsEl = document.getElementById('subject-modal-exams');
    const careersEl = document.getElementById('subject-modal-careers');
    const exploreLink = document.getElementById('subject-modal-explore-link');
    const closeBtn = document.getElementById('subject-modal-close');

    let lastTrigger = null;

    function openSubject(key, triggerEl) {
      const info = SUBJECT_DATA[key];
      if (!info) return;
      lastTrigger = triggerEl || null;

      if (titleEl) titleEl.textContent = info.title + ' Pathways';
      if (taglineEl) taglineEl.textContent = info.tagline;

      if (degreesEl) {
        degreesEl.innerHTML = info.degrees
          .map((d) => `<li>${d}</li>`)
          .join('');
      }

      if (examsEl) {
        examsEl.innerHTML = info.exams
          .map((e) => `<li>${e}</li>`)
          .join('');
      }

      if (careersEl) {
        careersEl.innerHTML = info.careers
          .map(
            (c) =>
              `<a href="${c.href}" class="btn btn-outline btn-sm" style="justify-content: space-between; width: 100%;">${c.label} <span>&rarr;</span></a>`
          )
          .join('');
      }

      if (exploreLink) {
        exploreLink.setAttribute('href', info.exploreHref);
      }

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeSubject() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    tiles.forEach((tile) => {
      tile.addEventListener('click', () => {
        openSubject(tile.getAttribute('data-subject'), tile);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeSubject);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeSubject();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeSubject();
      }
    });
  }

  function initFaqAccordion() {
    const items = Array.from(document.querySelectorAll('#home-faq-list .faq-item'));
    if (!items.length) return;
    items.forEach((item, idx) => {
      const trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;
      if (idx === 0) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        items.forEach((other) => {
          other.classList.remove('is-open');
          const t = other.querySelector('.faq-trigger');
          if (t) t.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function bootHomeInteractive() {
    initSubjectExplorer();
    initFaqAccordion();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootHomeInteractive);
  } else {
    bootHomeInteractive();
  }
})();
