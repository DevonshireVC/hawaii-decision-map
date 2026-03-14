/* ============================================
   HAWAII DECISION MAP — INTERACTIVE LOGIC
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- NAVIGATION ----
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navAnchors = document.querySelectorAll('.nav-links a');

  // Scroll effect on navbar
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Mobile toggle
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close mobile nav on link click
  navAnchors.forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  // Active link highlighting
  const sections = document.querySelectorAll('.section');
  const observerOptions = { rootMargin: '-30% 0px -70% 0px' };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }, observerOptions);

  sections.forEach(s => observer.observe(s));

  // ---- EXPERIENCE CLUSTER TABS ----
  const clusterTabs = document.querySelectorAll('.cluster-tab');
  const clusterContents = document.querySelectorAll('.cluster-content');

  clusterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      clusterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      clusterContents.forEach(c => {
        c.classList.remove('active');
        if (c.id === 'tab-' + target) {
          c.classList.add('active');
        }
      });
    });
  });

  // ---- DECISION TREE ----
  const container = document.getElementById('decisionContainer');
  const progressBar = document.getElementById('progressBar');
  const restartBtn = document.getElementById('restartBtn');

  // Decision tree data
  const tree = {
    start: {
      id: 'start',
      question: 'Which island should you spend most of your time on?',
      context: 'Let\'s figure this out together. Answer honestly based on your family\'s real preferences.',
      options: [
        { text: 'Iconic culture, history & variety of activities', emoji: '\u{1F3DB}', next: 'culture_variety' },
        { text: 'Dramatic nature & scenic adventure', emoji: '\u{1F30B}', next: 'nature_adventure' },
        { text: 'Quieter island, fewer crowds', emoji: '\u{1F334}', next: 'quiet_island' },
        { text: 'Best beaches and ocean activities', emoji: '\u{1F3C4}', next: 'beach_ocean' }
      ]
    },

    culture_variety: {
      id: 'culture_variety',
      question: 'How important is having lots of activity options nearby?',
      context: 'Think about your family of 6 \u2014 different ages, different interests.',
      options: [
        { text: 'Very important \u2014 we want options within easy reach', emoji: '\u2705', next: 'culture_easy_access' },
        { text: 'Not critical \u2014 we\'re happy with a few key experiences', emoji: '\u{1F44C}', next: 'culture_few_experiences' }
      ]
    },
    culture_easy_access: {
      id: 'culture_easy_access',
      question: 'Does your family handle winding mountain roads well?',
      context: 'Be honest \u2014 this affects which experiences you can comfortably enjoy.',
      options: [
        { text: 'We love scenic drives, winding roads are fine', emoji: '\u{1F6E3}', next: 'result_oahu_strong' },
        { text: 'Someone in the family gets car sick', emoji: '\u{1F922}', next: 'result_oahu_definite' }
      ]
    },
    culture_few_experiences: {
      id: 'culture_few_experiences',
      question: 'What sounds more appealing to the whole family?',
      context: 'Imagine your perfect vacation day.',
      options: [
        { text: 'Pearl Harbor in the morning, beach in the afternoon', emoji: '\u2693', next: 'result_oahu_culture' },
        { text: 'Sunrise on a volcano, then snorkeling a crater', emoji: '\u{1F30B}', next: 'carsick_check_maui_1' }
      ]
    },

    nature_adventure: {
      id: 'nature_adventure',
      question: 'How does your family handle winding mountain roads?',
      context: 'Maui\'s top attractions (Road to Hana: 620 curves, Haleakala: 10,000 ft of switchbacks) require mountain driving.',
      options: [
        { text: 'Bring it on! We love scenic drives', emoji: '\u26F0', next: 'nature_love_drives' },
        { text: 'Someone gets car sick on winding roads', emoji: '\u{1F922}', next: 'nature_carsick' }
      ]
    },
    nature_love_drives: {
      id: 'nature_love_drives',
      question: 'What\'s your ideal beach day?',
      context: 'Your whole family by the ocean...',
      options: [
        { text: 'Active \u2014 surfing, snorkeling, paddleboarding', emoji: '\u{1F3C4}', next: 'result_maui_adventure' },
        { text: 'Mix \u2014 some people in the water, some relaxing on sand', emoji: '\u26F1', next: 'result_maui_balanced' }
      ]
    },
    nature_carsick: {
      id: 'nature_carsick',
      question: 'Would you be okay skipping Road to Hana and doing less-winding Maui experiences instead?',
      context: 'Road to Hana is Maui\'s #1 attraction, but there are other beautiful things to do.',
      options: [
        { text: 'Yes, we can skip it and still enjoy Maui', emoji: '\u{1F44D}', next: 'result_maui_modified' },
        { text: 'If we can\'t do the top attractions, maybe pick the other island', emoji: '\u{1F914}', next: 'result_oahu_nature' }
      ]
    },

    quiet_island: {
      id: 'quiet_island',
      question: 'What excites your teenagers most?',
      context: 'You have 4 kids ages 12-18. Their excitement matters.',
      options: [
        { text: 'ATV tours, shark diving, surf lessons \u2014 action and adrenaline', emoji: '\u{1F525}', next: 'result_oahu_chill' },
        { text: 'Snorkeling a volcanic crater, waterfall hikes, sunrises', emoji: '\u{1F30A}', next: 'carsick_check_maui_2' }
      ]
    },

    beach_ocean: {
      id: 'beach_ocean',
      question: 'What\'s your ideal beach day?',
      context: 'Mom prefers beach (not water), Dad and kids want ocean activities.',
      options: [
        { text: 'Everyone together at a beach with activities nearby', emoji: '\u{1F46A}', next: 'beach_together' },
        { text: 'Beautiful, quieter beaches even if fewer activities', emoji: '\u{1F3D6}', next: 'carsick_check_maui_3' }
      ]
    },
    beach_together: {
      id: 'beach_together',
      question: 'How does your family handle winding mountain roads?',
      context: 'This affects your day-trip options beyond the beach.',
      options: [
        { text: 'No problems \u2014 we can handle anything', emoji: '\u{1F4AA}', next: 'result_oahu_beach_strong' },
        { text: 'Car sickness is an issue for some of us', emoji: '\u{1F922}', next: 'result_oahu_beach_definite' }
      ]
    },

    carsick_check_maui_1: {
      id: 'carsick_check_maui_1',
      question: 'Important question: how does your family handle winding mountain roads?',
      context: 'The volcano sunrise and many Maui experiences require curvy mountain driving.',
      options: [
        { text: 'We\'re fine with winding roads', emoji: '\u{1F44D}', next: 'result_maui_culture' },
        { text: 'Car sickness is a problem for some of us', emoji: '\u{1F922}', next: 'result_oahu_pivot' }
      ]
    },
    carsick_check_maui_2: {
      id: 'carsick_check_maui_2',
      question: 'One more key question: how does your family handle winding mountain roads?',
      context: 'Waterfall hikes and Haleakala on Maui require winding drives. This matters.',
      options: [
        { text: 'Bring it on, we love a scenic mountain drive', emoji: '\u26F0', next: 'result_maui_quiet' },
        { text: 'Someone in the family gets car sick', emoji: '\u{1F922}', next: 'result_oahu_quiet_pivot' }
      ]
    },
    carsick_check_maui_3: {
      id: 'carsick_check_maui_3',
      question: 'Does anyone in the family get car sick on winding roads?',
      context: 'Maui\'s best beaches are easier to reach, but top attractions still involve mountain roads.',
      options: [
        { text: 'Nope, we\'re good', emoji: '\u{1F44D}', next: 'result_maui_beach' },
        { text: 'Yes, car sickness is an issue', emoji: '\u{1F922}', next: 'result_either_beach' }
      ]
    },

    // ---- RESULT NODES ----
    result_oahu_definite: {
      id: 'result_oahu_definite',
      result: true,
      island: 'oahu',
      tagline: 'Oahu is your island.',
      explanation: 'With car sickness in the family AND wanting variety and easy access, Oahu is the clear winner. You get world-class activities (Kualoa Ranch, Hanauma Bay, North Shore surfing, Pearl Harbor), incredible hikes (Diamond Head, Lanikai Pillbox), and beautiful beaches \u2014 all connected by straight, easy highways. Your whole family can enjoy everything together.'
    },
    result_oahu_strong: {
      id: 'result_oahu_strong',
      result: true,
      island: 'oahu',
      tagline: 'Oahu matches your priorities perfectly.',
      explanation: 'You want variety, easy access to activities, and cultural experiences. Oahu delivers all of this within a compact, easy-to-navigate island. From Pearl Harbor to North Shore surf culture, from Diamond Head sunrise hikes to Waikiki beach activities \u2014 you\'ll never run out of things to do. And everything is a straightforward drive away.'
    },
    result_oahu_culture: {
      id: 'result_oahu_culture',
      result: true,
      island: 'oahu',
      tagline: 'Oahu\'s culture and convenience is calling.',
      explanation: 'Pearl Harbor, the Polynesian Cultural Center, Iolani Palace, and living Hawaiian culture make Oahu the cultural heart of Hawaii. Pair that with incredible beaches and ocean activities, and you have a vacation that balances enrichment with relaxation. The kids will learn something without even realizing it.'
    },
    result_oahu_nature: {
      id: 'result_oahu_nature',
      result: true,
      island: 'oahu',
      tagline: 'Oahu delivers nature without the winding roads.',
      explanation: 'Oahu has seriously underrated natural beauty \u2014 the Ko\'olau mountain range, Manoa Falls, the windward coast, and volcanic craters to hike. You get dramatic scenery without the winding cliff roads that make family members sick. Plus you still get all the bonus activities and beaches that make Oahu special.'
    },
    result_oahu_chill: {
      id: 'result_oahu_chill',
      result: true,
      island: 'oahu',
      tagline: 'Oahu can be chill AND action-packed.',
      explanation: 'Stay in Kailua or Ko Olina for a relaxed base away from Waikiki\'s bustle. Your teens will go wild for Kualoa Ranch ATVs, shark cage diving, and North Shore surf lessons. You get the quiet vibes you want with adrenaline experiences that will make your kids put down their phones. Win-win.'
    },
    result_oahu_beach_strong: {
      id: 'result_oahu_beach_strong',
      result: true,
      island: 'oahu',
      tagline: 'Oahu has the beach variety your family needs.',
      explanation: 'From the calm turquoise water of Lanikai to the surf breaks of Waikiki to the golden expanse of North Shore beaches in summer \u2014 Oahu has a beach for every mood. Mom can lounge on Lanikai while Dad and the kids surf, snorkel, and paddleboard nearby. The variety of activities near the beaches is unmatched.'
    },
    result_oahu_beach_definite: {
      id: 'result_oahu_beach_definite',
      result: true,
      island: 'oahu',
      tagline: 'Oahu keeps the whole family happy at the beach.',
      explanation: 'Car sickness plus wanting great beaches and ocean activities? Oahu is your answer. World-class beaches are easily accessible on straight roads. Mom relaxes on beautiful sand while everyone else hits the waves. Hanauma Bay for snorkeling, Waikiki for surfing, Lanikai for pure beauty \u2014 all without anyone getting queasy on the drive there.'
    },
    result_oahu_pivot: {
      id: 'result_oahu_pivot',
      result: true,
      island: 'oahu',
      tagline: 'Oahu gives you culture AND nature \u2014 minus the winding roads.',
      explanation: 'You were drawn to Maui\'s dramatic experiences, but car sickness would keep your family from enjoying Haleakala\'s switchbacks and the Road to Hana\'s 620 curves. Oahu offers its own dramatic moments \u2014 Diamond Head, the windward coast, Kualoa Valley \u2014 plus unbeatable cultural experiences, all on easy roads. Your family enjoys everything together.'
    },
    result_oahu_quiet_pivot: {
      id: 'result_oahu_quiet_pivot',
      result: true,
      island: 'oahu',
      tagline: 'Consider Oahu\'s quieter side.',
      explanation: 'You wanted quieter and nature-focused, which sounds like Maui. But car sickness changes the equation \u2014 Maui\'s top natural experiences all require winding mountain roads. Try Oahu\'s quieter side instead: stay in Kailua or on the North Shore. You get beautiful nature, world-class beaches, and plenty of teen-friendly adventures without the winding roads that would sideline half the family.'
    },
    result_maui_adventure: {
      id: 'result_maui_adventure',
      result: true,
      island: 'maui',
      tagline: 'Maui is your natural adventure playground.',
      explanation: 'You love winding roads, want dramatic nature, and want active beach days. Maui was made for your family. Drive the Road to Hana and swim under waterfalls. Watch sunrise from Haleakala at 10,000 feet. Snorkel Molokini Crater. Surf the south shore breaks. This is the raw, wild Hawaii adventure your family is looking for.'
    },
    result_maui_balanced: {
      id: 'result_maui_balanced',
      result: true,
      island: 'maui',
      tagline: 'Maui balances beauty with beach time.',
      explanation: 'Maui gives you some of Hawaii\'s most dramatic scenery (Haleakala, Road to Hana) plus gorgeous resort beaches where mom can relax while the active crew hits the water. Ka\'anapali and Wailea offer world-class sand and snorkeling right off the beach. Book a Molokini snorkel trip for the highlight reel. Since winding roads aren\'t an issue, you unlock Maui\'s full potential.'
    },
    result_maui_modified: {
      id: 'result_maui_modified',
      result: true,
      island: 'maui',
      tagline: 'Maui works \u2014 with a modified game plan.',
      explanation: 'Skip Road to Hana and focus on west Maui (Ka\'anapali, Lahaina) and south Maui (Wailea, Molokini). These areas are reached on easy roads. Take Dramamine for the Haleakala sunrise \u2014 it\'s worth it. You\'ll still get stunning beaches, great snorkeling, and the laid-back Maui vibe. Just know you\'re giving up the island\'s #1 attraction.'
    },
    result_maui_culture: {
      id: 'result_maui_culture',
      result: true,
      island: 'maui',
      tagline: 'Maui delivers unforgettable natural moments.',
      explanation: 'Since winding roads aren\'t a problem, Maui\'s spectacular experiences are fully available to you. Haleakala sunrise is a top-5 life experience. Molokini snorkeling is otherworldly. The Road to Hana is the most scenic drive in Hawaii. Add in great beaches and a relaxed vibe, and Maui rewards you with moments your family will never forget.'
    },
    result_maui_quiet: {
      id: 'result_maui_quiet',
      result: true,
      island: 'maui',
      tagline: 'Maui is your quiet, nature-rich escape.',
      explanation: 'You want quieter vibes, natural beauty, and no car sickness concerns. Maui is perfect. Fewer crowds than Oahu, dramatic landscapes at every turn, and the kind of "we\'re really in paradise" feeling that Maui does better than anywhere. Your teens will be amazed by waterfall hikes and Haleakala. Mom and Dad will love the relaxed pace.'
    },
    result_maui_beach: {
      id: 'result_maui_beach',
      result: true,
      island: 'maui',
      tagline: 'Maui\'s beaches are picture-perfect.',
      explanation: 'Ka\'anapali, Wailea, and Big Beach are some of the most beautiful stretches of sand in Hawaii. They\'re less crowded than Oahu\'s beaches, with calm water and stunning scenery. Since car sickness isn\'t an issue, you can also do Molokini snorkeling, Haleakala sunrise, and the Road to Hana on your non-beach days. Best of both worlds.'
    },
    result_either_beach: {
      id: 'result_either_beach',
      result: true,
      island: 'oahu',
      tagline: 'Both islands have amazing beaches, but Oahu edges ahead for your family.',
      explanation: 'You were leaning toward beautiful, quieter beaches \u2014 and Maui has incredible ones. But with car sickness in the mix, you\'d miss out on Maui\'s non-beach highlights. On Oahu, you get gorgeous beaches (Lanikai, Kailua, North Shore) that are also quieter than Waikiki, PLUS easy access to all the other activities on straight roads. The beaches are slightly more crowded, but the total experience is better for your family.'
    }
  };

  let currentStep = 0;
  const totalSteps = 4;

  function sanitizeText(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.textContent;
  }

  function renderNode(nodeId) {
    const node = tree[nodeId];
    if (!node) return;

    const existing = container.querySelector('.decision-node, .decision-result');
    if (existing) {
      existing.classList.add('exit');
      setTimeout(() => {
        buildNode(node);
      }, 300);
    } else {
      buildNode(node);
    }
  }

  function buildNode(node) {
    // Clear container safely
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    if (node.result) {
      currentStep = totalSteps;
      updateProgress();
      restartBtn.style.display = 'block';

      const div = document.createElement('div');
      div.className = 'decision-result';

      const islandDiv = document.createElement('div');
      islandDiv.className = 'result-island ' + node.island;
      islandDiv.textContent = node.island === 'oahu' ? '\u{1F3D9} Oahu' : '\u{1F30B} Maui';
      div.appendChild(islandDiv);

      const taglineDiv = document.createElement('div');
      taglineDiv.className = 'result-tagline';
      taglineDiv.textContent = node.tagline;
      div.appendChild(taglineDiv);

      const explanationP = document.createElement('p');
      explanationP.className = 'result-explanation';
      explanationP.textContent = node.explanation;
      div.appendChild(explanationP);

      container.appendChild(div);
    } else {
      const div = document.createElement('div');
      div.className = 'decision-node';

      const questionDiv = document.createElement('div');
      questionDiv.className = 'decision-question';
      questionDiv.textContent = node.question;
      div.appendChild(questionDiv);

      if (node.context) {
        const contextP = document.createElement('p');
        contextP.className = 'decision-context';
        contextP.textContent = node.context;
        div.appendChild(contextP);
      }

      const optionsDiv = document.createElement('div');
      optionsDiv.className = 'decision-options';

      node.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'decision-btn';
        btn.dataset.next = opt.next;

        const emojiSpan = document.createElement('span');
        emojiSpan.className = 'btn-emoji';
        emojiSpan.textContent = opt.emoji;
        btn.appendChild(emojiSpan);

        const textNode = document.createTextNode(opt.text);
        btn.appendChild(textNode);

        btn.addEventListener('click', () => {
          currentStep++;
          updateProgress();
          renderNode(btn.dataset.next);
        });

        optionsDiv.appendChild(btn);
      });

      div.appendChild(optionsDiv);
      container.appendChild(div);
    }
  }

  function updateProgress() {
    const pct = Math.min((currentStep / totalSteps) * 100, 100);
    progressBar.style.width = pct + '%';
  }

  function resetTree() {
    currentStep = 0;
    updateProgress();
    restartBtn.style.display = 'none';
    renderNode('start');
  }

  restartBtn.addEventListener('click', resetTree);

  // Initialize decision tree
  renderNode('start');

  // ---- SCROLL ANIMATIONS ----
  const animateOnScroll = () => {
    const elements = document.querySelectorAll(
      '.snapshot-card, .experience-card, .teen-card, .analysis-card, .verdict-path, .final-verdict, .car-sickness-callout, .spectrum-wrapper'
    );

    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight * 0.88) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  };

  const initScrollAnimations = () => {
    const elements = document.querySelectorAll(
      '.snapshot-card, .experience-card, .teen-card, .analysis-card, .verdict-path, .final-verdict, .car-sickness-callout, .spectrum-wrapper'
    );
    elements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    animateOnScroll();
  };

  initScrollAnimations();
  window.addEventListener('scroll', animateOnScroll, { passive: true });

  // ---- SMOOTH SCROLL FOR NAV LINKS ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 72;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});
