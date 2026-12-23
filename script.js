// ==========================================================
// 1. MOBILE MENU
// On phones, the "Menu" button shows and hides the nav links.
// ==========================================================
const toggleButton = document.querySelector('.nav-toggle');
const nav = document.querySelector('#site-nav');

// When the button is clicked, add or remove the "open" class.
// The CSS decides what "open" looks like.
toggleButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  // aria-expanded tells screen readers whether the menu is open.
  toggleButton.setAttribute('aria-expanded', isOpen);
});

// Close the menu after tapping a link, so it doesn't cover the page.
nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggleButton.setAttribute('aria-expanded', 'false');
  });
});

// Close the menu when the Escape key is pressed, and put keyboard focus back on the button.
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open');
    toggleButton.setAttribute('aria-expanded', 'false');
    toggleButton.focus();
  }
});


// ==========================================================
// 2. "OPEN NOW" MESSAGE
// Checks the visitor's current day and time against the shop's hours.
// Note: this uses the visitor's own clock, which is fine for a demo.
// ==========================================================

// Hours as [open hour, close hour] in 24-hour time. Keys are days (0 = Sunday).
// Saturday opens at 7:30, so we use 7.5 to mean 7:30.
const hours = {
  0: [8, 15],     // Sunday
  1: [6.5, 18],   // Monday
  2: [6.5, 18],
  3: [6.5, 18],
  4: [6.5, 18],
  5: [6.5, 18],   // Friday
  6: [7.5, 17],   // Saturday
};

function updateOpenStatus() {
  const now = new Date();
  const day = now.getDay();                           // 0 to 6
  const time = now.getHours() + now.getMinutes() / 60; // e.g. 14:30 becomes 14.5
  const [open, close] = hours[day];

  const status = document.querySelector('#open-status');
  status.textContent = (time >= open && time < close)
    ? "We're open right now."
    : "We're closed right now. See our hours below.";
}

updateOpenStatus();


// ==========================================================
// 3. CONTACT FORM
// Sends the message to Formspree (the form's "action" URL) without leaving the page,
// then shows whether it worked.
// ==========================================================
const form = document.querySelector('#contact-form');
const note = document.querySelector('#form-note');

// "async" lets us use "await" inside: wait for Formspree to answer before moving on.
form.addEventListener('submit', async (event) => {
  event.preventDefault();   // stops the browser from leaving the page to submit the form
  const name = form.elements.name.value;
  const button = form.querySelector('button');

  button.disabled = true;   // stops double-clicks from sending the message twice
  note.textContent = 'Sending...';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),                 // collects every field in the form
      headers: { Accept: 'application/json' },  // asks Formspree for a short reply instead of a web page
    });

    if (response.ok) {
      note.textContent = `Thanks, ${name}! Your message was sent. We'll get back to you soon.`;
      form.reset();         // clears the fields
    } else {
      note.textContent = "Sorry, your message couldn't be sent. Please try again, or give us a call.";
    }
  } catch (error) {
    // fetch() itself fails when there's no internet connection.
    note.textContent = "Sorry, your message couldn't be sent. Check your connection and try again.";
  }

  button.disabled = false;
});