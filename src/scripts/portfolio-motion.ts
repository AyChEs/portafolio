const desktop = matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

let stopMotion: (() => void) | undefined;

async function startMotion() {
  const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
    import('gsap'), import('gsap/ScrollTrigger'), import('lenis'),
  ]);
  if (!desktop.matches || stopMotion) return;

  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ duration: .72 });
  const tick = (time: number) => lenis.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);

  const context = gsap.context(() => {
    for (const element of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
      if (element.getBoundingClientRect().top < innerHeight * .85) continue;
      gsap.from(element, {
        y: 18,
        opacity: .73,
        duration: .55,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true },
      });
    }

    gsap.to('.machine img', {
      yPercent: 11, scale: 1.1, ease: 'none',
      scrollTrigger: { trigger: '.cover', start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.fromTo('[data-line]', { color: '#929295', y: 18 }, {
      color: '#ffffff', y: 0, stagger: .45, ease: 'none',
      scrollTrigger: { trigger: '.manifesto', start: 'top 40%', end: 'bottom 95%', scrub: .3 },
    });
    for (const card of document.querySelectorAll('.cx-proj')) {
      gsap.from(card, {
        rotate: -3, scale: .93, y: 55, ease: 'none',
        scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 32%', scrub: .35 },
      });
    }

    for (const element of document.querySelectorAll<HTMLElement>('[data-count]')) {
      const value = Number(element.textContent);
      const counter = { value: 0 };
      gsap.to(counter, {
        value,
        duration: .65,
        ease: 'power2.out',
        onUpdate() { element.textContent = String(Math.round(counter.value)); },
        scrollTrigger: { trigger: element, start: 'top 87%', once: true },
      });
    }

    const visual = document.querySelector<HTMLElement>('[data-darsi-visual]');
    if (!visual) return;
    const steps = Array.from(document.querySelectorAll<HTMLElement>('[data-darsi-step]'));
    const frames = Array.from(visual.querySelectorAll<HTMLElement>('[data-darsi-frame]'));
    visual.setAttribute('data-enhanced', '');
    let previous = -1;
    const updateStep = () => {
      const readingLine = innerHeight * .57;
      const active = steps.findLastIndex((step) => step.getBoundingClientRect().top <= readingLine);
      const index = Math.max(0, active);
      if (previous === index) return;
      previous = index;
      steps.forEach((step, position) => step.toggleAttribute('data-current-step', position === index));
      frames.forEach((frame, position) => frame.toggleAttribute('data-active', position === index));
    };
    ScrollTrigger.create({
      trigger: visual.closest('section') ?? visual,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: updateStep,
      onRefresh: updateStep,
    });
    updateStep();
  });

  stopMotion = () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
    context.revert();
    document.querySelector('[data-darsi-visual]')?.removeAttribute('data-enhanced');
    document.querySelector('[data-current-step]')?.removeAttribute('data-current-step');
    document.querySelectorAll<HTMLElement>('[data-count]').forEach((element) => {
      element.textContent = element.dataset.count ?? '';
    });
    stopMotion = undefined;
  };
}

function afterScroll() {
  if (desktop.matches) void startMotion().catch(() => {
    // Si falla la carga, siguen disponibles el scroll nativo y todo el contenido.
  });
}

function updateMotionPreference() {
  if (desktop.matches) {
    addEventListener('scroll', afterScroll, { passive: true, once: true });
    if (scrollY > 0 || location.hash) afterScroll();
  } else {
    removeEventListener('scroll', afterScroll);
    stopMotion?.();
  }
}

desktop.addEventListener('change', updateMotionPreference);
updateMotionPreference();
