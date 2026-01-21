async function includeHTMLByClass(className, url) {
  const el = document.querySelector(`.${className}`);
  if (!el) return;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Cannot load ${url}`);
    const html = await response.text();
    el.innerHTML = html;
  } catch (err) {
    console.error(err);
  }
}

// Підключаємо header і footer
includeHTMLByClass("header", "header.html");
includeHTMLByClass("header_mobile", "header_mobile.html");
includeHTMLByClass("footer", "footer.html");
includeHTMLByClass("footer_mobile", "footer_mobile.html");
