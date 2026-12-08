// These saved external anchors are visible only on GitHub Pages hosts.
const hostname = window.location.hostname.toLowerCase().replace(/\.$/, '');
const isGithubPages = /(^|\.)github\.io$/.test(hostname);
for (const link of document.querySelectorAll('[data-github-only]')) {
  link.hidden = !isGithubPages;
}
