async function test() {
    try {
        const res = await fetch('https://flipkart-backend-omega.vercel.app/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email: 'test@test.com', password: 'test' })
        });
        const data = await res.text();
        console.log('Status:', res.status);
        console.log('Response:', data);
    } catch (err) {
        console.error('Error:', err.message);
    }
}
test();
