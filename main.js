/* ══════════════════════════════════════════
   NovaSombra Tech — JavaScript Principal
   Funciones: Error Screen, Dark Mode, 
   Chatbot NOVA, Easter Egg, Cotizador, 
   Contadores animados, Reveal on scroll
══════════════════════════════════════════ */

// ── DARK MODE ──────────────────────────────
function toggleDark() {
  document.body.classList.toggle('light-mode');
  const btn = document.getElementById('darkToggle');
  if (btn) {
    btn.textContent = document.body.classList.contains('light-mode')
      ? '☀️ Modo Claro' : '🌙 Modo Oscuro';
  }
  localStorage.setItem('theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
}

// Aplicar tema guardado
(function() {
  if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    const btn = document.getElementById('darkToggle');
    if (btn) btn.textContent = '☀️ Modo Claro';
  }
})();

// ── HAMBURGER NAV ──────────────────────────
function toggleNav() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// ── ERROR SCREEN ───────────────────────────
function recoverSystem() {
  const errorScreen = document.getElementById('error-screen');
  const mainSite = document.getElementById('main-site');
  if (!errorScreen || !mainSite) return;

  // Efecto glitch antes de desaparecer
  errorScreen.style.animation = 'glitch-out 0.6s forwards';

  // Crear estilo de animación dinámico
  const style = document.createElement('style');
  style.textContent = `
    @keyframes glitch-out {
      0% { opacity: 1; filter: none; }
      20% { opacity: 0.8; filter: hue-rotate(90deg) saturate(200%); transform: translate(5px, -3px); }
      40% { opacity: 0.6; filter: invert(1); transform: translate(-5px, 3px); }
      60% { opacity: 0.4; filter: blur(3px); transform: translate(3px, -5px); }
      80% { opacity: 0.2; filter: none; transform: translate(-2px, 2px); }
      100% { opacity: 0; display: none; transform: translate(0); }
    }
  `;
  document.head.appendChild(style);

  setTimeout(() => {
    errorScreen.style.display = 'none';
    mainSite.classList.remove('hidden');
    // Trigger reveal animations
    triggerReveal();
    // Start counters
    startCounters();
  }, 600);
}

// Verificar si ya fue visitado (skip error screen)
(function() {
  const mainSite = document.getElementById('main-site');
  const errorScreen = document.getElementById('error-screen');
  if (!errorScreen) {
    // Páginas internas: no hay error screen
    if (mainSite) mainSite.classList.remove('hidden');
    startCounters();
    triggerReveal();
    return;
  }
  // En index: mostrar error screen primero
  if (sessionStorage.getItem('visited')) {
    errorScreen.style.display = 'none';
    if (mainSite) mainSite.classList.remove('hidden');
    startCounters();
    triggerReveal();
  }
})();

// Marcar como visitado al recuperar
function markVisited() {
  sessionStorage.setItem('visited', 'true');
}

// Override de recoverSystem para marcar visited
const _origRecover = recoverSystem;
window.recoverSystem = function() {
  markVisited();
  _origRecover();
};

// También recuperar con cualquier tecla
document.addEventListener('keydown', function(e) {
  const errorScreen = document.getElementById('error-screen');
  if (errorScreen && errorScreen.style.display !== 'none' &&
      !document.getElementById('error-screen').classList.contains('hidden')) {
    window.recoverSystem();
  }
});

// ── CONTADORES ANIMADOS ────────────────────
function startCounters() {
  const counters = document.querySelectorAll('.stat-num');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    if (!target) return;
    let current = 0;
    const step = Math.ceil(target / 60);
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      counter.textContent = current;
    }, 25);
  });
}

// ── REVEAL ON SCROLL ───────────────────────
function triggerReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Init reveal for inner pages immediately
document.addEventListener('DOMContentLoaded', () => {
  const errorScreen = document.getElementById('error-screen');
  if (!errorScreen) {
    triggerReveal();
    startCounters();
  }
});

// ── CHATBOT NOVA ───────────────────────────
const novaResponses = {
  'hola': '¡Hola! Soy NOVA, la IA de NovaSombra Tech. ¿Te ayudo a encontrar algo?',
  'servicios': 'Ofrecemos: Desarrollo Web, Diseño de Marca, UI/UX, Seguridad Digital, Marketing y Automatización con IA. ¿Quieres saber el precio de alguno?',
  'precio': 'Los precios arrancan desde RD$5,000. Puedes usar nuestro cotizador en la página de Servicios, o contactarnos para una propuesta personalizada.',
  'cotiz': 'Ve a nuestra página de Servicios y usa el Cotizador Rápido. ¡Te da un estimado instantáneo!',
  'contacto': 'Puedes escribirnos a hola@novasombra.do o llamar al +1 (809) 555-0192. También puedes usar el formulario en la página de Contacto.',
  'misterio': 'El incidente ocurrió el 15 de noviembre a las 3:17 AM. Perdimos toda nuestra presencia digital de un golpe. Pero resucitamos en 48 horas. Lee toda la historia en la página "El Misterio".',
  'incidente': 'Fue un ataque coordinado: comprometieron nuestro DNS, fuerza bruta a nuestra contraseña y marcaron nuestra IP como maliciosa en Google. Ya lo superamos y somos más fuertes.',
  'seguridad': 'Ahora tenemos: backups automáticos cada hora, autenticación de dos factores, CDN global y monitoreo 24/7. Nunca más.',
  'ubicacion': 'Estamos en Av. Winston Churchill, Torre Empresarial, Santo Domingo, RD. ¡Puedes vernos en el mapa en la página de Contacto!',
  'gracias': '¡Con gusto! Si necesitas algo más, aquí estaré. 🚀',
  'default': 'Interesante pregunta. Te recomiendo explorar nuestras páginas o contactarnos directamente en hola@novasombra.do para una respuesta más personalizada.'
};

