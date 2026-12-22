const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.site-nav');
const languageToggle = document.querySelector('.language-toggle');

const translations = {
  es: {
    "nav-work": "Trayectoria",
    "nav-expertise": "Especialidad",
    "nav-credentials": "Credenciales",
    "nav-contact": "Contacto",
    "nav-site": "Este sitio",
    "resume-download": "CV en PDF <span aria-hidden=\"true\">↓</span>",
    "resume-contact": "CV (PDF)",
    "stat-subscriptions": "Suscripciones de Azure administradas",
    "stat-ksis": "KSIs de FedRAMP 20x validados automáticamente",
    "stat-certs": "Certificaciones de la industria",
    "stat-containers": "Contenedores Windows migrados",
    "hero-role": "Arquitecto de Soluciones Cloud",
    "hero-title": "De ideas complejas a sistemas cloud que llegan a producción.",
    "hero-summary": "Diseño, automatizo y entrego plataformas seguras y escalables en AWS y Azure, integrando la seguridad y el cumplimiento en cada etapa.",
    "hero-action": "Conoce mi historia <span aria-hidden=\"true\">↓</span>",
    "current-label": "Actualmente",
    "current-role": "Cloud Solutions Architect en Ewents",
    "story-eyebrow": "01 / El punto de partida",
    "story-title": "La curiosidad se volvió<br /><em>práctica.</em>",
    "story-one": "La tecnología captó mi atención desde temprano. A los doce años ya había aprendido a programar por mi cuenta, y administrar servidores de Minecraft fue mi primera lección real de infraestructura, automatización, resolución de problemas y diseño de sistemas.",
    "story-two": "Esa curiosidad se convirtió en una carrera que comenzó en DevOps y evolucionó hacia la arquitectura cloud, la seguridad y la IA. Hoy me gusta hacerme cargo de los problemas de principio a fin: trabajo con equipos de producto e ingeniería para convertir ideas en software listo para producción, desde la primera decisión de arquitectura hasta la implementación, la resolución de problemas y la entrega.",
    "story-note": "La mentalidad: mejora continua, errores útiles y adaptación constante.",
    "experience-eyebrow": "02 / Trayectoria",
    "experience-title": "Sistemas con<br /><em>propósito.</em>",
    "ewents-date": "2025 — actualidad",
    "ewents-description": "Diseñé la arquitectura de una plataforma de cumplimiento continuo FedRAMP 20x que valida AWS, Okta, GitHub y otros servicios contra los controles NIST SP 800-53. Lideré el diseño de la landing zone multicuenta en AWS y de un servicio de identidad federada, e implementé autenticación zero-trust, aislamiento de datos multi-tenant y CI/CD DevSecOps con controles de seguridad automatizados.",
    "globant-date": "2023 — actualidad",
    "globant-tag": "GenAI empresarial",
    "globant-description": "Construí Terraform multirregión para una plataforma empresarial de GenAI en Azure con redes exclusivamente privadas, lideré versiones de una API RAG en producción y desarrollé una plataforma de análisis de uso y costos de IA. Administré más de 1.000 suscripciones de Azure y los planes ChatGPT Enterprise y Claude Enterprise de la organización.",
    "contract-label": "Contrato",
    "parallelstaff-description": "Migré aplicaciones .NET a contenedores, con más de 100 contenedores Windows en ejecución, y automaticé despliegues de clientes con Terraform. Mejoré la gestión de costos cloud, las redes y la observabilidad con Grafana.",
    "endava-description": "Avancé de practicante a técnico senior mientras automatizaba infraestructura con Terraform y pipelines CI/CD, operaba más de 25 microservicios en Kubernetes y entregaba entornos seguros en Azure y AWS.",
    "education-label": "Educación",
    "education-degree": "Ingeniería de Software",
    "practice-eyebrow": "03 / Especialidad",
    "practice-title": "El trabajo está<br /><em>en los detalles.</em>",
    "architecture-title": "Arquitectura cloud",
    "architecture-description": "Landing zones multicuenta en AWS, plataformas multirregión en Azure, redes privadas, identidad y servicios orientados a eventos, diseñados para escalar y gobernarse.",
    "devsecops-title": "DevSecOps y cumplimiento",
    "devsecops-description": "Seguridad integrada en la entrega: controles de seguridad en CI/CD, autenticación zero-trust, acceso de mínimo privilegio y cumplimiento como código alineado con FedRAMP 20x y NIST SP 800-53.",
    "ai-title": "IA aplicada",
    "ai-description": "Servicios RAG en producción, soluciones con Azure AI Foundry y análisis de uso y costos de IA, además de la administración de plataformas de IA empresariales en toda la organización.",
    "credentials-eyebrow": "04 / Credenciales",
    "credentials-title": "Un solo muro.<br /><em>Cada hito.</em>",
    "credentials-description": "Dieciseis credenciales que reflejan el camino en arquitectura cloud, DevOps, contenedores, datos e IA. Cada parte del recorrido pertenece aqui.",
    "site-eyebrow": "05 / Este sitio",
    "site-title": "Construido como<br /><em>producción.</em>",
    "site-lead": "Un sitio personal hecho con HTML, CSS y JavaScript puros, sin frameworks ni proceso de build. Se publica con las mismas prácticas de infraestructura como código y DevSecOps que uso en mi trabajo.",
    "spec-stack": "Stack",
    "spec-hosting": "Hosting",
    "view-repo": "Ver repositorio <span aria-hidden=\"true\">↗</span>",
    "stage-1": "Etapa 01 · Aprovisionar",
    "stage-2": "Etapa 02 · Analizar",
    "stage-3": "Etapa 03 · Validar",
    "stage-4": "Etapa 04 · Desplegar",
    "build-iac": "Terraform aprovisionaba un sitio estático en Azure Storage detrás de Azure Front Door, con dominio propio y HTTPS administrado, y publicaba solo los archivos públicos.",
    "build-iac-aws": "Terraform aprovisiona un bucket S3 privado detrás de CloudFront con Origin Access Control, un certificado de ACM, DNS en Route 53 y una CloudFront Function que redirige el dominio raíz a www.",
    "build-security": "CodeQL analiza el código y Gitleaks revisa todo el historial de Git en busca de secretos en cada push y cada semana.",
    "build-checks": "Cada pull request y cada push validan los archivos del sitio y el formato y la configuración de Terraform. Los despliegues ejecutan los mismos controles antes, así que nada se publica si uno falla.",
    "build-oidc": "GitHub Actions iniciaba sesión en Azure con federación OIDC, sin guardar secretos de la nube, publicaba con un rol de mínimo privilegio y luego verificaba el health endpoint del sitio en vivo.",
    "build-oidc-aws": "GitHub Actions inicia sesión en AWS con federación OIDC, sin guardar secretos de la nube, sincroniza los archivos con S3 usando un rol de mínimo privilegio, invalida la caché de CloudFront y luego verifica el health endpoint del sitio en vivo.",
    "deploy-tab-aws": "v2 · AWS <span class=\"deploy-status\">en vivo</span>",
    "deploy-tab-azure": "v1 · Azure <span class=\"deploy-status\">retirado</span>",
    "deploy-tab-cost": "Costo",
    "bill-label-azure": "v1 · Azure · 1–25 oct 2026",
    "bill-label-aws": "v2 · AWS · 1–25 nov 2026",
    "bill-aws-note": "Costo real según AWS Cost Explorer. 98% menos en los mismos 25 días.",
    "bill-aws-meter-label": "Zona alojada de Route 53: 98,6% del costo. Almacenamiento, consultas DNS y CDN: 1,4%.",
    "bill-aws-fixed": "Zona alojada de Route 53",
    "bill-aws-usage": "Almacenamiento, consultas DNS y CDN",
    "bill-aws-finding": "El tráfico creció a unas 26 mil solicitudes y el nivel gratuito de CloudFront lo cubrió por completo. Sin tarifa base de CDN, el único cargo real que queda son $0,50 al mes de DNS.",
    "bill-azure-note": "Costo real según Azure Cost Management.",
    "bill-meter-label": "Tarifa base de Front Door: 98,3% del costo. DNS, almacenamiento y tráfico: 1,7%.",
    "bill-fixed": "Tarifa base de Front Door",
    "bill-usage": "DNS, almacenamiento y tráfico",
    "bill-azure-finding": "El tráfico real, unas 9,5 mil solicitudes en esos 25 días, costó $0,015. Casi todo lo demás era una tarifa fija por mantener una CDN encendida.",
    "bill-link": "Ver el análisis de costos <span aria-hidden=\"true\">↗</span>",
    "build-iac-title": "Infraestructura como código",
    "build-oidc-title": "Despliegues sin contraseñas",
    "build-security-title": "Análisis de seguridad",
    "build-checks-title": "Controles automáticos",
    "contact-eyebrow": "06 / Contacto",
    "contact-title": "Hagamos algo<br /><em>útil.</em>"
  }
};

