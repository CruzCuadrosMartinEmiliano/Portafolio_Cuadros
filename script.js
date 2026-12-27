const root = document.documentElement;
const $ = (s) => document.querySelector(s);
const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const read = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };

let lang = read('lang') === 'en' ? 'en' : 'es';

function themeLabel() {
    const dark = root.dataset.theme === 'dark';
    const button = $('#theme-toggle');
    button.textContent = dark ? '☀' : '☾';
    button.setAttribute('aria-pressed', dark);
    button.setAttribute('aria-label', lang === 'en' ? 'Dark mode' : 'Modo oscuro');
}

function setLanguage() {
    root.lang = lang;
    document.querySelectorAll('[data-en]').forEach((el) => {
        el.dataset.es ??= el.innerHTML;
        el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.es;
    });
    document.title = lang === 'en' ? 'Portfolio | Cuadros' : 'Portafolio | Cuadros';
    $('#lang-toggle').textContent = lang === 'en' ? 'ES' : 'EN';
    $('#lang-toggle').setAttribute('aria-label', lang === 'en' ? 'Cambiar a español' : 'Switch to English');
    themeLabel();
}

$('#lang-toggle').addEventListener('click', () => {
    lang = lang === 'es' ? 'en' : 'es';
    save('lang', lang);
    setLanguage();
});

$('#theme-toggle').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    save('theme', root.dataset.theme);
    themeLabel();
});

// Marca en el menú la sección que se está viendo
const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => {
        document.querySelectorAll('.navigation-links a').forEach((a) => {
            if (a.hash === `#${e.target.id}`) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
        });
    });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main > section').forEach((s) => observer.observe(s));

setLanguage();
