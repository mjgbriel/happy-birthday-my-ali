import confetti from 'canvas-confetti';

const ROMANTIC_COLORS = ['#f43f5e', '#fb7185', '#fda4af', '#e11d48', '#d4a373', '#f5d0c5', '#fff1f2'];

/**
 * Fires a graceful, celebratory burst of rose-gold & crimson confetti.
 */
export function triggerRomanticConfetti(intensity = 'normal') {
  const heartShape =
    typeof confetti.shapeFromText === 'function'
      ? confetti.shapeFromText({ text: '❤️', scalar: 1.6 })
      : 'circle';

  if (intensity === 'grand') {
    const end = Date.now() + 2600;
    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 65,
        origin: { x: 0, y: 0.72 },
        colors: ROMANTIC_COLORS,
        shapes: ['circle', heartShape],
        scalar: 1.1,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 65,
        origin: { x: 1, y: 0.72 },
        colors: ROMANTIC_COLORS,
        shapes: ['circle', heartShape],
        scalar: 1.1,
      });
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    confetti({
      particleCount: 90,
      spread: 110,
      startVelocity: 42,
      origin: { y: 0.58 },
      colors: ROMANTIC_COLORS,
      shapes: ['circle', heartShape],
    });
    return;
  }

  confetti({
    particleCount: 65,
    spread: 85,
    startVelocity: 34,
    origin: { y: 0.65 },
    colors: ROMANTIC_COLORS,
    shapes: ['circle', heartShape],
  });
}
