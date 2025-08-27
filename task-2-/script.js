  const form = document.getElementById('contactForm');
 
    form.addEventListener('submit', function(event) {
      event.preventDefault(); 
      let isValid = true;

      document.querySelectorAll('.error').forEach(el => el.textContent = "");

      const fullname = document.getElementById('fullname').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      if (fullname === "") {
        document.getElementById('nameError').textContent = "Full Name is required.";
        isValid = false;
      }

      if (email === "") {
        document.getElementById('emailError').textContent = "Email is required.";
        isValid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById('emailError').textContent = "Enter a valid email.";
        isValid = false;
      }

      if (subject === "") {
        document.getElementById('subjectError').textContent = "Subject is required.";
        isValid = false;
      }

      if (message === "") {
        document.getElementById('messageError').textContent = "Message is required.";
        isValid = false;
      }

      if (isValid) {
        alert("Form submitted successfully!");
        form.reset();
      }
    });