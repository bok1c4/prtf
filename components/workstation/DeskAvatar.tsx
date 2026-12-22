import { useEffect, useRef } from "react";

// Draw at the sprite's native resolution. CSS scales it without interpolation.
function drawAvatar(ctx: CanvasRenderingContext2D, frame: number) {
  ctx.clearRect(0, 0, 95, 70);
  const rect = (color: string, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  const ink = "#161121",
    hair = "#5a3e62",
    lightHair = "#8a6388",
    jacket = "#9857cf",
    cuff = "#cd8df1",
    shade = "#693aa0",
    skin = "#edb68d";
  const head = frame === 1 ? 1 : 0;
  const left = frame % 2 ? 2 : 0;
  const right = frame >= 2 ? 2 : 0;
  rect("#0d0d1a", 15, 63, 65, 4);
  rect(ink, 32, 39, 32, 26);
  rect("#4c3a66", 35, 42, 26, 20);
  rect("#2d2144", 37, 59, 22, 4);
  rect(ink, 25, 32, 45, 26);
  rect(jacket, 28, 35, 39, 20);
  rect(shade, 28, 48, 39, 7);
  rect("#b271e5", 36, 35, 23, 7);
  rect(ink, 20, 29 - left, 15, 13);
  rect(shade, 22, 31 - left, 11, 9);
  rect(cuff, 22, 29 - left, 11, 5);
  rect(ink, 60, 29 - right, 15, 13);
  rect(shade, 62, 31 - right, 11, 9);
  rect(cuff, 62, 29 - right, 11, 5);
  rect(ink, 20, 23 - left, 12, 8);
  rect(skin, 22, 24 - left, 8, 5);
  rect(ink, 64, 23 - right, 12, 8);
  rect(skin, 66, 24 - right, 8, 5);
  rect(ink, 43, 26 - head, 11, 12);
  rect(skin, 45, 28 - head, 7, 8);
  rect(ink, 36, 7 - head, 24, 23);
  rect(ink, 40, 4 - head, 16, 5);
  rect(ink, 33, 11 - head, 5, 14);
  rect(ink, 58, 12 - head, 5, 13);
  rect(hair, 38, 9 - head, 20, 18);
  rect(hair, 41, 6 - head, 14, 5);
  rect(lightHair, 40, 9 - head, 15, 4);
  rect("#725272", 37, 13 - head, 5, 9);
  rect("#422b51", 43, 21 - head, 15, 7);
  rect(skin, 35, 19 - head, 4, 6);
  rect(skin, 57, 19 - head, 4, 6);
  rect("#86edd9", 35, 23 - head, 2, 3);
  rect("#86edd9", 59, 23 - head, 2, 3);
  rect(ink, 42, 42, 11, 9);
  rect("#ba8ff3", 44, 44, 7, 5);
  rect(shade, 46, 45, 3, 3);
  rect(ink, 42, 55, 12, 9);
  rect("#3b2b54", 45, 58, 6, 5);
  rect("#625176", 39, 64, 19, 2);
}

export default function DeskAvatar({ activity }: { activity: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const burstEnds = activity ? performance.now() + 1000 : 0;
    let timer = 0;
    let lastFrame = -1;

    function draw() {
      const typing =
        performance.now() < burstEnds ||
        element?.parentElement?.matches(":hover");
      const frame = motion.matches
        ? 0
        : Math.floor(performance.now() / (typing ? 145 : 530)) % 4;
      if (frame === lastFrame || !context) return;
      drawAvatar(context, frame);
      lastFrame = frame;
    }

    function syncMotion() {
      window.clearInterval(timer);
      draw();
      if (!motion.matches) timer = window.setInterval(draw, 85);
    }

    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      window.clearInterval(timer);
      motion.removeEventListener("change", syncMotion);
    };
  }, [activity]);

  return <canvas ref={canvas} width={95} height={70} aria-hidden="true" />;
}
