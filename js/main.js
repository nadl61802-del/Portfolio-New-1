let header = document.querySelector("header")

window.onscroll = function () {
    if (this.scrollY >= 50) {
        header.classList.add("active")
    } else {
        header.classList.add("active")
    }
};

const hamburger = document.getElementById('hamburger');
const links = document.querySelector('header nav .links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    links.classList.toggle('open');
});

function handleSubmit() {
    const fname = document.getElementById('fname').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!fname || !email || !message) {
        alert('Please fill in Name, Email, and Message.');
        return;
    }

    const btn = document.querySelector('.submit-btn');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
        btn.textContent = 'Message Sent ✓';
        btn.style.background = '#88c800';
        document.getElementById('successMsg').classList.add('show');
    }, 1200);
}