// Typing effect for the headline
/*const typingEffect = document.getElementById('typing-effect');
const text = "Jay Raj";
let index = 0;

function typeWriter() {
    if (index < text.length) {
        typingEffect.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 150);
    }
}   */

// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
});

// Contact form handling
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simple validation
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (name === '' || email === '' || message === '') {
        alert('Please fill in all fields.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Show thank you message
    document.getElementById('thank-you').classList.remove('d-none');
    document.getElementById('contact-form').reset();
    
    // Hide thank you message after 5 seconds
    setTimeout(() => {
        document.getElementById('thank-you').classList.add('d-none');
    }, 5000);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Initialize typing effect when page loads
window.addEventListener('load', typeWriter);
