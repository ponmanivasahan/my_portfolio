export function smoothScrollTo(elementId: string, offset: number = 80) {
  const cleanId = elementId.replace('#', '');
  const element = document.getElementById(cleanId);

  if (!element) return;

  const elementPosition = element.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - offset;

  window.scrollTo({
    top: Math.max(0, offsetPosition),
    behavior: 'smooth',
  });
}
