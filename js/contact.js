document.getElementById('contactForm').addEventListener('submit', function(event) {
    let valid = true;

    document.getElementById('nameError').innerText = '';
    document.getElementById('emailError').innerText = '';
    document.getElementById('subjectError').innerText = '';
    document.getElementById('messageError').innerText = '';

    const name = document.getElementById('name').value;
    if (name.trim() === '') {
        document.getElementById('nameError').innerText = 'Name is required.';
        valid = false;
    }

    const email = document.getElementById('email').value;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById('emailError').innerText = 'Please enter a valid email address.';
        valid = false;
    }

    const subject = document.getElementById('subject').value;
    if (subject.trim() === '') {
        document.getElementById('subjectError').innerText = 'Subject is required.';
        valid = false;
    }

    const message = document.getElementById('message').value;
    if (message.trim() === '') {
        document.getElementById('messageError').innerText = 'Message is required.';
        valid = false;
    }

    if (!valid) {
        event.preventDefault();
    }
});