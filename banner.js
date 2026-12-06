(function () {
  const CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSYasZMEelIUZle9Q3LMJohf2oNrMjPxElAEDwQF6c78eU4rkh0jqn23h5D2oCRL_9SxQBwWpjtqlBy/pub?gid=0&single=true&output=csv';

  function isHttps(url) {
    try { return new URL(url).protocol === 'https:'; }
    catch (e) { return false; }
  }

  function driveToDirect(url) {
    const m = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
    return m ? 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w1000' : url;
  }

  fetch(CSV_URL + '&t=' + Date.now())
    .then(r => r.text())
    .then(text => {
      const lines = text.trim().split(/\r?\n/);
      if (lines.length < 2) return;

      const [image, , active] = lines[1].split(',').map(s => s.trim());
      if (!active || active.toUpperCase() !== 'TRUE') return;
      if (!isHttps(image)) return;

      try {
        if (sessionStorage.getItem('banner-closed') === image) return;
      } catch (e) {}

      const banner = document.getElementById('banner');
      const img = document.getElementById('banner-img');

      img.onload = () => { banner.style.display = 'block'; };
      img.src = driveToDirect(image);

      document.getElementById('banner-close').addEventListener('click', () => {
        banner.style.display = 'none';
        try { sessionStorage.setItem('banner-closed', image); } catch (e) {}
      });
    })
    .catch(() => {});
})();