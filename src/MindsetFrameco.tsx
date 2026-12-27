import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

const CLAMP = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

const SANS = "'Inter', 'Helvetica Neue', 'Arial', sans-serif";
const SERIF = "'Playfair Display', 'Georgia', 'Times New Roman', serif";

/** 细腻点阵网格装饰层 */
const DotMatrix: React.FC<{
  left: number;
  top: number;
  cols: number;
  rows: number;
  opacity: number;
}> = ({ left, top, cols, rows, opacity }) => {
  if (opacity <= 0.01) return null;
  const gap = 22;
  const w = cols * gap;
  const h = rows * gap;
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ position: "absolute", left, top, opacity, pointerEvents: "none" }}
    >
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => (
          <circle
            key={`${r}-${c}`}
            cx={c * gap + 6}
            cy={r * gap + 6}
            r={2}
            fill="#9E9E9E"
          />
        ))
      )}
    </svg>
  );
};

/** 极简斜体衬线要点项 */
const SerifBullet: React.FC<{
  text: string;
  startFrame: number;
  fadeOutStart?: number;
  fadeOutEnd?: number;
}> = ({ text, startFrame, fadeOutStart, fadeOutEnd }) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [startFrame, startFrame + 26], [0, 1], {
    ...CLAMP,
    easing: EASE_OUT,
  });
  const exit =
    fadeOutStart !== undefined && fadeOutEnd !== undefined
      ? interpolate(frame, [fadeOutStart, fadeOutEnd], [1, 0], {
          ...CLAMP,
          easing: EASE_IN_OUT,
        })
      : 1;

  const opacity = enter * exit;
  const y = interpolate(enter, [0, 1], [18, 0]);
  const blur = interpolate(enter, [0, 1], [6, 0]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        fontFamily: SERIF,
        fontStyle: "italic",
        fontSize: 64,
        fontWeight: 500,
        lineHeight: 1.24,
        letterSpacing: "-0.015em",
        color: "#111111",
        opacity,
        transform: `translateY(${y}px)`,
        filter: `blur(${blur}px)`,
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          width: 9,
          height: 9,
          borderRadius: "50%",
          backgroundColor: "#111111",
          flexShrink: 0,
          marginTop: 4,
        }}
      />
      <span>{text}</span>
    </div>
  );
};

