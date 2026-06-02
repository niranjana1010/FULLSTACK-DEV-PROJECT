document.addEventListener('DOMContentLoaded', function () {
    const loginForm = document.getElementById('loginForm');

    if (!loginForm) {
        console.error("Login form not found!");
        return;
    }

    loginForm.addEventListener('submit', async function (event) {
        event.preventDefault(); // Prevent default form submission

        // ✅ Fix: Corrected ID for email field
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        if (!email || !password) {
            alert("Please enter both email and password.");
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const responseData = await response.json(); // Parse JSON response

            if (response.ok) {
                alert('Login successful!');
                window.location.href = 'index.html'; // ✅ Redirect to homepage
            } else {
                alert(`Login failed: ${responseData.error}`);
            }
        } catch (error) {
            console.error('Fetch error (network or CORS issue?):', error);
            alert('Login failed. Please try again later.');
        }
    });
});