function toggleChat() {
  const win = document.getElementById('chatbot-window');
  if (win) win.classList.toggle('hidden');
}

function sendChat() {
  const input = document.getElementById('chat-input');
  const messages = document.getElementById('chat-messages');
  if (!input || !messages) return;

  const text = input.value.trim();
  if (!text) return;

  // User message
  const userMsg = document.createElement('div');
  userMsg.className = 'chat-msg user';
  userMsg.textContent = text;
  messages.appendChild(userMsg);
  input.value = '';

  // Bot response with delay
  setTimeout(() => {
    const botMsg = document.createElement('div');
    botMsg.className = 'chat-msg bot';
    const lower = text.toLowerCase();
    let response = novaResponses['default'];

    for (const key of Object.keys(novaResponses)) {
      if (lower.includes(key)) {
        response = novaResponses[key];
        break;
      }
    }

    botMsg.textContent = response;
    messages.appendChild(botMsg);
    messages.scrollTop = messages.scrollHeight;
  }, 600);

  messages.scrollTop = messages.scrollHeight;
}

function chatEnter(e) {
  if (e.key === 'Enter') sendChat();
}

// ── EASTER EGG ─────────────────────────────
// Método 1: Click en el footer trigger
const easterTrigger = document.getElementById('easter-trigger');
if (easterTrigger) {
  easterTrigger.addEventListener('click', showEaster);
}

// Método 2: Konami Code
let konamiSequence = [];
const konamiCode = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
document.addEventListener('keydown', function(e) {
  konamiSequence.push(e.key);
  if (konamiSequence.length > 10) konamiSequence.shift();
  if (JSON.stringify(konamiSequence) === JSON.stringify(konamiCode)) {
    showEaster();
    konamiSequence = [];
  }
});

// Método 3: Click en logo 5 veces
let logoClicks = 0;
document.addEventListener('click', function(e) {
  if (e.target.closest('.nav-logo')) {
    logoClicks++;
    if (logoClicks >= 5) {
      showEaster();
      logoClicks = 0;
    }
  }
});

function showEaster() {
  const modal = document.getElementById('easter-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeEaster() {
  const modal = document.getElementById('easter-modal');
  if (modal) modal.classList.add('hidden');
}

// Cerrar easter egg con Escape
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeEaster();
});

// ── COTIZADOR ──────────────────────────────
function calcularCotizacion() {
  const servicio = parseFloat(document.getElementById('cot-servicio')?.value) || 0;
  const paginas = parseInt(document.getElementById('cot-paginas')?.value) || 1;
  const urgencia = parseFloat(document.getElementById('cot-urgencia')?.value) || 1;
  const totalEl = document.getElementById('cot-total');
  if (!totalEl) return;

  if (servicio === 0) {
    totalEl.textContent = 'Selecciona un servicio';
    return;
  }

  const base = servicio + (paginas - 1) * (servicio * 0.08);
  const total = Math.round(base * urgencia / 100) * 100;
  totalEl.textContent = 'RD$ ' + total.toLocaleString('es-DO');
}

// ── FORMULARIO DE CONTACTO ─────────────────
function enviarContacto() {
  const nombre = document.getElementById('c-nombre')?.value.trim();
  const email = document.getElementById('c-email')?.value.trim();
  const mensaje = document.getElementById('c-mensaje')?.value.trim();

  if (!nombre || !email || !mensaje) {
    alert('Por favor completa todos los campos.');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Por favor ingresa un correo válido.');
    return;
  }

  // Simular envío
  const btn = document.querySelector('.contact-form-box .btn-primary');
  if (btn) {
    btn.textContent = 'Enviando...';
    btn.style.opacity = '0.7';
  }

  setTimeout(() => {
    document.getElementById('form-success')?.classList.remove('hidden');
    if (btn) {
      btn.textContent = '✓ Enviado';
      btn.style.background = '#00ffe7';
    }
    document.getElementById('c-nombre').value = '';
    document.getElementById('c-email').value = '';
    document.getElementById('c-mensaje').value = '';
  }, 1200);
}
