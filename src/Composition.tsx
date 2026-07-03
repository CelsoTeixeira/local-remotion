import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const colors = {
  ink: "#111827",
  paper: "#f8fafc",
  slate: "#334155",
  teal: "#14b8a6",
  coral: "#f97360",
  blue: "#2563eb",
  yellow: "#facc15",
};

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const CodeLine: React.FC<{
  label: string;
  value: string;
  color: string;
  delay?: number;
}> = ({ label, value, color, delay = 0 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 18], [0, 1], clamp);
  const x = interpolate(frame, [delay, delay + 24], [-34, 0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${x}px)`,
        display: "grid",
        gridTemplateColumns: "180px 1fr",
        gap: 18,
        alignItems: "center",
        fontFamily: "Arial, Helvetica, sans-serif",
        fontSize: 31,
        lineHeight: 1.2,
      }}
    >
      <span style={{ color: colors.slate, fontWeight: 700 }}>{label}</span>
      <span
        style={{
          color,
          fontFamily: "Consolas, Monaco, monospace",
          fontWeight: 800,
        }}
      >
        {value}
      </span>
    </div>
  );
};

const ProgressTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, durationInFrames - 1], [0, 100], clamp);

  return (
    <div
      style={{
        position: "absolute",
        left: 84,
        right: 84,
        bottom: 58,
        height: 12,
        borderRadius: 999,
        backgroundColor: "rgba(17, 24, 39, 0.12)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: "100%",
          background: `linear-gradient(90deg, ${colors.teal}, ${colors.blue}, ${colors.coral})`,
        }}
      />
    </div>
  );
};

const MovingBars: React.FC = () => {
  const frame = useCurrentFrame();
  const bars = [0, 1, 2, 3, 4, 5, 6];

  return (
    <div
      style={{
        display: "flex",
        gap: 14,
        alignItems: "end",
        height: 172,
      }}
    >
      {bars.map((bar) => {
        const height = interpolate(
          Math.sin((frame + bar * 7) / 11),
          [-1, 1],
          [42, 158],
        );
        const color = [colors.teal, colors.yellow, colors.blue, colors.coral][
          bar % 4
        ];

        return (
          <div
            key={bar}
            style={{
              width: 44,
              height,
              borderRadius: 6,
              backgroundColor: color,
              boxShadow: "0 18px 35px rgba(15, 23, 42, 0.18)",
            }}
          />
        );
      })}
    </div>
  );
};

const SpringPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame,
    fps,
    config: {
      damping: 12,
      mass: 0.75,
      stiffness: 120,
    },
  });

  const rotation = interpolate(pop, [0, 1], [-8, 0]);

  return (
    <div
      style={{
        width: 360,
        minHeight: 220,
        padding: 32,
        borderRadius: 8,
        backgroundColor: colors.ink,
        color: colors.paper,
        transform: `scale(${pop}) rotate(${rotation}deg)`,
        transformOrigin: "center",
        boxShadow: "0 28px 70px rgba(15, 23, 42, 0.25)",
      }}
    >
      <div style={{ fontSize: 26, color: colors.yellow, fontWeight: 800 }}>
        spring()
      </div>
      <div style={{ marginTop: 16, fontSize: 48, fontWeight: 900 }}>
        Physical feel
      </div>
      <div style={{ marginTop: 14, fontSize: 24, color: "#cbd5e1" }}>
        Same frame input, softer arrival.
      </div>
    </div>
  );
};

export const MotionLab: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const second = (frame / fps).toFixed(2);

  const titleOpacity = interpolate(frame, [0, 24], [0, 1], clamp);
  const titleY = interpolate(frame, [0, 34], [34, 0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const cardY = interpolate(frame, [18, 54], [36, 0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.paper,
        color: colors.ink,
        fontFamily: "Arial, Helvetica, sans-serif",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(15, 23, 42, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 23, 42, 0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 54,
          left: 84,
          right: 84,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 74,
              fontWeight: 950,
              letterSpacing: 0,
              lineHeight: 0.95,
            }}
          >
            Remotion Motion Lab
          </div>
          <div
            style={{
              marginTop: 16,
              fontSize: 28,
              color: colors.slate,
              fontWeight: 700,
            }}
          >
            React components rendered frame by frame
          </div>
        </div>

        <div
          style={{
            width: 190,
            padding: "18px 20px",
            borderRadius: 8,
            backgroundColor: colors.ink,
            color: colors.paper,
            textAlign: "right",
            boxShadow: "0 18px 35px rgba(15, 23, 42, 0.18)",
          }}
        >
          <div style={{ fontSize: 22, color: "#cbd5e1", fontWeight: 800 }}>
            frame
          </div>
          <div style={{ fontSize: 52, fontWeight: 950 }}>
            {String(frame).padStart(3, "0")}
          </div>
          <div style={{ fontSize: 20, color: colors.yellow }}>
            {second}s
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          top: 250,
          bottom: 112,
          display: "grid",
          gridTemplateColumns: "1.05fr 0.95fr",
          gap: 42,
          transform: `translateY(${cardY}px)`,
        }}
      >
        <div
          style={{
            padding: 38,
            borderRadius: 8,
            backgroundColor: "rgba(255, 255, 255, 0.86)",
            border: "1px solid rgba(15, 23, 42, 0.1)",
            boxShadow: "0 28px 70px rgba(15, 23, 42, 0.14)",
          }}
        >
          <Sequence from={8} durationInFrames={120}>
            <CodeLine
              label="current"
              value={`frame = ${frame}`}
              color={colors.blue}
            />
            <div style={{ height: 24 }} />
            <CodeLine
              label="map"
              value="interpolate(frame, [0, 60], [0, 1])"
              color={colors.teal}
              delay={16}
            />
            <div style={{ height: 24 }} />
            <CodeLine
              label="feel"
              value="spring({ frame, fps })"
              color={colors.coral}
              delay={32}
            />
            <div style={{ height: 24 }} />
            <CodeLine
              label="edit"
              value="<Sequence from={90}>"
              color={colors.slate}
              delay={48}
            />
          </Sequence>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateRows: "1fr 1fr",
            gap: 28,
          }}
        >
          <div
            style={{
              borderRadius: 8,
              backgroundColor: "#ffffff",
              border: "1px solid rgba(15, 23, 42, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 28px 70px rgba(15, 23, 42, 0.12)",
            }}
          >
            <Sequence from={36} durationInFrames={144}>
              <MovingBars />
            </Sequence>
          </div>

          <div
            style={{
              borderRadius: 8,
              backgroundColor: "#e0f2fe",
              border: "1px solid rgba(15, 23, 42, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <Sequence from={72} durationInFrames={108}>
              <SpringPanel />
            </Sequence>
          </div>
        </div>
      </div>

      <ProgressTrack />
    </AbsoluteFill>
  );
};
