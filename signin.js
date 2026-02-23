// signin.js - Sign In form validation and SPA navigation

document.addEventListener('DOMContentLoaded', () => {
    const signinForm = document.getElementById('signin-form');
    const formMessage = document.querySelector('.form-message');
    if (signinForm) {
        signinForm.addEventListener('submit', e => {
            e.preventDefault();
            const email = signinForm.email.value.trim();
            const password = signinForm.password.value.trim();
            let valid = true;
            let msg = '';
            if (!/^\S+@\S+\.\S+$/.test(email)) {
                valid = false;
                msg = 'Please enter a valid email.';
            } else if (password.length < 6) {
                valid = false;
                msg = 'Password must be at least 6 characters.';
            }
            if (valid) {
                formMessage.textContent = 'Sign in successful!';
                formMessage.style.color = '#ff3c00';
                signinForm.reset();
            } else {
                formMessage.textContent = msg;
                formMessage.style.color = '#ff3c00';
            }
        });
    }
});
