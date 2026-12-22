// Las animaciones corren en cualquier tamaño; solo se desactivan con «reducir movimiento».
const allowMotion = matchMedia('(prefers-reduced-motion: no-preference)');
// Las escenas fijadas que apilan tarjetas sobre una palabra necesitan las 4 columnas del escritorio.
const wideStage = matchMedia('(min-width: 1101px) and (min-height: 640px)');

let stopMotion: (() => void) | undefined;

async function startMotion() {
  const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
    import('gsap'), import('gsap/ScrollTrigger'), import('lenis'),
  ]);
  if (!allowMotion.matches || stopMotion) return;

  gsap.registerPlugin(ScrollTrigger);
  // Evita que un reajuste de altura en móvil (barra del navegador) recalcule los pines a mitad de scroll.
  ScrollTrigger.config({ ignoreMobileResize: true });
  // Las secciones con escenas fijadas cambian de maquetación solo cuando el motion está activo.
  document.documentElement.classList.add('motion');
  const lenis = new Lenis({ duration: .72 });
  const tick = (time: number) => lenis.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);

  const context = gsap.context(() => {
    for (const element of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
      if (element.getBoundingClientRect().top < innerHeight * .85) continue;
      gsap.from(element, {
        y: 26,
        skewY: 2,
        clipPath: "inset(0 0 70% 0)",
        clearProps: "clipPath,transform",
        duration: .55,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true },
      });
    }

    gsap.to('.machine img', {
      yPercent: 11, scale: 1.1, ease: 'none',
      scrollTrigger: { trigger: '.cover', start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.fromTo('[data-word]', { color: '#909095' }, {
      color: '#fff', duration: 3, stagger: 1, ease: 'none',
      scrollTrigger: { trigger: '.manifesto', start: 'top 18%', end: 'bottom bottom', scrub: .22 },
    });
    gsap.from('.about img', {
      scale: 1.14, ease: 'none',
      scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'top top', scrub: true },
    });
    gsap.from('.about-copy > :not(h2)', {
      y: 28, opacity: .5, stagger: .11, duration: .6, ease: 'power3.out',
      scrollTrigger: { trigger: '.about-copy', start: 'top 78%', once: true },
    });
    gsap.from('.deck', {
      y: 44, scale: .86, ease: 'power2.out',
      scrollTrigger: { trigger: '#casos', start: 'top 80%', end: 'top 20%', scrub: .25 },
    });
    // Servicios: en escritorio la palabra queda fija y las tarjetas suben una a una por encima
    // (necesita las 4 columnas). En móvil, cada tarjeta entra al aparecer en pantalla.
    if (wideStage.matches && document.querySelector('.services')) {
      document.documentElement.classList.add('motion-services');
      gsap.timeline({ scrollTrigger: { trigger: '.services .stage', start: 'center center', end: '+=130%', pin: true, pinSpacing: true, anticipatePin: 1, invalidateOnRefresh: true, scrub: .35 } })
        .from('.services .word', { scale: 1.18, ease: 'none', duration: 1 }, 0)
        .from('.services .card', { yPercent: 135, rotate: (i: number) => (i % 2 ? 4 : -4), stagger: .22, duration: .6, ease: 'power2.out' }, 0.05)
        .to('.services .word', { color: '#c9c9ce', ease: 'none', duration: .6 }, .5);
    } else if (document.querySelector('.services')) {
      gsap.from('.services .word', {
        scale: 1.12, ease: 'power2.out', duration: .7,
        scrollTrigger: { trigger: '.services .stage', start: 'top 85%', once: true },
      });
      gsap.from('.services .card', {
        y: 46, opacity: 0, stagger: .12, duration: .55, ease: 'power2.out',
        scrollTrigger: { trigger: '.services .cards', start: 'top 82%', once: true },
      });
    }

    // Proceso: en escritorio la línea se llena mientras se fija. En móvil, los pasos entran escalonados.
    if (wideStage.matches && document.querySelector('.process .rail')) {
      gsap.timeline({ scrollTrigger: { trigger: '.process', start: 'center center', end: '+=110%', pin: true, pinSpacing: true, anticipatePin: 1, invalidateOnRefresh: true, scrub: .35 } })
        .fromTo('.process .fill', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 1 }, 0)
        .fromTo('.process .dot', { left: '0%' }, { left: '100%', ease: 'none', duration: 1 }, 0)
        .from('.process .step', { opacity: .12, y: 34, stagger: .2, duration: .2, ease: 'power2.out' }, 0);
    } else if (document.querySelector('.process .step')) {
      gsap.from('.process .step', {
        opacity: 0, y: 30, stagger: .14, duration: .5, ease: 'power2.out',
        scrollTrigger: { trigger: '.process .steps', start: 'top 82%', once: true },
      });
    }

    // Tarifas: la imagen central crece hasta llenar la pantalla y las palabras se apartan. Funciona en todos los tamaños.
    if (document.querySelector('.fees .intro')) {
      gsap.timeline({ scrollTrigger: { trigger: '.fees .intro-row', start: 'top top', end: '+=130%', pin: true, pinSpacing: true, anticipatePin: 1, invalidateOnRefresh: true, scrub: .35 } })
        .to('.fees .media', { width: '100vw', height: '100vh', borderRadius: 0, ease: 'power1.inOut', duration: 1 }, 0)
        .to('.fees .w.l', { xPercent: -60, opacity: 0, ease: 'none', duration: .6 }, 0)
        .to('.fees .w.r', { xPercent: 60, opacity: 0, ease: 'none', duration: .6 }, 0)
        .from('.fees .media img:nth-child(2)', { opacity: 0, duration: .25 }, .3)
        .from('.fees .media img:nth-child(3)', { opacity: 0, duration: .25 }, .6)
        .to('.fees .media', { '--dim': .85, duration: .35 }, .65);
    }

    // Contadores de experiencia: suben desde cero una sola vez.
    for (const el of document.querySelectorAll<HTMLElement>('[data-count]')) {
      const value = { n: 0 }, end = Number(el.dataset.count);
      gsap.to(value, {
        n: end, duration: 1.1, ease: 'power2.out', onUpdate: () => { el.textContent = String(Math.round(value.n)); },
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    }

    gsap.from('.contact-panel', {
      y: 55, scale: .96, ease: 'power2.out',
      scrollTrigger: { trigger: '.closing', start: 'top 80%', end: 'bottom bottom', scrub: .25 },
    });

  });

  // Con todo creado, recalcula posiciones de los pines para que no se solapen.
  requestAnimationFrame(() => ScrollTrigger.refresh());

  stopMotion = () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
    context.revert();
    document.documentElement.classList.remove('motion', 'motion-services');
    stopMotion = undefined;
  };
}

function afterScroll() {
  if (allowMotion.matches) void startMotion().catch(() => {
    // Si falla la carga, siguen disponibles el scroll nativo y todo el contenido.
  });
}

function updateMotionPreference() {
  if (allowMotion.matches) {
    addEventListener('scroll', afterScroll, { passive: true, once: true });
    if (scrollY > 0 || location.hash) afterScroll();
  } else {
    removeEventListener('scroll', afterScroll);
    stopMotion?.();
  }
}

allowMotion.addEventListener('change', updateMotionPreference);
updateMotionPreference();
