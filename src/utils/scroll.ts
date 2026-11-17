let activeAnimationId: number | null = null;

/**
 * Animated smooth scroll with configurable duration and cubic easing
 * Designed for slow, relaxed, cinematic transitions across long sections
 */
export function smoothScrollToY(targetY: number, customDuration?: number) {
  if (typeof window === 'undefined') return;

  // Cancel any currently active scroll animation
  if (activeAnimationId !== null) {
    cancelAnimationFrame(activeAnimationId);
    activeAnimationId = null;
  }

  const startY = window.pageYOffset || document.documentElement.scrollTop;
  const distance = targetY - startY;

  // If already at or very close to target, finish immediately
  if (Math.abs(distance) < 2) return;

  // Calculate duration based on distance so long journeys (e.g. top to bottom) are relaxed and slow
  // Default range: 900ms up to 1500ms
  const calculatedDuration = Math.min(
    1500,
    Math.max(900, Math.abs(distance) * 0.4)
  );
  const duration = customDuration ?? calculatedDuration;

  const startTime = performance.now();

  // Smooth cubic easeInOut curve for gentle acceleration and deceleration
  const easeInOutCubic = (t: number): number => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };

  const step = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(1, elapsed / duration);
    const ease = easeInOutCubic(progress);

    window.scrollTo(0, startY + distance * ease);

    if (progress < 1) {
      activeAnimationId = requestAnimationFrame(step);
    } else {
      activeAnimationId = null;
    }
  };

  activeAnimationId = requestAnimationFrame(step);
}

/**
 * Scroll to target element with slow, smooth easing
 */
export function smoothScrollTo(elementId: string, offset: number = 80) {
  const cleanId = elementId.replace('#', '');
  if (cleanId === 'hero' || cleanId === 'top') {
    smoothScrollToY(0);
    return;
  }

  const element = document.getElementById(cleanId);
  if (!element) return;

  const elementPosition = element.getBoundingClientRect().top;
  const currentY = window.pageYOffset || document.documentElement.scrollTop;
  const targetY = Math.max(0, elementPosition + currentY - offset);

  smoothScrollToY(targetY);
}

/**
 * Scroll back to the top with slow, smooth easing
 */
export function smoothScrollToTop() {
  smoothScrollToY(0);
}
