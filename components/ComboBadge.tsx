"use client";

export default function ComboBadge({ combo }: { combo: number }) {
  if (combo < 5) return null;
  return (
    <div className="combo-badge" key={`badge-${combo}`}>
      <span className="combo-num">×{combo}</span>
      <span className="combo-word">
        {combo >= 50
          ? "GODLIKE"
          : combo >= 25
            ? "OVERDRIVE"
            : combo >= 10
              ? "RAMPAGE"
              : "COMBO"}
      </span>
      <span className="combo-ring" />
    </div>
  );
}
