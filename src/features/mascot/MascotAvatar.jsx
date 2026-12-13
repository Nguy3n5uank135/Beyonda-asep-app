import { useMascot } from './useMascot';

export default function MascotAvatar({ size = 40 }) {
  const { mascot } = useMascot();
  return (
    <span
      className="mc-avatar"
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.6,
        background: `hsl(${mascot.hue} 80% 90%)`,
      }}
    >
      {mascot.emoji}
    </span>
  );
}