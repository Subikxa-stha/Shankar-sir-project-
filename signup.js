// signup.js - Sign Up form validation and SPA navigation

document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signup-form');
    const formMessage = document.querySelector('.form-message');
    if (signupForm) {
        signupForm.addEventListener('submit', e => {
            e.preventDefault();
            const name = signupForm.name.value.trim();
            const email = signupForm.email.value.trim();
            const password = signupForm.password.value.trim();
            let valid = true;
            let msg = '';
            if (name.length < 2) {
                valid = false;
                msg = 'Please enter a valid name.';
            } else if (!/^\S+@\S+\.\S+$/.test(email)) {
                valid = false;
                msg = 'Please enter a valid email.';
            } else if (password.length < 6) {
                valid = false;
                msg = 'Password must be at least 6 characters.';
            }
            if (valid) {
                formMessage.textContent = 'Sign up successful!';
                formMessage.style.color = '#ff3c00';
                signupForm.reset();
            } else {
                formMessage.textContent = msg;
                formMessage.style.color = '#ff3c00';
            }
        });
    }
});
