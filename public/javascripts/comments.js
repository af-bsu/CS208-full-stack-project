const form = document.getElementById('form');
const submitBtn = document.getElementById('submitbtn');

form.addEventListener('submit', function() {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Posting ...';
})