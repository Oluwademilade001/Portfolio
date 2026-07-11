import "./HeroWeb.css";

function HeroWeb() {
  const center = 300;
  const outerRadius = 250;
  const ringRadii = [250, 215, 180, 145, 115, 90, 68];
  const spokes = 8;

  const getPoint = (radius, angle) => ({
    x: center + radius * Math.cos(angle),
    y: center + radius * Math.sin(angle),
  });

  const createRing = (radius) => {
    let d = "";

    for (let i = 0; i < spokes; i++) {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / spokes;
      const nextAngle = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / spokes;

      const p1 = getPoint(radius, angle);
      const p2 = getPoint(radius, nextAngle);

      // pull the curve slightly toward the center
      const midAngle = (angle + nextAngle) / 2;
      const controlRadius = radius - radius * 0.22;

      const cp = getPoint(controlRadius, midAngle);

      if (i === 0) {
        d += `M ${p1.x} ${p1.y}`;
      }

      d += ` Q ${cp.x} ${cp.y} ${p2.x} ${p2.y}`;
    }

    d += " Z";

    return d;
  };

  return (
    <svg className="spider-web" viewBox="0 0 600 600">
      {/* Rings */}
      {ringRadii.map((radius, i) => {
        return <path key={i} d={createRing(radius)} className="ring" />;
      })}

      {/* Spokes */}
      {[...Array(spokes)].map((_, i) => {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / spokes;

        const p = getPoint(outerRadius, angle);

        return (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={p.x}
            y2={p.y}
            className="spoke"
          />
        );
      })}
      {ringRadii.map((radius, r) =>
        [...Array(spokes)].map((_, i) => {
          const angle = -Math.PI / 2 + (i * 2 * Math.PI) / spokes;

          const p = getPoint(radius, angle);

          return (
            <circle
              key={`${r}-${i}`}
              cx={p.x}
              cy={p.y}
              r="2"
              className="node"
            />
          );
        }),
      )}
    </svg>
  );
}

export default HeroWeb;
