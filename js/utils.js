/**
 * ProFlow Plumbing - Shared Utilities
 */

/**
 * Escapes HTML string patterns to protect against XSS injections.
 * @param {string} unsafeString
 * @returns {string}
 */
function escapeHTML(unsafeString) {
  if (!unsafeString) return '';
  return unsafeString
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Parses query parameters from the address bar URL.
 * @param {string} key
 * @returns {string|null}
 */
function getUrlParam(key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
}

/**
 * Generates an inline SVG representing a star line mapping.
 * @param {number} rating - Star count from 1 to 5
 * @returns {string} HTML string of stars
 */
function renderStarRating(rating) {
  const rounded = Math.round(rating);
  let starsHTML = '';
  
  for (let i = 1; i <= 5; i++) {
    if (i <= rounded) {
      // Filled star
      starsHTML += `<svg class="star-icon" viewBox="0 0 24 24" width="16" height="16" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" style="display:inline-block; vertical-align:middle; margin-right:2px;">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>`;
    } else {
      // Empty star
      starsHTML += `<svg class="star-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#CBD5E1" stroke-width="2" style="display:inline-block; vertical-align:middle; margin-right:2px;">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>`;
    }
  }
  return starsHTML;
}
