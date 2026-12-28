// Applique le thème choisi avant le premier affichage, pour éviter un éclair blanc.
try {
  var t = localStorage.getItem("vigila-theme");
  if (t === "dark" || ((!t || t === "system") && matchMedia("(prefers-color-scheme: dark)").matches)) document.documentElement.classList.add("dark");
} catch { /* stockage indisponible : thème clair */ }
