import styles from "./creative.module.css";

const EXPRESSIONS = [
  "Broadcast",
  "Motion",
  "Marketing",
  "Streaming",
  "Digital Products",
  "Brand Partnerships",
] as const;

const MARK = "/images/hbcu-go/hbcugo-sports-mark.png";

type Node = {
  label: string;
  lines?: readonly string[];
  x: number;
  y: number;
  tx: number;
  ty: number;
  anchor: "start" | "middle" | "end";
};

function orbit(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  labelGap: number,
): Node[] {
  return EXPRESSIONS.map((label, index) => {
    const angle = ((-90 + index * 60) * Math.PI) / 180;
    const cosine = Math.cos(angle);
    const sine = Math.sin(angle);
    const x = cx + rx * cosine;
    const y = cy + ry * sine;
    let anchor: Node["anchor"] = "middle";
    let tx = x;
    let ty = y;
    if (Math.abs(cosine) < 0.35) {
      ty = y + (sine < 0 ? -labelGap : labelGap + 6);
    } else if (cosine > 0) {
      anchor = "start";
      tx = x + labelGap * 0.65;
      ty = y + 5;
    } else {
      anchor = "end";
      tx = x - labelGap * 0.65;
      ty = y + 5;
    }
    return { label, x, y, tx, ty, anchor };
  });
}

function Diagram({
  width,
  height,
  cx,
  cy,
  rings,
  nodes,
  logo,
  statementY,
  inner,
  className,
}: {
  width: number;
  height: number;
  cx: number;
  cy: number;
  rings: Array<{ rx: number; ry: number; gold?: boolean }>;
  nodes: Node[];
  logo: { x: number; y: number; width: number; height: number };
  statementY: number;
  inner: number;
  className: string;
}) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      style={{ fontFamily: "inherit" }}
      aria-label="HBCU GO at the center of broadcast, motion, marketing, streaming, digital products, and brand partnerships."
    >
      <rect width={width} height={height} fill="#140818" />
      {rings.map((ring) => (
        <ellipse
          key={`${ring.rx}-${ring.ry}`}
          cx={cx}
          cy={cy}
          rx={ring.rx}
          ry={ring.ry}
          fill="none"
          stroke={ring.gold ? "#e4c36a" : "#8a63c4"}
          strokeWidth={ring.gold ? 1.25 : 1}
          opacity={ring.gold ? 0.7 : 0.45}
        />
      ))}
      {nodes.map((node) => {
        const dx = node.x - cx;
        const dy = node.y - cy;
        const length = Math.hypot(dx, dy) || 1;
        return (
          <line
            key={node.label}
            x1={cx + (dx / length) * inner}
            y1={cy + (dy / length) * inner}
            x2={node.x}
            y2={node.y}
            stroke="#e4c36a"
            strokeWidth="1"
            opacity="0.55"
          />
        );
      })}
      {nodes.map((node) => (
        <circle key={`${node.label}-dot`} cx={node.x} cy={node.y} r="4.5" fill="#e4c36a" />
      ))}
      <image
        href={MARK}
        x={logo.x}
        y={logo.y}
        width={logo.width}
        height={logo.height}
      />
      {nodes.map((node) => (
        <text
          key={`${node.label}-label`}
          x={node.tx}
          y={node.ty}
          textAnchor={node.anchor}
          fill="#f4efe6"
          fontSize={width > 800 ? 20 : 12}
          fontWeight="600"
          letterSpacing={width > 800 ? "0.12em" : "0.04em"}
        >
          {(node.lines ?? [node.label]).map((line, index) => (
            <tspan key={line} x={node.tx} dy={index === 0 ? 0 : width > 800 ? 26 : 16}>
              {line.toUpperCase()}
            </tspan>
          ))}
        </text>
      ))}
      <text
        x={width / 2}
        y={statementY}
        textAnchor="middle"
        fill="#e4c36a"
        fontSize={width > 800 ? 18 : 13}
        fontWeight="600"
        letterSpacing={width > 800 ? "0.28em" : "0.16em"}
      >
        ONE IDENTITY. MULTIPLE EXPRESSIONS.
      </text>
      <title>HBCU GO brand ecosystem, one identity across six expressions.</title>
    </svg>
  );
}

export function BrandEcosystem() {
  const desktop = orbit(800, 390, 500, 235, 36);
  const mobile: Node[] = [
    { label: "Broadcast", x: 250, y: 118, tx: 250, ty: 78, anchor: "middle" },
    { label: "Motion", x: 382, y: 210, tx: 396, ty: 206, anchor: "start" },
    { label: "Marketing", x: 382, y: 430, tx: 396, ty: 426, anchor: "start" },
    { label: "Streaming", x: 250, y: 522, tx: 250, ty: 556, anchor: "middle" },
    {
      label: "Digital Products",
      lines: ["Digital", "Products"],
      x: 118,
      y: 430,
      tx: 104,
      ty: 418,
      anchor: "end",
    },
    {
      label: "Brand Partnerships",
      lines: ["Brand", "Partnerships"],
      x: 118,
      y: 210,
      tx: 104,
      ty: 198,
      anchor: "end",
    },
  ];
  return (
    <div className={styles.ecosystemFrame}>
      <Diagram
        className={styles.ecosystemDesktop}
        width={1600}
        height={900}
        cx={800}
        cy={390}
        rings={[
          { rx: 210, ry: 100 },
          { rx: 340, ry: 165, gold: true },
          { rx: 500, ry: 235 },
        ]}
        nodes={desktop}
        logo={{ x: 650, y: 292, width: 300, height: 204 }}
        statementY={848}
        inner={150}
      />
      <Diagram
        className={styles.ecosystemMobile}
        width={500}
        height={760}
        cx={250}
        cy={320}
        rings={[
          { rx: 72, ry: 86 },
          { rx: 132, ry: 202, gold: true },
        ]}
        nodes={mobile}
        logo={{ x: 172, y: 268, width: 156, height: 106 }}
        statementY={710}
        inner={78}
      />
    </div>
  );
}
