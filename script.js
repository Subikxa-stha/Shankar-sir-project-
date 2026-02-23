// script.js for Street Food SPA

// utility: display order confirmation popup and bind order buttons
function enableOrderPopups() {
    const orderBtns = document.querySelectorAll('.order-btn');
    if (orderBtns.length) {
        let popup = document.querySelector('.order-popup');
        if (!popup) {
            popup = document.createElement('div');
            popup.className = 'order-popup';
            popup.innerHTML = '<div class="order-popup-content"><span class="close-popup">&times;</span><h3>Your order is placed!</h3><p>You will receive your order soon.</p></div>';
            popup.style.display = 'none';
            document.body.appendChild(popup);
            popup.querySelector('.close-popup').addEventListener('click', () => { popup.style.display = 'none'; });
            popup.addEventListener('click', e => { if (e.target === popup) popup.style.display = 'none'; });
        }
        orderBtns.forEach(btn => {
            btn.addEventListener('click', e => {
                e.preventDefault();
                popup.style.display = 'flex';
            });
        });
    }
    const orderNowBtn = document.querySelector('.order-now');
    const menuSection = document.getElementById('menu');
    if (orderNowBtn && menuSection) {
        orderNowBtn.addEventListener('click', () => {
            window.scrollTo({ top: menuSection.offsetTop - 65, behavior: 'smooth' });
            setActiveLink('menu');
        });
    }
}

// utility: link switching inside auth pages
function enableAuthSwitchLinks() {
    const authSwitchLinks = document.querySelectorAll('.auth-switch .nav-link');
    authSwitchLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const href = link.getAttribute('href').replace('#', '').toLowerCase();
            loadPage(href);
        });
    });
}

// main SPA loader
function loadPage(page) {
    let file;
    switch (page) {
        case 'menu': file = 'menu.html'; break;
        case 'about': file = 'about.html'; break;
        case 'contact': file = 'contact.html'; break;
        case 'signin': file = 'signin.html'; break;
        case 'signup': file = 'signup.html'; break;
        case 'home':
        default:
            file = 'index.html';
    }
    fetch(file)
        .then(res => res.text())
        .then(html => {
            const temp = document.createElement('div');
            temp.innerHTML = html;
            const newMain = temp.querySelector('main');
            if (newMain) document.querySelector('main').innerHTML = newMain.innerHTML;
            const footerEl = document.querySelector('.footer');
            if (footerEl && temp.querySelector('.footer')) {
                footerEl.innerHTML = temp.querySelector('.footer').innerHTML;
            }
            setActiveLink(page);
            window.scrollTo({top: 0, behavior: 'smooth'});
            const navbar = document.querySelector('.navbar');
            if (page === 'signin' || page === 'signup') {
                if (navbar) navbar.style.display = 'none';
                if (footerEl) footerEl.style.display = 'none';
            } else {
                if (navbar) navbar.style.display = '';
                if (footerEl) footerEl.style.display = '';
            }
            if (page === 'menu' || page === 'home') enableOrderPopups();
            if (page === 'contact') attachContactFormValidation();
            if (page === 'signin') { loadScript('signin.js'); setTimeout(enableAuthSwitchLinks, 100); }
            if (page === 'signup') { loadScript('signup.js'); setTimeout(enableAuthSwitchLinks, 100); }
            bindAuthButtons();
        })
        .catch(err => console.error('Error loading page', err));
}

function loadScript(src) {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    document.body.appendChild(script);
}

function attachContactFormValidation() {
    const contactForm = document.querySelector('.contact-form');
    const formMessage = document.querySelector('.form-message');
    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            const name = contactForm.name.value.trim();
            const email = contactForm.email.value.trim();
            const message = contactForm.message.value.trim();
            let valid = true;
            let msg = '';
            if (name.length < 2) { valid = false; msg = 'Please enter a valid name.'; }
            else if (!/^\S+@\S+\.\S+$/.test(email)) { valid = false; msg = 'Please enter a valid email.'; }
            else if (message.length < 5) { valid = false; msg = 'Message must be at least 5 characters.'; }
            if (valid) {
                formMessage.textContent = 'Thank you for contacting us!';
                formMessage.style.color = '#ff3c00';
                contactForm.reset();
            } else {
                formMessage.textContent = msg;
                formMessage.style.color = '#ff3c00';
            }
        });
    }
}

function bindAuthButtons() {
    const navbar = document.querySelector('.navbar');
    const footerEl = document.querySelector('.footer');
    const signInBtn = document.querySelector('.btn.signin');
    const signUpBtn = document.querySelector('.btn.signup');
        if (signInBtn) {
            signInBtn.addEventListener('click', e => {
                e.preventDefault();
                // No navigation, page removed
            });
        }
        if (signUpBtn) {
            signUpBtn.addEventListener('click', e => {
                e.preventDefault();
                // No navigation, page removed
            });
        }
}

function setActiveLink(page) {
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href').toLowerCase().includes(page));
    });
}

// initialize when DOM ready

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const navLinksContainer = document.querySelector('.nav-links');
    // setup navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const href = link.getAttribute('href').replace('#', '').toLowerCase();
            loadPage(href);
            navLinksContainer.classList.remove('open');
        });
    });
    const mobileMenuIcon = document.querySelector('.mobile-menu-icon');
    if (mobileMenuIcon) {
        mobileMenuIcon.addEventListener('click', () => {
            navLinksContainer.classList.toggle('open');
        });
    }
    bindAuthButtons();
    let initialPage = 'home';
    if (window.location.hash) initialPage = window.location.hash.replace('#','').toLowerCase();
    else {
        const filename = window.location.pathname.split('/').pop().toLowerCase();
        if (filename && filename !== 'index.html' && filename !== '') initialPage = filename.replace('.html','');
    }
    loadPage(initialPage);
});