const originals = new Map(
  [...document.querySelectorAll('[data-i18n], [data-i18n-html]')].map((element) => [
    element,
    element.dataset.i18nHtml ? element.innerHTML : element.textContent,
  ]),
);

const originalLabels = new Map(
  [...document.querySelectorAll('[data-i18n-label]')].map((element) => [element, element.getAttribute('aria-label')]),
);

function setLanguage(language) {
  const dictionary = language === 'es' ? translations.es : {};

  originalLabels.forEach((original, element) => {
    element.setAttribute('aria-label', dictionary[element.dataset.i18nLabel] ?? original);
  });

  originals.forEach((original, element) => {
    const key = element.dataset.i18nHtml ?? element.dataset.i18n;
    const translated = dictionary[key] ?? original;

    if (element.dataset.i18nHtml) {
      element.innerHTML = translated;
    } else {
      element.textContent = translated;
    }

    if (element.matches('h2')) {
      element.querySelectorAll('br').forEach((lineBreak) => {
        lineBreak.replaceWith(document.createTextNode(' '));
      });
    }
  });

  document.documentElement.lang = language;
  document.title = language === 'es'
    ? 'Federico Nicolas Cabrera | Arquitecto de Soluciones Cloud'
    : 'Federico Nicolas Cabrera | Cloud Solutions Architect';

  if (languageToggle) {
    languageToggle.textContent = language === 'es' ? 'EN' : 'ES';
    languageToggle.setAttribute('aria-label', language === 'es' ? 'Switch to English' : 'Cambiar a espanol');
    languageToggle.setAttribute('aria-pressed', String(language === 'es'));
  }

  const url = new URL(window.location.href);
  if (language === 'es') {
    url.searchParams.set('lang', 'es');
  } else {
    url.searchParams.delete('lang');
  }
  window.history.replaceState(null, '', url);
}

