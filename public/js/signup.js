
const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('message');

    try {
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message;
            message.className = 'text-sm text-red-600 mt-3';
            return;
        }

        message.textContent = 'Account created successfully! Redirecting to login...';
        message.className = 'text-sm text-green-600 mt-3';

        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);

    } catch (error) {
        message.textContent = 'Something went wrong. Please try again.';
        message.className = 'text-sm text-red-600 mt-3';
    }
});
