// https://jamiespages.com/loader.js
(function () {
    function loadPart(id, url, fallbackHtml) {
        const container = document.getElementById(id);
        if (!container) return;
        fetch(url)
            .then(r => r.text())
            .then(html => {
                container.innerHTML = html;
                container.querySelectorAll('script').forEach(oldScript => {
                    const newScript = document.createElement('script');
                    Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
                    newScript.textContent = oldScript.textContent;
                    oldScript.parentNode.replaceChild(newScript, oldScript);
                });
            })
            .catch(() => {
                container.innerHTML = fallbackHtml;
            });
    }

    loadPart('sidebar', 'https://jamiespages.com/sidebar.html', "<p style='color:#888;'>Sidebar unavailable</p>");
    loadPart('footer', 'https://jamiespages.com/footer.html', "<p style='color:#888;text-align:center;'>Footer unavailable</p>");
})();
