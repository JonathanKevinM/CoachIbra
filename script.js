(function() {
  const form = document.getElementById('inquiryForm');
  const messageDiv = document.getElementById('formMessage');

  form.addEventListener('submit', function(e) {
    // Clear any previous message
    messageDiv.innerHTML = '';

    // Get field values
    const name = document.getElementById('name').value.trim();
    const nationality = document.getElementById('nationality').value.trim();
    const age = document.getElementById('age').value.trim();
    const weight = document.getElementById('weight').value.trim();
    const goalsChecked = document.querySelectorAll('input[name="goal"]:checked');

    // --- validation ---
    if (!name || !nationality || !age || !weight) {
      e.preventDefault(); // stop submission
      messageDiv.innerHTML = '<span class="error"><i class="fa-solid fa-circle-exclamation"></i> Please complete all required fields: Name, Nationality, Age, Body Weight.</span>';
      return;
    }

    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum <= 0 || ageNum > 120) {
      e.preventDefault();
      messageDiv.innerHTML = '<span class="error"><i class="fa-solid fa-circle-exclamation"></i> Enter a valid age between 1 and 120.</span>';
      return;
    }

    if (goalsChecked.length === 0) {
      e.preventDefault();
      messageDiv.innerHTML = '<span class="error"><i class="fa-solid fa-circle-exclamation"></i> Please select at least one fitness goal.</span>';
      return;
    }

    // If validation passes, show a brief "Sending..." message.
    // The form will continue submitting to Formspree (page redirects).
    messageDiv.innerHTML = '<span class="success"><i class="fa-regular fa-circle-check"></i> Sending your request...</span>';
    // No preventDefault() here – the form submits normally.
  });
})();