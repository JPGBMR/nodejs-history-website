document.addEventListener('DOMContentLoaded', () => {
    const timelineData = [
        { year: '2009', title: 'Node.js Born', description: 'Ryan Dahl presents Node.js at JSConf EU, introducing event-driven I/O for JavaScript.' },
        { year: '2010', title: 'npm Registry Launch', description: 'The npm package manager launches, revolutionizing JavaScript dependency management.' },
        { year: '2011', title: 'Windows Support', description: 'Node.js adds native Windows support, significantly expanding its reach.' },
        { year: '2013', title: 'v0.10 Release', description: 'The first major stable release brings Stream API improvements and Buffer.alloc().' },
        { year: '2014', title: 'io.js Fork', description: 'A fork called io.js appears, later merging back and accelerating development.' },
        { year: '2015', title: 'Node.js Foundation', description: 'The Node.js Foundation is formed, ensuring open governance and sustainability.' },
        { year: '2016', title: 'v6 Release', description: 'Node.js v6 brings 95% ES6 support and N-API preview for native addons.' },
        { year: '2017', title: 'v8 and Async/Await', description: 'Native async/await support transforms asynchronous programming in Node.js.' },
        { year: '2019', title: 'Node.js 12 LTS', description: 'Enterprise-ready release with Worker threads stable and improved TLS.' },
        { year: '2021', title: 'Node.js 16', description: 'New V8 engine, Timers Promises API, and improved crypto capabilities.' },
        { year: '2022', title: 'Node.js 18', description: 'Fetch API and Web Streams become stable, bringing web standards to the server.' },
        { year: '2023', title: 'Node.js 20 LTS', description: 'Experimental Permission Model and stable Test Runner introduced.' }
    ];

    const timelineContainer = document.getElementById('timeline-container');

    timelineData.forEach((item, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.innerHTML = `
            <div class="timeline-content">
                <div class="timeline-year">${item.year}</div>
                <h3 class="timeline-title">${item.title}</h3>
                <p class="timeline-desc">${item.description}</p>
            </div>
        `;
        timelineContainer.appendChild(timelineItem);
    });

    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');

    menuToggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', isOpen);
    });

    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
            if (window.innerWidth <= 768) {
                nav.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineIndexMap = new Map();
    timelineItems.forEach((item, i) => timelineIndexMap.set(item, i));

    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const idx = timelineIndexMap.get(entry.target) || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                    timelineObserver.unobserve(entry.target);
                }, idx * 80);
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    });

    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });

    const versionCards = document.querySelectorAll('.version-card');

    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                cardObserver.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    });

    versionCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.5s ease ${index * 0.06}s, transform 0.5s ease ${index * 0.06}s`;
        cardObserver.observe(card);
    });
});