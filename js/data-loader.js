/**
 * ProFlow Plumbing - Data Loader
 */

// Cache structure to prevent redundant fetches
const dataCache = {};

/**
 * Reusable fetch function with error catch handling and fallback.
 * @param {string} filePath - Absolute path to JSON file
 * @returns {Promise<any|null>}
 */
async function loadJSON(filePath) {
  if (dataCache[filePath]) {
    return dataCache[filePath];
  }
  
  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error(`Failed to load data from ${filePath} (Status: ${response.status})`);
    }
    const data = await response.json();
    dataCache[filePath] = data;
    return data;
  } catch (error) {
    console.error("DataLoader Error: ", error);
    return null;
  }
}

/**
 * Injects a clean error state message into a target container.
 * @param {string} containerId - DOM target element ID
 * @param {string} message - User-facing statement
 */
function renderFetchError(containerId, message = "Unable to load content at this time. Please refresh the page or contact support.") {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = `
    <div style="background-color:#FEF2F2; border:1px solid #FCA5A5; color:#991B1B; padding:1.5rem; border-radius:8px; text-align:center; margin:2rem auto; max-width:600px; font-family:sans-serif;">
      <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin:0 auto 12px auto; display:block;">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
      <p style="font-weight:600; margin-bottom:4px;">Oops! Something went wrong</p>
      <p style="font-size:14px; opacity:0.9;">${escapeHTML(message)}</p>
    </div>
  `;
}
