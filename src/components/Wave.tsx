type WaveProps = { light?: string };

export default function Wave({ light = "#fff" }: WaveProps) {
  return (
    <svg className="section-wave" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
      <path fill="#007ac8" d="M0 12C260 110 520 43 815 62S1220 100 1440 13V100H0Z" />
      <path fill="#00b9ee" d="M0 34C240 117 540 61 815 73S1220 94 1440 31V100H0Z" />
      <path fill={light} d="M0 57C290 104 530 70 815 83S1220 90 1440 48V100H0Z" />
    </svg>
  );
}
