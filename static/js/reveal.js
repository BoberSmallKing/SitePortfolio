gsap.registerPlugin(ScrollTrigger);
gsap.utils.toArray('[data-reveal]').forEach(el => {
  gsap.fromTo(el, { opacity: 0, y: 30 }, {
    opacity: 1, y: 0, duration: .8, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 85%' }
  });
});