export const MindsetFrameco: React.FC = () => {
  const frame = useCurrentFrame();

  /* ---------- Act 1 (0 - 144f): our br[🧠]ins operates in two distinct modes ---------- */
  const act1In = interpolate(frame, [0, 20], [0, 1], { ...CLAMP, easing: EASE_OUT });
  const act1Out = interpolate(frame, [118, 146], [1, 0], { ...CLAMP, easing: EASE_IN_OUT });
  const act1Opacity = act1In * act1Out;

  const wOperates = interpolate(frame, [26, 40], [0, 1], CLAMP);
  const wInTwo = interpolate(frame, [50, 64], [0, 1], CLAMP);
  const wDistinct = interpolate(frame, [74, 88], [0, 1], CLAMP);
  const wModes = interpolate(frame, [86, 102], [0, 1], { ...CLAMP, easing: EASE_OUT });

  // 飘动折线装饰
  const zigTopX = interpolate(frame, [0, 144], [540, 110], CLAMP);
  const zigBotX = interpolate(frame, [0, 144], [740, 480], CLAMP);

  /* ---------- 彩色 3D 大脑：出现 → 右下 (System 1) → 平移至左上 (System 2) ---------- */
  const colorBrainAppear = interpolate(frame, [106, 152], [0, 1], {
    ...CLAMP,
    easing: EASE_OUT,
  });
  const panToSys2 = interpolate(frame, [324, 376], [0, 1], {
    ...CLAMP,
    easing: EASE_IN_OUT,
  });

  // 初始从小号上升放大到右下，再平滑平移到左上
  const s1X = interpolate(colorBrainAppear, [0, 1], [210, 168]);
  const s1Y = interpolate(colorBrainAppear, [0, 1], [685, 520]);
  const s1Scale = interpolate(colorBrainAppear, [0, 1], [0.46, 1.0]);

  const brainX = interpolate(panToSys2, [0, 1], [s1X, -185]);
  const brainY = interpolate(panToSys2, [0, 1], [s1Y, 240]);
  const brainScale = interpolate(panToSys2, [0, 1], [s1Scale, 0.96]);
  const floatY = Math.sin(frame * 0.045) * 6;

  /* ---------- 背景大圆弧与点阵网格 ---------- */
  const arcOpacity = interpolate(frame, [126, 156], [0, 1], CLAMP);
  const arcShiftX = interpolate(panToSys2, [0, 1], [0, 26]);
  const arcShiftY = interpolate(panToSys2, [0, 1], [0, -18]);

  const dotRightOpacity =
    interpolate(frame, [132, 162], [0, 0.48], CLAMP) *
    interpolate(frame, [324, 356], [1, 0], CLAMP);
  const dotLeftOpacity = interpolate(frame, [348, 382], [0, 0.48], CLAMP);

  /* ---------- System 1 列表离场平移 ---------- */
  const sys1ExitX = interpolate(frame, [320, 358], [0, -140], {
    ...CLAMP,
    easing: EASE_IN_OUT,
  });
  const sys1ExitOpacity = interpolate(frame, [320, 354], [1, 0], CLAMP);

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 42%, #F4F4F4 0%, #EAEAEA 72%, #E2E2E2 100%)",
        overflow: "hidden",
      }}
    >
      {/* 背景大圆弧 (Act 2 & Act 3) */}
      <svg
        width={720}
        height={1280}
        viewBox="0 0 720 1280"
        style={{
          position: "absolute",
          inset: 0,
          opacity: arcOpacity,
          transform: `translate(${arcShiftX}px, ${arcShiftY}px)`,
        }}
      >
        <path
          d="M -40 160 C 260 320, 440 760, 620 1260"
          fill="none"
          stroke="#DCDCDC"
          strokeWidth={44}
          strokeLinecap="round"
        />
      </svg>

      {/* 点阵网格：System 1 在右侧，System 2 在左下 */}
      <DotMatrix left={470} top={270} cols={11} rows={24} opacity={dotRightOpacity} />
      <DotMatrix left={28} top={560} cols={11} rows={20} opacity={dotLeftOpacity} />

      {/* 右上角常驻品牌标识 */}
      <div
        style={{
          position: "absolute",
          top: 256,
          right: 88,
          fontFamily: SANS,
          fontSize: 28,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "#111111",
          zIndex: 30,
        }}
      >
        @frameco
      </div>

      {/* ================= ACT 1: our br[🧠]ins ================= */}
      {act1Opacity > 0.01 && (
        <AbsoluteFill style={{ opacity: act1Opacity }}>
          {/* 顶部与底部极简折线 */}
          <svg
            width={68}
            height={30}
            viewBox="0 0 68 30"
            style={{ position: "absolute", left: zigTopX, top: 320 }}
          >
            <polyline
              points="2,20 16,4 32,26 48,6 64,18"
              fill="none"
              stroke="#222222"
              strokeWidth={3}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
          <svg
            width={68}
            height={30}
            viewBox="0 0 68 30"
            style={{ position: "absolute", left: zigBotX, top: 1055 }}
          >
            <polyline
              points="2,22 18,6 34,24 50,8 64,20"
              fill="none"
              stroke="#222222"
              strokeWidth={3}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>

          {/* 细长底座支柱与倒三角托架 */}
          <svg
            width={720}
            height={1280}
            viewBox="0 0 720 1280"
            style={{ position: "absolute", inset: 0 }}
          >
            <polygon points="342,718 378,718 360,746" fill="#AEAEAE" />
            <line
              x1={360}
              y1={744}
              x2={360}
              y2={1280}
              stroke="#A0A0A0"
              strokeWidth={5}
            />
          </svg>

          {/* 主排版块：our br [灰度大脑] ins */}
          <div
            style={{
              position: "absolute",
              top: 562,
              left: 0,
              right: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              {/* 小字 our 位于 br 上方 */}
              <span
                style={{
                  position: "absolute",
                  top: 6,
                  left: 38,
                  fontFamily: SANS,
                  fontSize: 34,
                  fontWeight: 700,
                  color: "#111111",
                  letterSpacing: "-0.02em",
                }}
              >
                our
              </span>

              <span
                style={{
                  fontFamily: SANS,
                  fontSize: 136,
                  fontWeight: 700,
                  letterSpacing: "-0.04em",
                  color: "#111111",
                  lineHeight: 1,
                }}
              >
                br
              </span>

              {/* 灰度 3D 大脑嵌入 a 的位置 */}
              <div
                style={{
                  width: 158,
                  height: 136,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 -4px",
                  transform: "translateY(10px)",
                }}
              >
                <Img
                  src={staticFile("brain.png")}
                  style={{
                    width: 156,
                    height: 156,
                    objectFit: "contain",
                    filter: "grayscale(1) contrast(1.12) brightness(0.84)",
                  }}
                />
              </div>

              <span
                style={{
                  fontFamily: SANS,
                  fontSize: 136,
                  fontWeight: 700,
                  letterSpacing: "-0.04em",
                  color: "#111111",
                  lineHeight: 1,
                }}
              >
                ins
              </span>
            </div>

            {/* 逐词浮现副标题 */}
            <div
              style={{
                marginTop: 14,
                display: "flex",
                alignItems: "baseline",
                gap: 8,
                fontFamily: SANS,
                fontSize: 28,
                fontWeight: 500,
                color: "#1B1B1B",
                letterSpacing: "-0.01em",
              }}
            >
              <span style={{ opacity: wOperates }}>operates</span>
              <span style={{ opacity: wInTwo }}>in two</span>
              <span style={{ opacity: wDistinct }}>distinct</span>
              <span
                style={{
                  opacity: wModes,
                  color: "#E86F70",
                  fontSize: 40,
                  fontWeight: 700,
                  marginLeft: 4,
                  transform: `translateY(${(1 - wModes) * 8}px)`,
                }}
              >
                modes
              </span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 彩色 3D 大脑主角（贯穿 Act 2 & Act 3） ================= */}
      {colorBrainAppear > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: brainX,
            top: brainY + floatY,
            width: 680,
            height: 680,
            opacity: colorBrainAppear,
            transform: `scale(${brainScale})`,
            transformOrigin: "center center",
            zIndex: 10,
            filter: "drop-shadow(0 28px 34px rgba(180, 60, 50, 0.14))",
          }}
        >
          <Img
            src={staticFile("brain.png")}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
      )}

      {/* ================= ACT 2: System 1 (左上斜体衬线) ================= */}
      {frame >= 170 && sys1ExitOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 56,
            top: 390,
            display: "flex",
            flexDirection: "column",
            gap: 10,
            zIndex: 20,
            opacity: sys1ExitOpacity,
            transform: `translateX(${sys1ExitX}px)`,
          }}
        >
          <SerifBullet text="Fast" startFrame={178} />
          <SerifBullet text="Automatic" startFrame={214} />
          <SerifBullet text="Unconscious" startFrame={278} />
        </div>
      )}

      {/* ================= ACT 3: System 2 (右下斜体衬线) ================= */}
      {frame >= 374 && (
        <div
          style={{
            position: "absolute",
            left: 318,
            top: 816,
            display: "flex",
            flexDirection: "column",
            gap: 10,
            zIndex: 20,
          }}
        >
          <SerifBullet text="Slow" startFrame={382} fadeOutStart={556} fadeOutEnd={590} />
          <SerifBullet text="Conscious" startFrame={412} fadeOutStart={556} fadeOutEnd={590} />
          <SerifBullet text="Effortfull" startFrame={468} fadeOutStart={556} fadeOutEnd={590} />
        </div>
      )}
    </AbsoluteFill>
  );
};
