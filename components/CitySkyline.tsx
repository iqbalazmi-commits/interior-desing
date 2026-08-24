const skylines: Record<string, string> = {
  mumbai:
    "M0,220 L0,150 L20,150 L20,120 L36,120 L36,90 L52,90 L52,140 L70,140 L70,100 L70,80 L98,80 L98,60 L104,60 L104,80 L132,80 L132,130 L150,130 L150,110 L168,110 L168,150 L188,150 L188,95 L196,95 L196,70 L204,70 L204,95 L212,95 L212,150 L232,150 L232,120 L250,120 L250,160 L270,160 L270,135 L288,135 L288,100 L296,100 L296,135 L306,135 L306,175 L326,175 L326,145 L344,145 L344,180 L364,180 L364,150 L384,150 L384,220 Z",
  london:
    "M0,220 L0,170 L18,170 L18,145 L34,145 L34,175 L52,175 L52,120 L68,120 L68,60 L74,50 L80,60 L80,120 L96,120 L96,160 L116,160 L116,100 L124,100 L124,80 L132,80 L132,100 L140,100 L140,160 L160,160 L160,140 L178,140 L178,175 L198,175 L198,130 L216,130 L216,155 L216,175 L236,175 L236,145 L254,145 L254,180 L274,180 L274,150 L292,150 L292,185 L312,185 L312,160 L330,160 L330,190 L350,190 L350,165 L368,165 L368,200 L384,200 L384,220 Z",
  "middle-east":
    "M0,220 L0,180 L20,180 L20,150 L38,150 L38,190 L58,190 L58,130 L76,130 L76,170 L96,170 L96,110 L114,110 L114,150 L134,150 L134,90 L152,90 L152,140 L166,140 L166,40 L172,20 L178,40 L178,140 L192,140 L192,95 L210,95 L210,150 L230,150 L230,115 L248,115 L248,160 L268,160 L268,130 L286,130 L286,175 L306,175 L306,145 L324,145 L324,185 L344,185 L344,155 L362,155 L362,195 L384,195 L384,220 Z",
};

export default function CitySkyline({ city }: { city: "mumbai" | "london" | "middle-east" }) {
  const path = skylines[city];
  const gradId = `skyline-grad-${city}`;

  return (
    <svg
      viewBox="0 0 384 220"
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8CE86" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#8C6A22" stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id={`glow-${city}`} cx="50%" cy="85%" r="65%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="384" height="220" fill="#0B0B0B" />
      <rect width="384" height="220" fill={`url(#glow-${city})`} />

      {Array.from({ length: 5 }).map((_, i) => (
        <circle
          key={i}
          cx={30 + i * 80 + (i % 2) * 20}
          cy={20 + (i % 3) * 14}
          r="1"
          fill="#D4AF37"
          opacity={0.4}
        />
      ))}

      <path d={path} fill={`url(#${gradId})`} stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="1" />
      <line x1="0" y1="220" x2="384" y2="220" stroke="#D4AF37" strokeOpacity="0.3" />
    </svg>
  );
}
