export const polarToXY = (angleDeg: number, radiusPct: number) => {
  const rad = (angleDeg * Math.PI) / 180;
  const x = 50 + Math.cos(rad) * radiusPct;
  const y = 50 + Math.sin(rad) * radiusPct;
  return { x: `${x}%`, y: `${y}%` };
};
