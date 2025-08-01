// create a function to update the date and time
function updateDateTime() {
  // create a new `Date` object
  const now = new Date();
  // get the current date and time as a string
  const currentDateTime = now.toLocaleString();
  // update the `textContent` property of the `span` element with the `id` of `datetime`
  document.querySelector('#datetime').textContent = currentDateTime;
}
// call the `updateDateTime` function every second
setInterval(updateDateTime, 1000);




document.getElementById('checkoutForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const form = e.target;
    let isValid = true;

    console.log('I am here');

    // Helper functions
    const setValid = (el) => {
      el.classList.remove('is-invalid');
      el.classList.add('is-valid');
    };
    const setInvalid = (el) => {
      el.classList.remove('is-valid');
      el.classList.add('is-invalid');
      isValid = false;
    };

    // Validate required text inputs
    ['firstName', 'lastName', 'inputUsername', 'address', 'cardName', 'cardNumber', 'expiredDate', 'cvv'].forEach(id => {
      const el = document.getElementById(id);
      el.value.trim() === '' ? setInvalid(el) : setValid(el);
    });

    // Validate selects
    ['inputCountry', 'inputState'].forEach(id => {
      const el = document.getElementById(id);
      el.value === '' ? setInvalid(el) : setValid(el);
    });

    // Validate payment radio
    const paymentMethods = document.querySelectorAll('input[name="payment"]');
    const anyChecked = [...paymentMethods].some(r => r.checked);
    if (!anyChecked) {
      isValid = false;
      paymentMethods.forEach(r => r.classList.add('is-invalid'));
    } else {
      paymentMethods.forEach(r => r.classList.remove('is-invalid'));
    }

    // Validate email (gmail/yahoo only)
    const email = document.getElementById('email');
    const emailValue = email.value.trim();
    if (emailValue !== '') {
     const emailRegex = /^[\w.-]+@(?:gmail\.com|yahoo\.com)$/i;
      if (!emailRegex.test(emailValue)) {
        setInvalid(email);
      } else {
        setValid(email);
      }
    } else {
      // If email is empty, it's optional – remove validation classes
      email.classList.remove('is-invalid', 'is-valid');
    }

    // Validate card number: must be exactly 16 digits and numeric
    const cardNumber = document.getElementById('cardNumber');
    const cardValue = cardNumber.value.trim();
    if (!/^\d{16}$/.test(cardValue)) {
      setInvalid(cardNumber);
    } else {
      setValid(cardNumber);
    }

    // Validate CVV: typically 3 or 4 digits
    const cvv = document.getElementById('cvv');
    const cvvValue = cvv.value.trim();
    if (!/^\d{3,4}$/.test(cvvValue)) {
      setInvalid(cvv);
    } else {
      setValid(cvv);
    }

    // Final decision
    if (isValid) {
      alert('Form submitted successfully!');
      form.submit(); // You can change this to AJAX if needed
    } else {
      // alert('Please correct the highlighted errors.');
    }
  });