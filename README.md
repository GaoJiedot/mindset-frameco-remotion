# Mindset · FrameCo 动态思维模式 · Remotion 复刻

使用 [Remotion 4](https://www.remotion.dev/) 复刻的 **9:16 竖屏（720×1280 @ 60fps，592 帧 / 9.87 秒）** 极简杂志风动效短片。

## 视觉与动效拆解

| 段落 | 时间码（帧数） | 视觉构图与动效细节 |
|---|---|---|
| **Act 1 · 破题** | `0.00s – 2.30s` (`0–138f`) | 浅灰工作室径向渐变底（`#F4F4F4 → #E2E2E2`）、细长底座托起灰度 3D 大脑嵌入粗体无衬线 `our br[🧠]ins`、`operates in two distinct modes`（`modes` 珊瑚红 `#E86F70` 高亮）逐词浮现、双折线横移装饰 |
| **转场 · 色彩觉醒** | `1.77s – 2.53s` (`106–152f`) | 珊瑚红 3D 大脑从画面中下方升起并放大，Act 1 排版与底座柔和淡出，背景大圆弧与右侧点阵网格浮现 |
| **Act 2 · System 1** | `2.30s – 5.60s` (`138–336f`) | 珊瑚红 3D 大脑停驻右下角微幅悬浮，左上角经典斜体衬线（Playfair Display / Georgia Italic）依次柔焦浮现 `• Fast`、`• Automatic`、`• Unconscious` |
| **转场 · 对角运镜** | `5.40s – 6.27s` (`324–376f`) | System 1 列表向左滑出，3D 大脑沿对角线平滑平移至左上角裁切构图，背景圆弧与点阵同步切换至左侧 |
| **Act 3 · System 2** | `6.27s – 9.87s` (`376–592f`) | 右下角斜体衬线依次浮现 `• Slow`、`• Conscious`、`• Effortfull`，末尾柔焦收束淡出 |

## 本地运行与渲染

```bash
# 1. 安装依赖
npm install

# 2. 启动 Remotion Studio 实时预览
npm run dev

# 3. 渲染输出 MP4 (720x1280 @ 60fps)
npm run render
```

渲染产物默认输出到 `out/mindset-frameco.mp4`。
