document.addEventListener('DOMContentLoaded', function () {
    const signupForm = document.getElementById('signupForm');

    if (signupForm) { // Ensure form exists before adding event listener
        signupForm.addEventListener('submit', async function (event) {
            event.preventDefault(); // Prevent default form submission

            // Get form data
            const name = document.getElementById('name').value.trim();
            const dob = document.getElementById('dob').value;
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;

            if (!name || !dob || !email || !password) {
                alert("All fields are required!");
                return;
            }

            // Create JSON body
            const userData = {
                name: name,
                dob: dob,
                email: email,
                password: password
            };

            try {
                const response = await fetch('http://localhost:3000/signup', { 
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(userData)
                });

                if (response.ok) {
                    alert('Signup successful!');
                    window.location.href = 'login.html'; // Redirect to login
                } else {
                    const errorMessage = await response.text();
                    console.error('Signup failed:', errorMessage);
                    alert(`Signup failed: ${errorMessage}`);
                }
            } catch (error) {
                console.error('Fetch error (CORS or network issue?):', error);
                alert('Signup failed. Please try again later.');
            }
        });
    }
});
