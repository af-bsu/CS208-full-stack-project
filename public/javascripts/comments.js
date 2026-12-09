const form = document.getElementById('form');
const submitBtn = document.getElementById('submitbtn');

// Disable submit button when clicked to prevent multiple requests
form.addEventListener('submit', function() {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Posting ...';
})