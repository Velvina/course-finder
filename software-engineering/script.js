/* One toggle for every show/hide button.
   getComputedStyle reads the display the user actually sees (your CSS file included);
   element.style only reads inline styles, which caused the two-click bug. */
function toggle(selector) {
  var el = document.querySelector(selector);
  if (getComputedStyle(el).display === "none") {
    el.style.display = "block";
  } else {
    el.style.display = "none";
  }
}
