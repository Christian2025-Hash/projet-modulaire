function loadComponent(id, htmlFile, cssFile) {
  fetch(htmlFile)
    .then(res => {
      if (!res.ok) throw new Error(`Erreur de chargement HTML: ${htmlFile}`);
      return res.text();
    })
    .then(html => {
      document.getElementById(id).innerHTML = html;

      // Crée une balise <link> pour le CSS associé si elle n'existe pas déjà
      if (!document.querySelector(`link[href="${cssFile}"]`)) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = cssFile;
        document.head.appendChild(link);
      }
    })
    .catch(err => console.error(err));
}

loadComponent('head-placeholder', 'head/head.html', 'head/head.css');
loadComponent('header-placeholder', 'header/header.html', 'header/header.css');
loadComponent('main-placeholder', 'main/main.html', 'main/main.css');
loadComponent('footer-placeholder', 'footer/footer.html', 'footer/footer.css');