languageToggle?.addEventListener('click', () => {
  setLanguage(document.documentElement.lang === 'es' ? 'en' : 'es');
});

setLanguage(new URLSearchParams(window.location.search).get('lang') === 'es' ? 'es' : 'en');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  navigation.classList.remove('is-open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation?.classList.contains('is-open')) {
    navigation.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.focus();
  }
});

const vendorMatches = {
  microsoft: ['microsoft', 'openhack'],
};

document.querySelectorAll('.vendor-tab').forEach((tab) => tab.addEventListener('click', () => {
  const vendor = tab.dataset.vendor;
  const matches = vendorMatches[vendor] ?? [vendor];

  document.querySelectorAll('.vendor-tab').forEach((item) => {
    const selected = item === tab;
    item.classList.toggle('is-active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });

  document.querySelectorAll('.credential-card').forEach((card) => {
    const visible = vendor === 'all' || matches.some((vendorClass) => card.classList.contains(vendorClass));
    card.hidden = !visible;
  });
}));

const deployTabs = [...document.querySelectorAll('.deploy-tab')];

function selectDeployTab(tab) {
  deployTabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  });
}

deployTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectDeployTab(tab));
  tab.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const step = event.key === 'ArrowRight' ? 1 : -1;
    const next = deployTabs[(index + step + deployTabs.length) % deployTabs.length];
    selectDeployTab(next);
    next.focus();
  });
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('is-pending');
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  document.querySelectorAll('.reveal').forEach((element) => {
    if (element.getBoundingClientRect().top >= window.innerHeight) {
      element.classList.add('is-pending');
      observer.observe(element);
    }
  });
}
document.querySelector('#year').textContent = new Date().getFullYear();

const issuerIcons = {
  aws: { name: 'AWS', glyph: 'aws' },
  hashicorp: { name: 'HashiCorp', glyph: 'hc' },
  microsoft: { name: 'Microsoft', glyph: 'ms' },
  linux: { name: 'The Linux Foundation', glyph: 'lf' },
  openhack: { name: 'Microsoft OpenHack', glyph: 'oh' },
};

document.querySelectorAll('.credential-card').forEach((card) => {
  if (card.querySelector('.credential-badge')) return;
  const issuer = Object.entries(issuerIcons).find(([className]) => card.classList.contains(className))?.[1];
  if (!issuer) return;
  const icon = document.createElement('span');
  icon.className = 'credential-icon';
  icon.textContent = issuer.glyph;
  icon.setAttribute('role', 'img');
  icon.setAttribute('aria-label', `${issuer.name} icon`);
  card.prepend(icon);
});