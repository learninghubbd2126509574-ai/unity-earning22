import confetti from 'canvas-confetti';

export function triggerSuccessFeedback(origin?: { x: number; y: number }) {
  try {
    confetti({
      particleCount: 35,
      spread: 60,
      startVelocity: 25,
      origin: origin || { y: 0.7, x: 0.5 },
      colors: ['#25D366', '#3b82f6', '#10b981', '#f59e0b', '#ec4899'],
      disableForReducedMotion: true,
      ticks: 150
    });
  } catch {
    // safe fallback
  }
}

export function triggerBigOfferCelebration(_clickOrigin?: { x: number; y: number }) {
  try {
    // Always launch strictly from the Bottom Center of the viewport (নিচে একদম মিডল থেকে সোজা উপরে উঠবে)
    const centerX = 0.5;

    // Stage 1: Ultra-narrow High Velocity Rocket Stream (নিচে মিডল থেকে সোজা উপরে উঠবে)
    confetti({
      particleCount: 65,
      angle: 90,
      spread: 8,
      startVelocity: 95,
      origin: { x: centerX, y: 0.99 },
      colors: ['#FFD700', '#FF0055', '#25D366', '#0056D2', '#FFA500', '#FFFFFF'],
      shapes: ['star', 'circle', 'square'],
      gravity: 1.1,
      ticks: 120,
      scalar: 1.25
    });

    // Stage 1.5: Rocket ascension mid-trail booster
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 90,
        spread: 14,
        startVelocity: 75,
        origin: { x: centerX, y: 0.65 },
        colors: ['#FFD700', '#FF0055', '#25D366', '#8B5CF6'],
        shapes: ['star', 'circle', 'square'],
        gravity: 0.9,
        ticks: 130,
        scalar: 1.3
      });
    }, 90);

    // Stage 2: Grand Party Popper Canopy Explosion at Upper Sky (উপরে গিয়ে চারদিকে প্রফেশনালভাবে ছড়ায় যাবে)
    setTimeout(() => {
      confetti({
        particleCount: 180,
        angle: 90,
        spread: 180,
        startVelocity: 65,
        origin: { x: centerX, y: 0.22 },
        colors: ['#FFD700', '#FF0055', '#25D366', '#0056D2', '#8B5CF6', '#EC4899', '#06B6D4', '#FFA500', '#FFFFFF'],
        shapes: ['star', 'circle', 'square'],
        gravity: 0.75,
        ticks: 350,
        scalar: 1.5
      });
    }, 200);

    // Stage 3: Dual Side Party Poppers Burst (দুই পাশে বিস্তৃত হয়ে পার্টি পেপার ছড়ানো)
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 100,
        startVelocity: 55,
        origin: { x: 0.2, y: 0.35 },
        colors: ['#FFD700', '#FF4500', '#25D366', '#0056D2'],
        shapes: ['circle', 'square', 'star'],
        ticks: 250,
        scalar: 1.25
      });
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 100,
        startVelocity: 55,
        origin: { x: 0.8, y: 0.35 },
        colors: ['#0056D2', '#8B5CF6', '#FFD700', '#EC4899'],
        shapes: ['circle', 'square', 'star'],
        ticks: 250,
        scalar: 1.25
      });
    }, 340);

    // Stage 4: Golden Glitter Party Rain (উপর থেকে আস্তে ঝরে পড়া)
    setTimeout(() => {
      confetti({
        particleCount: 75,
        spread: 200,
        startVelocity: 25,
        origin: { x: centerX, y: 0.12 },
        colors: ['#FFD700', '#FFFFFF', '#FFA500', '#25D366', '#37AEE2'],
        shapes: ['star', 'circle'],
        gravity: 0.5,
        ticks: 260,
        scalar: 1.2
      });
    }, 500);
  } catch {
    // safe fallback
  }
}

export function triggerPaymentSubmitSuccess() {
  try {
    confetti({
      particleCount: 65,
      spread: 80,
      startVelocity: 35,
      origin: { y: 0.6, x: 0.5 },
      colors: ['#25D366', '#128C7E', '#3b82f6', '#6366f1', '#10b981'],
      ticks: 200
    });
  } catch {
    // safe fallback
  }
}

