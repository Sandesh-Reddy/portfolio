const form = document.getElementById('contact-form');
const successMsg = document.getElementById('success-msg');

form.addEventListener('submit', function (e) {
  e.preventDefault(); // Prevent page reload

  const formData = new FormData(form);

  fetch(form.action, {
    method: 'POST',
    body: formData,
    headers: {
      'Accept': 'application/json'
    }
  }).then(response => {
    if (response.ok) {
      form.reset();
      successMsg.style.display = 'block';
    } else {
      alert("Something went wrong. Please try again.");
    }
  }).catch(error => {
    alert("Error: " + error.message);
  });
});
