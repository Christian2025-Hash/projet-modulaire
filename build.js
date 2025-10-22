const fs = require('fs');
const path = require('path');

// Lis les fichiers
const head = fs.readFileSync(path.join(__dirname, 'head', 'head.html'), 'utf-8');
const header = fs.readFileSync(path.join(__dirname, 'header', 'header.html'), 'utf-8');
const main = fs.readFileSync(path.join(__dirname, 'main', 'main.html'), 'utf-8');
const footer = fs.readFileSync(path.join(__dirname, 'footer', 'footer.html'), 'utf-8');

// Assemble la page
const fullPage = `
<!DOCTYPE html>
<html lang="fr">
<head>
${head}
<link rel="stylesheet" href="head/head.css">
<link rel="stylesheet" href="header/header.css">
<link rel="stylesheet" href="main/main.css">
<link rel="stylesheet" href="footer/footer.css">
</head>
<body>
${header}
${main}
${footer}
</body>
</html>
`;

// Crée dossier dist s'il n'existe pas
if (!fs.existsSync('dist')) fs.mkdirSync('dist');

// Écris index.html dans dist/
fs.writeFileSync(path.join(__dirname, 'dist', 'index.html'), fullPage);

console.log('Build terminé !');


function copyFolderSync(from, to) {
  if (!fs.existsSync(to)) fs.mkdirSync(to, { recursive: true });

  fs.readdirSync(from).forEach(file => {
    const sourcePath = path.join(from, file);
    const targetPath = path.join(to, file);
    if (fs.lstatSync(sourcePath).isDirectory()) {
      copyFolderSync(sourcePath, targetPath); // si sous-dossiers
    } else {
      fs.copyFileSync(sourcePath, targetPath);
    }
  });
}

// Copier les dossiers contenant les CSS
copyFolderSync('head', 'dist/head');
copyFolderSync('header', 'dist/header');
copyFolderSync('main', 'dist/main');
copyFolderSync('footer', 'dist/footer');
