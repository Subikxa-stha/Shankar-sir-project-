// contact.js - Contact form validation for Street Food

document.addEventListener('DOMContentLoaded', () => {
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
            if (name.length < 2) {
                valid = false;
                msg = 'Please enter a valid name.';
            } else if (!/^\S+@\S+\.\S+$/.test(email)) {
                valid = false;
                msg = 'Please enter a valid email.';
            } else if (message.length < 5) {
                valid = false;
                msg = 'Message must be at least 5 characters.';
            }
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
});
