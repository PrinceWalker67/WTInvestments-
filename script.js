/*
  ================================================================
  SCRIPT.JS — Walker Thompson Investments Limited
  ================================================================
  This file controls the BEHAVIOUR of the page — things that happen
  in response to user actions or as time passes.

  JavaScript (JS) is the only programming language that runs directly
  in the browser. While HTML gives structure and CSS gives style,
  JS makes the page interactive and dynamic.

  HOW THIS FILE IS USED:
  It's loaded at the bottom of index.html with:
    <script src="script.js"></script>

  By placing it at the bottom of the HTML, we ensure all the page
  elements have finished loading before our JS tries to interact with them.
================================================================
*/


/* ================================================================
   SCROLL REVEAL ANIMATION
   ================================================================
   This makes elements with the class "reveal" fade in and slide up
   as the user scrolls down the page, rather than all appearing
   at once when the page first loads.

   HOW IT WORKS:
   1. Elements start hidden (opacity: 0) — set in styles.css
   2. We use an "IntersectionObserver" to watch when each element
      becomes visible in the viewport (the visible area of the screen)
   3. When an element enters the viewport, we add the CSS class "visible"
   4. In styles.css, .reveal.visible sets opacity: 1 and moves it
      to its natural position — the CSS transition makes it smooth
================================================================ */

// querySelectorAll finds ALL elements on the page with class="reveal"
// and returns them as a NodeList (like an array)
const reveals = document.querySelectorAll('.reveal');

// IntersectionObserver is a built-in browser tool that efficiently
// watches elements and fires a callback when they enter/exit the viewport.
// It's much better than the old approach of listening to scroll events,
// because it doesn't run code on every single scroll pixel.
const observer = new IntersectionObserver(

  // This is the "callback function" — it runs whenever an observed
  // element enters or exits the viewport. "entries" is an array of
  // all the elements that changed state since the last check.
  (entries) => {
    entries.forEach(e => {
      // e.isIntersecting is true when the element is visible in the viewport
      if (e.isIntersecting) {
        // Add the "visible" CSS class to trigger the fade-in animation
        e.target.classList.add('visible');

        // Stop watching this element — it's already animated in,
        // so we don't need to observe it anymore. This saves memory and processing.
        observer.unobserve(e.target);
      }
    });
  },

  // Options object — configures how the observer behaves
  {
    threshold: 0.12
    // threshold: 0.12 means the callback fires when 12% of the element
    // is visible in the viewport. 0 = fires as soon as any part is visible,
    // 1 = fires only when the element is 100% visible.
  }
);

// Loop through all "reveal" elements and start watching each one.
// The observer will now fire whenever any of them enters the viewport.
reveals.forEach(el => observer.observe(el));


/* ================================================================
   CONTACT FORM SUBMISSION HANDLER
   ================================================================
   This handles what happens when the user clicks "Send Message".

   In index.html the form has: onsubmit="handleSubmit(event)"
   This means when the form is submitted, the browser calls this function
   and passes an "event" object with details about what happened.
================================================================ */

function handleSubmit(e) {
  // e.preventDefault() stops the form's default behaviour.
  // By default, submitting a form reloads the page or navigates away.
  // We prevent that so we can handle it ourselves in JavaScript.
  e.preventDefault();

  // Find the submit button inside the form that was submitted.
  // e.target refers to the <form> element that triggered the event.
  // querySelector finds the first <button> element inside it.
  const btn = e.target.querySelector('button');

  // Save the original button text so we can restore it later
  const orig = btn.textContent;

  // Update the button to give the user feedback that their message was sent.
  // \u2713 is the Unicode character for a ✓ checkmark
  btn.textContent = 'Message Sent \u2713';

  // Change the button background to green to reinforce the success message
  btn.style.background = '#2d7a4f';

  // After 3 seconds (3000 milliseconds), reset everything back to normal.
  // setTimeout(function, delay) runs a function after a delay.
  setTimeout(() => {
    btn.textContent = orig;    // Restore original button text
    btn.style.background = ''; // Remove the inline style (reverts to CSS default)
    e.target.reset();          // Clear all the form fields
  }, 3000); // 3000ms = 3 seconds
}


/* ================================================================
   NAVIGATION BAR SCROLL EFFECT
   ================================================================
   This makes the navigation bar's background become more opaque
   (less see-through) as the user scrolls down the page.

   When the user is at the very top, the navbar is slightly transparent
   so it blends with the hero section. Once they scroll down, the
   navbar becomes more solid so it's readable over any content behind it.
================================================================ */

// Get a reference to the <nav> element in the HTML
const nav = document.querySelector('nav');

// Add an event listener to the window (the browser window itself).
// 'scroll' fires continuously as the user scrolls.
window.addEventListener('scroll', () => {

  // window.scrollY is how many pixels the page has been scrolled vertically.
  // If scrolled more than 60px, use the more opaque background.
  // The ternary operator (condition ? valueIfTrue : valueIfFalse)
  // is a compact way to write an if/else statement.
  nav.style.background = window.scrollY > 60
    ? 'rgba(10,22,40,0.97)' // Almost fully opaque when scrolled (97% opacity)
    : 'rgba(10,22,40,0.85)'; // Slightly transparent at the top (85% opacity)
});
