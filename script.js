 // Safe initialization of Lucide icons
document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    } else {
        console.error('Lucide Icons failed to load.');
    }
});


const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
};

const userLang = localStorage.getItem('lang') || 'en';

function setLanguage(lang) {
  
  localStorage.setItem('lang', lang);

  // Cambia el atributo "lang" de la etiqueta <html>
  // esto ayuda con accesibilidad y SEO.
  document.documentElement.lang = lang;

  const elements = document.querySelectorAll('[data-en][data-es]');

  elements.forEach(el => {
    // Cambia el contenido de texto del elemento según el idioma seleccionado:   
    el.textContent = el.getAttribute(`data-${lang}`);
  });

  const placeholderElements = document.querySelectorAll('[data-en-placeholder][data-es-placeholder]');
  placeholderElements.forEach(input => {
    input.placeholder = input.getAttribute(`data-${lang}-placeholder`);//cambia lo stextos del input
  });
}

// Cuando la página carga por primera vez,
// aplica el idioma guardado o el default ('en')
setLanguage(userLang);

document.getElementById('btn-en')
  .addEventListener('click', () => setLanguage('en'));

document.getElementById('btn-es')
  .addEventListener('click', () => setLanguage('es'));



function setPlaceholder() {

    window.addEventListener('storage', () => {
        let value = localStorage.getItem('lang');
        if(value === 'es') {        
            let input = document.getElementById('name');
            input.placeholder = 'Tu nombre aqui'  
        }

    });

}

setPlaceholder();


const form = document.getElementById("contact-form");
const statusMsg = document.getElementById("statusMsg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const lang = localStorage.getItem("lang") || "en";

  statusMsg.textContent = lang === "es" ? "Enviando mensaje..." : "Sending message...";

  const data = new FormData(form);

  try {
    await fetch("https://formsubmit.co/094be481cf3574ae6c34586425cc2955", {
        method: "POST",
        body: data,
        headers: { "Accept": "application/json" }
    });
    
    statusMsg.textContent = lang === "es" ? "Mensaje enviado!" : "Message sent!";
    
    form.reset();

    setTimeout(() => {
      statusMsg.textContent = "";
    }, 3000);

  } catch (err) {
    statusMsg.textContent = lang === "es" ? "Hubo un error, intenta de nuevo." : "There was an error, try again.";
  }
});
