const CLOUDS = [
  { left: '3%', width: 180, duration: 48, delay: -34, opacity: 0.8, blur: 2 },
  { left: '22%', width: 120, duration: 62, delay: -54, opacity: 0.55, blur: 4 },
  { left: '41%', width: 220, duration: 55, delay: -18, opacity: 0.75, blur: 3 },
  { left: '63%', width: 140, duration: 42, delay: -40, opacity: 0.6, blur: 3 },
  { left: '80%', width: 200, duration: 66, delay: -25, opacity: 0.85, blur: 2 },
  { left: '12%', width: 150, duration: 58, delay: -6, opacity: 0.65, blur: 3 },
  { left: '52%', width: 110, duration: 50, delay: -47, opacity: 0.5, blur: 4 },
  { left: '90%', width: 130, duration: 45, delay: -12, opacity: 0.6, blur: 3 },
];

function Cloud({ left, width, duration, delay, opacity, blur }) {
  const height = Math.round(width * 0.34);

  return (
    <div
      className="absolute"
      style={{
        left,
        bottom: '-170px',
        width,
        height,
        opacity,
        filter: `blur(${blur}px)`,
        animation: `cloud-rise ${duration}s linear ${delay}s infinite`,
      }}
    >
      <span
        className="absolute bottom-0 left-0 right-0 rounded-full bg-white"
        style={{ height: '58%' }}
      />
      <span
        className="absolute rounded-full bg-white"
        style={{
          width: '46%',
          paddingBottom: '30%',
          left: '16%',
          bottom: '36%',
        }}
      />
      <span
        className="absolute rounded-full bg-white"
        style={{
          width: '34%',
          paddingBottom: '23%',
          right: '14%',
          bottom: '40%',
        }}
      />
    </div>
  );
}

export default function Clouds() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {CLOUDS.map((cloud, index) => (
        <Cloud key={index} {...cloud} />
      ))}
    </div>
  );
}
