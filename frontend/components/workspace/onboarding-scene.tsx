"use client"

import {
  ArrowUp,
  Bookmark,
  BookMarked,
  Calculator,
  CircleHelp,
  FileText,
  FunctionSquare,
  Hand,
  MousePointer2,
  Pencil,
  Plus,
  Type,
} from "lucide-react"
import type { CSSProperties } from "react"
import { TutorAvatar } from "./tutor-avatar"

const SCENE_CSS = `
.ob-stage {
  position: absolute;
  inset: 0;
  container-type: size;
  overflow: hidden;
  --ob: 8.4s;
}
.ob-dots {
  background-color: color-mix(in oklab, var(--muted) 78%, var(--background));
  background-image: radial-gradient(
    circle,
    color-mix(in oklab, var(--foreground) 18%, transparent) 1px,
    transparent 1.15px
  );
  background-size: 13px 13px;
}
.ob-plain {
  background:
    radial-gradient(120% 90% at 100% -10%, color-mix(in oklab, var(--brand-purple) 13%, transparent), transparent 52%),
    radial-gradient(90% 80% at -12% 115%, color-mix(in oklab, var(--brand-red) 11%, transparent), transparent 48%),
    color-mix(in oklab, var(--muted) 46%, var(--card));
}
.ob-lift {
  box-shadow:
    0 1px 1px rgb(0 0 0 / 0.04),
    0 12px 28px -16px rgb(0 0 0 / 0.28);
}
.ob-g-pdf,
.ob-g-cursor,
.ob-g-chip,
.ob-g-typed,
.ob-g-menu,
.ob-g-bubble,
.ob-g-think,
.ob-g-q,
.ob-g-s1,
.ob-g-s2,
.ob-g-s3 { opacity: 0; }
.ob-g-pdf { left: 8%; top: 34%; transform: scale(0.9); }
.ob-g-cursor { left: 14%; top: 34%; }
.ob-g-chip { transform: translateY(4px) scale(0.92); }
.ob-g-menu { transform: translateY(6px) scale(0.96); transform-origin: bottom left; }
.ob-g-bubble { transform: translateY(6px) scale(0.97); }
.ob-g-q, .ob-g-s1, .ob-g-s2, .ob-g-s3 { transform: translateY(7px); }
.ob-g-plus-fill { opacity: 0; }
.ob-g-math { background: color-mix(in oklab, var(--brand) 16%, transparent); }
.ob-m-cursor, .ob-m-fill, .ob-m-solid, .ob-m-plus-s, .ob-m-plus-f, .ob-m-ring, .ob-m-menu { opacity: 0; }
.ob-m-cursor { left: 62%; top: 66%; }
.ob-m-plus-s, .ob-m-plus-f { transform: scale(0.65); }
.ob-m-menu { transform: translateY(4px) scale(0.96); transform-origin: bottom left; }
.ob-m-outline { color: var(--muted-foreground); }
.ob-t-pdf, .ob-t-cursor, .ob-t-chip, .ob-t-menu, .ob-t-k, .ob-t-user, .ob-t-reply, .ob-t-card { opacity: 0; }
.ob-t-caret {
  display: inline-block;
  width: 1px;
  height: 0.95em;
  margin-left: 1px;
  background: currentColor;
  animation: ob-t-blink 0.75s steps(1) infinite;
}
.ob-t-hl {
  border-radius: 3px;
  background: color-mix(in oklab, var(--brand) 24%, transparent);
  box-shadow: 0 0 0 1px color-mix(in oklab, var(--brand) 40%, transparent);
}
.ob-t-pdf { left: 34%; top: 32%; transform: scale(0.9); }
.ob-t-cursor { left: 38%; top: 40%; }
.ob-t-chip { transform: translateY(4px) scale(0.92); }
.ob-t-menu { transform: translateY(4px) scale(0.96); transform-origin: bottom left; }
.ob-f-float {
  animation-name: ob-f-float;
  animation-duration: var(--ob-dur, 6s);
  animation-delay: var(--ob-delay, 0s);
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}

@keyframes ob-g-pdf {
  0% { opacity: 0; left: 8%; top: 34%; transform: scale(0.9); animation-timing-function: linear; }
  5% { opacity: 1; left: 10%; top: 38%; transform: scale(1); animation-timing-function: linear; }
  27.7% { opacity: 1; left: 58%; top: 84%; transform: scale(1); }
  33.7% { opacity: 0; left: 62%; top: 88%; transform: scale(0.8); }
  100% { opacity: 0; left: 8%; top: 34%; transform: scale(0.9); }
}
@keyframes ob-g-cursor {
  0% { opacity: 0; left: 14%; top: 36%; transform: scale(1); animation-timing-function: linear; }
  5% { opacity: 1; left: 16%; top: 40%; animation-timing-function: linear; }
  27.7% { opacity: 1; left: 64%; top: 86%; animation-timing-function: cubic-bezier(0.32, 0.16, 0.24, 1); }
  33.9% { opacity: 1; left: 58.1%; top: 93.2%; transform: scale(1); }
  37% { opacity: 1; left: 58.1%; top: 93.6%; transform: scale(0.86); }
  40% { opacity: 1; left: 58.6%; top: 93.2%; transform: scale(1); animation-timing-function: cubic-bezier(0.32, 0.16, 0.24, 1); }
  46.2% { opacity: 1; left: 63.5%; top: 88.5%; transform: scale(1); }
  49.3% { opacity: 1; left: 63.5%; top: 88.9%; transform: scale(0.86); }
  52.3% { opacity: 1; left: 64.1%; top: 88.5%; transform: scale(1); animation-timing-function: cubic-bezier(0.32, 0.16, 0.24, 1); }
  63.4% { opacity: 1; left: 96.1%; top: 93.2%; transform: scale(1); }
  66.5% { opacity: 1; left: 96.1%; top: 93.6%; transform: scale(0.86); }
  69.5% { opacity: 1; left: 92%; top: 90%; transform: scale(1); animation-timing-function: cubic-bezier(0.32, 0.16, 0.24, 1); }
  76.5% { opacity: 0; left: 88%; top: 84%; }
  100% { opacity: 0; left: 14%; top: 36%; transform: scale(1); }
}
@keyframes ob-g-chip {
  0%, 26.7% { opacity: 0; transform: translateY(4px) scale(0.9); }
  32.7%, 63.4% { opacity: 1; transform: none; }
  68.4%, 100% { opacity: 0; transform: translateY(2px) scale(0.96); }
}
@keyframes ob-g-menu {
  0%, 38% { opacity: 0; transform: translateY(6px) scale(0.96); }
  42%, 53.3% { opacity: 1; transform: none; }
  57.3%, 100% { opacity: 0; transform: translateY(4px) scale(0.98); }
}
@keyframes ob-g-item {
  0%, 45.3% { background-color: transparent; }
  48.3%, 52.3% { background-color: var(--accent); }
  100% { background-color: transparent; }
}
@keyframes ob-g-plus {
  0%, 35% { transform: scale(1); }
  38% { transform: scale(0.84); }
  42%, 100% { transform: scale(1); }
}
@keyframes ob-g-plus-fill {
  0%, 38% { opacity: 0; }
  42%, 53.3% { opacity: 1; }
  57.3%, 100% { opacity: 0; }
}
@keyframes ob-g-plus-icon {
  0%, 38% { color: var(--muted-foreground); }
  42%, 53.3% { color: white; }
  57.3%, 100% { color: var(--muted-foreground); }
}
@keyframes ob-g-typed {
  0%, 50.3% { opacity: 0; }
  54.3%, 64.4% { opacity: 1; }
  68.5%, 100% { opacity: 0; }
}
@keyframes ob-g-ph {
  0%, 50.3% { opacity: 1; }
  54.3%, 64.4% { opacity: 0; }
  68.5%, 100% { opacity: 1; }
}
@keyframes ob-g-send {
  0%, 63.5% { transform: scale(1); }
  66.5% { transform: scale(0.84); }
  70.5%, 100% { transform: scale(1); }
}
@keyframes ob-g-bubble {
  0%, 65.5% { opacity: 0; transform: translateY(6px) scale(0.97); }
  71.5%, 96% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translateY(4px) scale(0.98); }
}
@keyframes ob-g-think {
  0%, 68.5% { opacity: 0; }
  72.5%, 81.5% { opacity: 1; }
  87.5%, 100% { opacity: 0; }
}
@keyframes ob-g-blink {
  0%, 80%, 100% { opacity: 0.3; }
  40% { opacity: 1; }
}
@keyframes ob-g-q {
  0%, 73.5% { opacity: 0; transform: translateY(8px); }
  77.5%, 96% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translateY(6px); }
}
@keyframes ob-g-s1 {
  0%, 78.5% { opacity: 0; transform: translateY(8px); }
  82.5%, 96% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translateY(6px); }
}
@keyframes ob-g-s2 {
  0%, 83.5% { opacity: 0; transform: translateY(8px); }
  87.5%, 96% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translateY(6px); }
}
@keyframes ob-g-s3 {
  0%, 88.5% { opacity: 0; transform: translateY(8px); }
  92.5%, 96% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translateY(6px); }
}
.ob-w-cursor, .ob-w-menu, .ob-w-card, .ob-w-arrow, .ob-w-tool-fill { opacity: 0; }
.ob-w-cursor { left: 8%; top: 30%; }
.ob-w-menu { transform: translateY(4px) scale(0.96); }
.ob-w-card { transform: translate(6px, 6px); }
.ob-w-arrow { transform: scale(0.94); transform-origin: 54% 51%; }
.ob-w-tool-icon { color: var(--primary); }
@keyframes ob-w-cursor {
  0% { opacity: 0; left: 8%; top: 30%; transform: scale(1); animation-timing-function: cubic-bezier(0.32, 0.16, 0.24, 1); }
  12.3% { opacity: 1; left: 3.8%; top: 56.8%; transform: scale(1); }
  15.4% { opacity: 1; left: 3.8%; top: 57.5%; transform: scale(0.86); }
  18.5% { opacity: 1; left: 4.6%; top: 56.8%; transform: scale(1); animation-timing-function: cubic-bezier(0.32, 0.16, 0.24, 1); }
  24.6% { opacity: 1; left: 18.5%; top: 58.5%; transform: scale(1); }
  27.7% { opacity: 1; left: 18.5%; top: 59.2%; transform: scale(0.86); animation-timing-function: cubic-bezier(0.32, 0.16, 0.24, 1); }
  33.8% { opacity: 1; left: 17.1%; top: 53.2%; transform: scale(1); }
  36.9% { opacity: 1; left: 17.1%; top: 53.9%; transform: scale(0.86); }
  40% { opacity: 1; left: 18%; top: 53.2%; transform: scale(1); animation-timing-function: cubic-bezier(0.32, 0.16, 0.24, 1); }
  46.9% { opacity: 0; left: 22%; top: 48%; }
  100% { opacity: 0; left: 8%; top: 30%; transform: scale(1); }
}
@keyframes ob-w-tool {
  0%, 12.3% { transform: scale(1); }
  15.4% { transform: scale(0.86); }
  18.5%, 100% { transform: scale(1); }
}
@keyframes ob-w-tool-fill {
  0%, 13.4% { opacity: 0; }
  18.4%, 96% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes ob-w-tool-icon {
  0%, 13.4% { color: var(--primary); }
  18.4%, 96% { color: white; }
  100% { color: var(--primary); }
}
@keyframes ob-w-formula {
  0%, 21.7% { background-color: transparent; color: var(--foreground); }
  27.7%, 96% { background-color: #f8d7e8; color: #3f1d36; }
  100% { background-color: transparent; color: var(--foreground); }
}
@keyframes ob-w-menu {
  0%, 27.7% { opacity: 0; transform: translateY(4px) scale(0.96); }
  31.7%, 39.9% { opacity: 1; transform: none; }
  43.9%, 100% { opacity: 0; transform: translateY(3px) scale(0.98); }
}
@keyframes ob-w-mitem {
  0%, 33.9% { background-color: transparent; }
  35.9%, 39.9% { background-color: var(--accent); }
  100% { background-color: transparent; }
}
@keyframes ob-w-card {
  0%, 40.9% { opacity: 0; transform: translate(6px, 6px); }
  52.9%, 96% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translate(4px, 4px); }
}
@keyframes ob-w-arrow {
  0%, 46.9% { opacity: 0; transform: scale(0.94); }
  50.9%, 96% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0.94); }
}
@keyframes ob-m-cursor {
  0% { opacity: 0; left: 62%; top: 66%; transform: scale(1); }
  3% { opacity: 1; left: 62%; top: 66%; animation-timing-function: cubic-bezier(0.32, 0.16, 0.24, 1); }
  20.4% { opacity: 1; left: 94.2%; top: 17%; transform: scale(1); }
  23% { opacity: 1; left: 94.2%; top: 16.9%; transform: scale(0.86); }
  25.7% { opacity: 1; left: 94.6%; top: 17%; transform: scale(1); }
  51.7% { opacity: 1; left: 94.6%; top: 17%; transform: scale(1); animation-timing-function: cubic-bezier(0.32, 0.16, 0.24, 1); }
  71.2% { opacity: 1; left: 43.2%; top: 58%; transform: scale(1); }
  73.9% { opacity: 1; left: 43.2%; top: 58.7%; transform: scale(0.86); }
  76.5% { opacity: 1; left: 44%; top: 58%; transform: scale(1); animation-timing-function: cubic-bezier(0.32, 0.16, 0.24, 1); }
  81.9% { opacity: 1; left: 51.5%; top: 52.6%; transform: scale(1); }
  84.5% { opacity: 1; left: 51.5%; top: 52.5%; transform: scale(0.86); }
  87.2% { opacity: 1; left: 52.2%; top: 52.6%; transform: scale(1); animation-timing-function: cubic-bezier(0.32, 0.16, 0.24, 1); }
  93.2% { opacity: 0; left: 52%; top: 56%; }
  100% { opacity: 0; left: 62%; top: 66%; transform: scale(1); }
}
@keyframes ob-m-mark {
  0%, 21% { transform: scale(1); }
  23% { transform: scale(0.82); }
  29% { transform: scale(1.14); }
  35%, 100% { transform: scale(1); }
}
@keyframes ob-m-fill {
  0%, 23% { opacity: 0; }
  27%, 96% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes ob-m-outline {
  0%, 23% { opacity: 1; }
  27%, 96% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes ob-m-ring {
  0%, 23% { opacity: 0; box-shadow: 0 0 0 0 transparent; }
  31% {
    opacity: 1;
    box-shadow:
      0 0 0 2px color-mix(in oklab, var(--brand) 50%, transparent),
      0 0 18px color-mix(in oklab, var(--brand) 26%, transparent);
  }
  45%, 96% { opacity: 1; box-shadow: 0 0 0 1.5px color-mix(in oklab, var(--brand) 32%, transparent); }
  100% { opacity: 0; box-shadow: 0 0 0 0 transparent; }
}
@keyframes ob-m-sol {
  0%, 25% { box-shadow: 0 1px 1px rgb(0 0 0 / 0.04), 0 12px 28px -16px rgb(0 0 0 / 0.28); }
  33% {
    box-shadow:
      0 0 0 2px color-mix(in oklab, var(--brand) 45%, transparent),
      0 10px 22px -12px color-mix(in oklab, var(--brand) 70%, transparent);
  }
  45%, 100% { box-shadow: 0 1px 1px rgb(0 0 0 / 0.04), 0 12px 28px -16px rgb(0 0 0 / 0.28); }
}
@keyframes ob-m-form {
  0%, 82.5% { box-shadow: 0 1px 1px rgb(0 0 0 / 0.04), 0 12px 28px -16px rgb(0 0 0 / 0.28); }
  90.5% {
    box-shadow:
      0 0 0 2px color-mix(in oklab, var(--brand) 45%, transparent),
      0 10px 22px -12px color-mix(in oklab, var(--brand) 70%, transparent);
  }
  96%, 100% { box-shadow: 0 1px 1px rgb(0 0 0 / 0.04), 0 12px 28px -16px rgb(0 0 0 / 0.28); }
}
@keyframes ob-m-plus-s {
  0%, 25% { opacity: 0; transform: scale(0.6); }
  31% { opacity: 1; transform: scale(1.14); }
  37%, 96% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0.6); }
}
@keyframes ob-m-plus-f {
  0%, 82.5% { opacity: 0; transform: scale(0.6); }
  88.5% { opacity: 1; transform: scale(1.14); }
  94.5%, 96% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0.6); }
}
@keyframes ob-m-formula {
  0%, 71.9% { background-color: transparent; color: var(--foreground); }
  77.9%, 96% { background-color: #f8d7e8; color: #3f1d36; }
  100% { background-color: transparent; color: var(--foreground); }
}
@keyframes ob-m-menu {
  0%, 73.9% { opacity: 0; transform: translateY(4px) scale(0.96); }
  77.9%, 84.5% { opacity: 1; transform: none; }
  88.5%, 100% { opacity: 0; transform: translateY(3px) scale(0.98); }
}
@keyframes ob-m-save {
  0%, 78.5% { background-color: transparent; }
  81.5%, 85.5% { background-color: #f4e8ee; }
  100% { background-color: transparent; }
}
@keyframes ob-t-blink {
  0%, 45% { opacity: 1; }
  46%, 100% { opacity: 0; }
}
@keyframes ob-t-pdf {
  0% { opacity: 0; left: 34%; top: 32%; transform: scale(0.9); }
  3% { opacity: 1; left: 36%; top: 36%; transform: scale(1); }
  14% { opacity: 1; left: 50%; top: 82%; transform: scale(1); }
  18% { opacity: 0; left: 52%; top: 86%; transform: scale(0.86); }
  100% { opacity: 0; left: 34%; top: 32%; transform: scale(0.9); }
}
@keyframes ob-t-chip {
  0%, 14% { opacity: 0; transform: translateY(4px) scale(0.92); }
  18%, 74% { opacity: 1; transform: none; }
  78%, 100% { opacity: 0; transform: translateY(2px) scale(0.96); }
}
@keyframes ob-t-cursor {
  0% { opacity: 0; left: 38%; top: 40%; transform: scale(1); }
  3% { opacity: 1; left: 38%; top: 40%; }
  14% { opacity: 1; left: 54%; top: 86%; transform: scale(1); }
  24% { opacity: 1; left: 48.1%; top: 94.6%; transform: scale(1); }
  27% { opacity: 1; left: 48.1%; top: 95.5%; transform: scale(0.86); }
  29% { opacity: 1; left: 48.6%; top: 94.6%; transform: scale(1); }
  34% { opacity: 1; left: 53.9%; top: 87.2%; transform: scale(1); }
  36% { opacity: 1; left: 53.9%; top: 87.2%; transform: scale(0.86); }
  38% { opacity: 1; left: 54.5%; top: 87.2%; transform: scale(1); }
  42% { opacity: 1; left: 72%; top: 94%; transform: scale(1); }
  70% { opacity: 1; left: 72%; top: 94%; transform: scale(1); }
  74% { opacity: 1; left: 95.9%; top: 94.6%; transform: scale(1); }
  76% { opacity: 1; left: 95.9%; top: 95.5%; transform: scale(0.86); }
  78% { opacity: 1; left: 93%; top: 94.6%; transform: scale(1); }
  86% { opacity: 0; left: 86%; top: 80%; }
  100% { opacity: 0; left: 38%; top: 40%; transform: scale(1); }
}
@keyframes ob-t-menu {
  0%, 28% { opacity: 0; transform: translateY(4px) scale(0.96); }
  30%, 37% { opacity: 1; transform: none; }
  40%, 100% { opacity: 0; transform: translateY(3px) scale(0.98); }
}
@keyframes ob-t-item {
  0%, 32% { background-color: transparent; }
  34%, 37% { background-color: var(--accent); }
  100% { background-color: transparent; }
}
@keyframes ob-t-plus {
  0%, 25% { transform: scale(1); }
  27% { transform: scale(0.84); }
  29%, 100% { transform: scale(1); }
}
@keyframes ob-t-ph {
  0%, 36% { opacity: 1; }
  38%, 100% { opacity: 0; }
}
@keyframes ob-t-k0 { 0%, 36.5% { opacity: 0; } 37.5%, 41.5% { opacity: 1; } 42.2%, 100% { opacity: 0; } }
@keyframes ob-t-k1 { 0%, 41.8% { opacity: 0; } 42.4%, 45.2% { opacity: 1; } 45.8%, 100% { opacity: 0; } }
@keyframes ob-t-k2 { 0%, 45.4% { opacity: 0; } 46%, 47.4% { opacity: 1; } 48%, 100% { opacity: 0; } }
@keyframes ob-t-k3 { 0%, 47.6% { opacity: 0; } 48.2%, 50.2% { opacity: 1; } 50.8%, 100% { opacity: 0; } }
@keyframes ob-t-k4 { 0%, 50.4% { opacity: 0; } 51%, 53% { opacity: 1; } 53.6%, 100% { opacity: 0; } }
@keyframes ob-t-k5 { 0%, 53.2% { opacity: 0; } 53.8%, 56.2% { opacity: 1; } 56.8%, 100% { opacity: 0; } }
@keyframes ob-t-k6 { 0%, 56.4% { opacity: 0; } 57%, 58.2% { opacity: 1; } 58.8%, 100% { opacity: 0; } }
@keyframes ob-t-k7 { 0%, 58.4% { opacity: 0; } 59%, 60.8% { opacity: 1; } 61.4%, 100% { opacity: 0; } }
@keyframes ob-t-k8 { 0%, 61% { opacity: 0; } 61.6%, 63.4% { opacity: 1; } 64%, 100% { opacity: 0; } }
@keyframes ob-t-k9 { 0%, 63.6% { opacity: 0; } 64.2%, 66% { opacity: 1; } 66.6%, 100% { opacity: 0; } }
@keyframes ob-t-k10 { 0%, 66.2% { opacity: 0; } 66.8%, 68.6% { opacity: 1; } 69.2%, 100% { opacity: 0; } }
@keyframes ob-t-k11 { 0%, 68.8% { opacity: 0; } 69.4%, 75% { opacity: 1; } 77%, 100% { opacity: 0; } }
@keyframes ob-t-send {
  0%, 74% { transform: scale(1); }
  76% { transform: scale(0.84); }
  78%, 100% { transform: scale(1); }
}
@keyframes ob-t-user {
  0%, 76% { opacity: 0; transform: translateY(6px); }
  78%, 98% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translateY(4px); }
}
@keyframes ob-t-reply {
  0%, 76% { opacity: 0; transform: translateY(6px); }
  78%, 98% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translateY(4px); }
}
@keyframes ob-t-empty {
  0%, 76% { opacity: 1; }
  78%, 98% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes ob-t-card {
  0%, 76% { opacity: 0; transform: translateY(6px); }
  78%, 98% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translateY(4px); }
}
@keyframes ob-f-float {
  0%, 100% { transform: translateY(-4px); }
  50% { transform: translateY(4px); }
}

.ob-g-pdf { animation: ob-g-pdf 6.5s linear infinite both; }
.ob-g-cursor { animation: ob-g-cursor 6.5s linear infinite both; }
.ob-g-chip { animation: ob-g-chip 6.5s linear infinite both; }
.ob-g-menu { animation: ob-g-menu 6.5s linear infinite both; }
.ob-g-item { animation: ob-g-item 6.5s linear infinite both; }
.ob-g-plus { animation: ob-g-plus 6.5s linear infinite both; }
.ob-g-plus-fill { animation: ob-g-plus-fill 6.5s linear infinite both; }
.ob-g-plus-icon { animation: ob-g-plus-icon 6.5s linear infinite both; }
.ob-g-typed { animation: ob-g-typed 6.5s linear infinite both; }
.ob-g-ph { animation: ob-g-ph 6.5s linear infinite both; }
.ob-g-send { animation: ob-g-send 6.5s linear infinite both; }
.ob-g-bubble { animation: ob-g-bubble 6.5s linear infinite both; }
.ob-g-think { animation: ob-g-think 6.5s linear infinite both; }
.ob-g-dot { animation: ob-g-blink 1s ease-in-out infinite; }
.ob-g-dot-2 { animation-delay: 0.15s; }
.ob-g-dot-3 { animation-delay: 0.3s; }
.ob-g-q { animation: ob-g-q 6.5s linear infinite both; }
.ob-g-s1 { animation: ob-g-s1 6.5s linear infinite both; }
.ob-g-s2 { animation: ob-g-s2 6.5s linear infinite both; }
.ob-g-s3 { animation: ob-g-s3 6.5s linear infinite both; }
.ob-w-cursor { animation: ob-w-cursor 7.2s linear infinite both; }
.ob-w-tool { animation: ob-w-tool 7.2s linear infinite both; }
.ob-w-tool-fill { animation: ob-w-tool-fill 7.2s linear infinite both; }
.ob-w-tool-icon { animation: ob-w-tool-icon 7.2s linear infinite both; }
.ob-w-formula { animation: ob-w-formula 7.2s linear infinite both; }
.ob-w-menu { animation: ob-w-menu 7.2s linear infinite both; }
.ob-w-mitem { animation: ob-w-mitem 7.2s linear infinite both; }
.ob-w-card { animation: ob-w-card 7.2s linear infinite both; }
.ob-w-arrow { animation: ob-w-arrow 7.2s linear infinite both; }
.ob-m-cursor { animation: ob-m-cursor 7.5s linear infinite both; }
.ob-m-mark { animation: ob-m-mark 7.5s linear infinite both; }
.ob-m-fill, .ob-m-solid { animation: ob-m-fill 7.5s linear infinite both; }
.ob-m-outline { animation: ob-m-outline 7.5s linear infinite both; }
.ob-m-ring { animation: ob-m-ring 7.5s linear infinite both; }
.ob-m-sol { animation: ob-m-sol 7.5s linear infinite both; }
.ob-m-form { animation: ob-m-form 7.5s linear infinite both; }
.ob-m-plus-s { animation: ob-m-plus-s 7.5s linear infinite both; }
.ob-m-plus-f { animation: ob-m-plus-f 7.5s linear infinite both; }
.ob-m-formula { animation: ob-m-formula 7.5s linear infinite both; }
.ob-m-menu { animation: ob-m-menu 7.5s linear infinite both; }
.ob-m-save { animation: ob-m-save 7.5s linear infinite both; }
.ob-t-pdf { animation: ob-t-pdf 10s linear infinite both; }
.ob-t-chip { animation: ob-t-chip 10s linear infinite both; }
.ob-t-cursor { animation: ob-t-cursor 10s linear infinite both; }
.ob-t-menu { animation: ob-t-menu 10s linear infinite both; }
.ob-t-item { animation: ob-t-item 10s linear infinite both; }
.ob-t-plus { animation: ob-t-plus 10s linear infinite both; }
.ob-t-ph { animation: ob-t-ph 10s linear infinite both; }
.ob-t-k0 { animation: ob-t-k0 10s linear infinite both; }
.ob-t-k1 { animation: ob-t-k1 10s linear infinite both; }
.ob-t-k2 { animation: ob-t-k2 10s linear infinite both; }
.ob-t-k3 { animation: ob-t-k3 10s linear infinite both; }
.ob-t-k4 { animation: ob-t-k4 10s linear infinite both; }
.ob-t-k5 { animation: ob-t-k5 10s linear infinite both; }
.ob-t-k6 { animation: ob-t-k6 10s linear infinite both; }
.ob-t-k7 { animation: ob-t-k7 10s linear infinite both; }
.ob-t-k8 { animation: ob-t-k8 10s linear infinite both; }
.ob-t-k9 { animation: ob-t-k9 10s linear infinite both; }
.ob-t-k10 { animation: ob-t-k10 10s linear infinite both; }
.ob-t-k11 { animation: ob-t-k11 10s linear infinite both; }
.ob-t-send { animation: ob-t-send 10s linear infinite both; }
.ob-t-user { animation: ob-t-user 10s linear infinite both; }
.ob-t-reply { animation: ob-t-reply 10s linear infinite both; }
.ob-t-empty { animation: ob-t-empty 10s linear infinite both; }
.ob-t-card { animation: ob-t-card 10s linear infinite both; }

@media (prefers-reduced-motion: reduce) {
  .ob-stage, .ob-stage * { animation: none !important; }
  .ob-g-bubble, .ob-g-q, .ob-g-s1, .ob-g-s2, .ob-g-s3, .ob-w-card, .ob-w-arrow, .ob-w-tool-fill,
  .ob-m-fill, .ob-m-solid, .ob-m-plus-s, .ob-m-plus-f, .ob-m-ring,
  .ob-t-card, .ob-t-user, .ob-t-reply {
    opacity: 1 !important;
    transform: none !important;
  }
  .ob-g-pdf, .ob-g-cursor, .ob-g-chip, .ob-g-menu, .ob-g-think, .ob-g-typed, .ob-g-plus-fill,
  .ob-w-cursor, .ob-w-menu, .ob-m-cursor, .ob-m-menu, .ob-m-outline,
  .ob-t-pdf, .ob-t-cursor, .ob-t-chip, .ob-t-menu, .ob-t-ph, .ob-t-empty, .ob-t-k { opacity: 0 !important; }
  .ob-w-tool-icon { color: white !important; }
  .ob-w-formula { background-color: #f8d7e8 !important; color: #3f1d36 !important; }
  .ob-m-ring { box-shadow: 0 0 0 1.5px color-mix(in oklab, var(--brand) 32%, transparent) !important; }
  .ob-m-formula { background-color: #f8d7e8 !important; color: #3f1d36 !important; }
}
`

function Pointer({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path
        fill="var(--foreground)"
        stroke="var(--background)"
        strokeWidth="1.25"
        strokeLinejoin="round"
        d="M4.1 2.1 16.4 11.2 10.1 12.1 13.6 18.3 11.1 19.5 7.6 13.3 4.1 16.2Z"
      />
    </svg>
  )
}

function CanvasStep({
  n,
  copy,
  className,
}: {
  n: number
  copy: string
  className: string
}) {
  return (
    <article
      className={`${className} ob-lift flex min-h-0 flex-1 flex-col justify-center overflow-hidden rounded-[12px] border border-border bg-card px-[1.4cqw] py-[0.9cqw]`}
    >
      <div className="flex items-center gap-[0.7cqw]">
        <span className="grid size-[clamp(14px,2.6cqw,20px)] shrink-0 place-items-center rounded-full border border-border text-[clamp(8px,1.3cqw,11px)] font-semibold">
          {n}
        </span>
        <span className="truncate text-[clamp(8px,1.45cqw,12px)] font-semibold text-muted-foreground">Step {n}</span>
      </div>
      <p className="mt-[0.45cqw] line-clamp-2 text-[clamp(8px,1.4cqw,12px)] leading-snug text-foreground">{copy}</p>
      <KinematicFormula className="mt-[0.5cqw] inline-block w-fit max-w-full rounded-[8px] bg-secondary px-[0.8cqw] py-[0.32cqw] font-display text-[clamp(8px,1.55cqw,13px)] leading-none font-semibold whitespace-nowrap" />
    </article>
  )
}

function SceneCanvas() {
  return (
    <div className="absolute inset-0 grid grid-cols-[1.08fr_0.92fr]">
      <div className="ob-dots relative min-w-0">
        <div className="absolute inset-[4%_3.5%] flex flex-col gap-[1.1cqw]">
          <div className="flex items-center gap-[0.7cqw] text-[clamp(8px,1.35cqw,11px)] text-muted-foreground">
            <span className="size-[clamp(6px,1.1cqw,8px)] rounded-full bg-primary" />
            Desk
            <span className="ml-auto rounded-[8px] border border-border bg-card px-[0.8cqw] py-[0.28cqw] text-[clamp(7px,1.2cqw,10px)]">
              Board 1
            </span>
          </div>
          <article className="ob-g-q ob-lift flex min-h-0 flex-[1.15] flex-col justify-center overflow-hidden rounded-[12px] border border-border bg-card px-[1.4cqw] py-[1cqw]">
            <span className="text-[clamp(8px,1.4cqw,12px)] font-medium text-muted-foreground">Question</span>
            <p className="mt-[0.55cqw] line-clamp-3 text-[clamp(9px,1.6cqw,13px)] leading-snug text-foreground">
              Find the acceleration of a cart moving from rest under a constant force.
            </p>
          </article>
          <CanvasStep n={1} copy="Use the kinematic relation for constant acceleration." className="ob-g-s1" />
          <CanvasStep n={2} copy="Substitute the known values and solve." className="ob-g-s2" />
          <CanvasStep n={3} copy="The cart starts from rest, so the initial velocity is zero." className="ob-g-s3" />
        </div>
      </div>

      <aside className="relative flex min-w-0 flex-col border-l border-border bg-card">
        <div className="flex items-center gap-[1cqw] border-b border-border px-[1.5cqw] py-[1.15cqw]">
          <TutorAvatar className="size-[clamp(18px,4cqw,28px)] rounded-[8px]" />
          <div className="min-w-0">
            <p className="truncate text-[clamp(9px,1.7cqw,13px)] leading-none font-semibold">Delvin</p>
            <p className="mt-[0.3cqw] truncate text-[clamp(7px,1.15cqw,10px)] text-muted-foreground">Your physics study partner</p>
          </div>
          <span className="ml-auto size-[clamp(6px,1.1cqw,8px)] shrink-0 rounded-full bg-emerald-500" />
        </div>

        <div className="flex min-h-0 flex-1 flex-col justify-end gap-2.5 px-[1.3cqw] pb-[0.6cqw]">
          <div className="ob-g-bubble flex flex-col items-end gap-1.5">
            <div className="bg-brand-gradient w-fit max-w-full rounded-[12px] px-[1.3cqw] py-[0.75cqw] text-[clamp(8px,1.45cqw,12px)] leading-none font-medium whitespace-nowrap text-white shadow-sm">
              Solve the problem
            </div>
            <span className="inline-flex max-w-full items-center gap-[0.55cqw] rounded-[8px] bg-secondary px-[0.9cqw] py-[0.35cqw] text-[clamp(7px,1.25cqw,11px)] font-medium text-secondary-foreground">
              <FileText className="size-[clamp(9px,1.6cqw,12px)] shrink-0" />
              <span className="truncate">Serway BOOK.pdf</span>
            </span>
          </div>
          <div className="ob-g-think flex items-center gap-2 self-start">
            <TutorAvatar className="size-[clamp(14px,2.6cqw,18px)] shrink-0 rounded-[8px]" />
            <span className="flex items-center gap-[0.45cqw] rounded-[12px] border border-border bg-background px-[1.1cqw] py-[0.65cqw]">
              <i className="ob-g-dot block size-[clamp(3px,0.55cqw,4px)] rounded-full bg-foreground/70" />
              <i className="ob-g-dot ob-g-dot-2 block size-[clamp(3px,0.55cqw,4px)] rounded-full bg-foreground/70" />
              <i className="ob-g-dot ob-g-dot-3 block size-[clamp(3px,0.55cqw,4px)] rounded-full bg-foreground/70" />
            </span>
          </div>
        </div>

        <div className="relative px-[1.2cqw] pb-[1.15cqw]">
          <div className="ob-g-chip absolute bottom-full left-[1.2cqw] mb-[0.45cqw] inline-flex max-w-[calc(100%-2.4cqw)] items-center gap-[0.7cqw] rounded-[8px] border border-border bg-secondary px-[1cqw] py-[0.45cqw] text-[clamp(7px,1.25cqw,11px)] font-medium">
            <FileText className="size-[clamp(9px,1.6cqw,13px)] shrink-0" />
            <span className="truncate">Serway BOOK.pdf</span>
          </div>
          <div className="flex items-center gap-[0.65cqw] rounded-[12px] border border-border bg-background p-[0.65cqw]">
            <div className="relative shrink-0">
              <div className="ob-g-menu absolute bottom-full left-0 z-20 mb-[0.7cqw] w-max rounded-[12px] border border-border bg-popover p-[0.4cqw] shadow-xl">
                <div className="ob-g-item whitespace-nowrap rounded-[8px] px-[0.8cqw] py-[0.55cqw] text-[clamp(7px,1.35cqw,11px)] font-semibold">
                  Solve the problem
                </div>
              </div>
              <span className="ob-g-plus relative grid size-[clamp(18px,3.8cqw,28px)] place-items-center overflow-hidden rounded-[8px] bg-secondary text-muted-foreground">
                <span className="ob-g-plus-fill bg-brand-gradient absolute inset-0" />
                <Plus className="ob-g-plus-icon relative size-[52%]" />
              </span>
            </div>
            <div className="relative min-w-0 flex-1">
              <span className="ob-g-ph block truncate text-[clamp(8px,1.4cqw,12px)] text-muted-foreground">
                Ask about this problem...
              </span>
              <span className="ob-g-typed absolute inset-0 truncate text-[clamp(8px,1.4cqw,12px)] font-medium">
                Solve the problem
              </span>
            </div>
            <span className="ob-g-send bg-brand-gradient grid size-[clamp(18px,3.8cqw,28px)] shrink-0 place-items-center rounded-full text-white">
              <ArrowUp className="size-[52%]" />
            </span>
          </div>
        </div>
      </aside>

      <div className="ob-g-pdf pointer-events-none absolute z-20 w-[clamp(28px,7cqw,42px)]">
        <div className="ob-lift relative overflow-hidden rounded-[8px] border border-border bg-card px-[12%] py-[14%]">
          <span
            className="absolute top-0 right-0 aspect-square w-[42%] bg-foreground/10"
            style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
          />
          <span className="bg-brand-gradient relative block w-fit rounded px-[10%] py-[4%] text-[clamp(6px,1.2cqw,9px)] font-bold tracking-wide text-white">
            PDF
          </span>
          <span className="mt-[18%] block h-[2px] w-[80%] rounded-full bg-foreground/15" />
          <span className="mt-[12%] block h-[2px] w-[58%] rounded-full bg-foreground/15" />
        </div>
      </div>
      <div className="ob-g-cursor pointer-events-none absolute z-30">
        <Pointer className="h-[clamp(13px,2.8cqw,18px)] w-[clamp(13px,2.8cqw,18px)] drop-shadow-sm" />
      </div>
    </div>
  )
}

const TOOLBAR_ICONS = [MousePointer2, Hand, Pencil, Type, CircleHelp, Calculator]

function KinematicFormula({ className }: { className?: string }) {
  return (
    <span className={className}>
      v<span className="px-[0.28em] font-normal">=</span>v<sub className="text-[0.62em]">0</sub>
      <span className="px-[0.28em] font-normal">+</span>at
    </span>
  )
}

function WandStep({
  n,
  copy,
  formula,
}: {
  n: number
  copy: string
  formula?: boolean
}) {
  return (
    <article
      className={`${n === 1 ? "ob-w-step " : ""}ob-lift flex min-h-0 flex-1 flex-col justify-center overflow-visible rounded-[12px] border border-border bg-card px-[1.3cqw] py-[0.8cqw]`}
    >
      <div className="flex items-center gap-[0.65cqw]">
        <span className="grid size-[clamp(14px,2.5cqw,20px)] shrink-0 place-items-center rounded-full border border-border text-[clamp(8px,1.25cqw,11px)] font-semibold">
          {n}
        </span>
        <span className="truncate text-[clamp(8px,1.4cqw,12px)] font-semibold text-muted-foreground">Step {n}</span>
      </div>
      <p className="mt-[0.4cqw] line-clamp-2 text-[clamp(8px,1.35cqw,12px)] leading-snug">{copy}</p>
      {formula ? (
        <div className="relative mt-[clamp(26px,6.2cqw,36px)] w-fit">
          <div className="ob-w-menu absolute bottom-[calc(100%+0.45cqw)] left-0 z-20 flex items-center gap-[0.35cqw] rounded-[12px] border border-border bg-popover p-[0.35cqw] text-[clamp(7px,1.25cqw,11px)] leading-none font-semibold whitespace-nowrap shadow-xl">
            <span className="ob-w-mitem rounded-[8px] px-[0.7cqw] py-[0.35cqw]">Explain</span>
            <span className="rounded-[8px] px-[0.7cqw] py-[0.35cqw] text-muted-foreground">Save to Formulas</span>
          </div>
          <KinematicFormula className="ob-w-formula inline-block rounded-[8px] px-[0.75cqw] py-[0.35cqw] font-display text-[clamp(9px,1.7cqw,14px)] leading-none font-semibold whitespace-nowrap" />
        </div>
      ) : (
        <KinematicFormula className="mt-[0.55cqw] inline-block w-fit rounded-[8px] bg-secondary px-[0.75cqw] py-[0.32cqw] font-display text-[clamp(8px,1.5cqw,13px)] leading-none font-semibold whitespace-nowrap" />
      )}
    </article>
  )
}

function SceneWand() {
  return (
    <div className="ob-dots absolute inset-0">
      <div className="absolute top-1/2 left-2 z-20 -translate-y-1/2">
        <div className="ob-lift flex flex-col items-center gap-[0.45cqw] rounded-[12px] border border-border bg-card p-[0.5cqw] shadow-lg">
          {TOOLBAR_ICONS.map((Icon, index) =>
            index === 4 ? (
              <span
                key="explain"
                className="ob-w-tool relative grid size-[clamp(16px,3.2cqw,26px)] place-items-center overflow-hidden rounded-[8px]"
              >
                <span className="ob-w-tool-fill bg-brand-gradient absolute inset-0 rounded-[8px]" />
                <CircleHelp className="ob-w-tool-icon relative size-[58%]" />
              </span>
            ) : (
              <span
                key={index}
                className="grid size-[clamp(16px,3.2cqw,26px)] place-items-center rounded-[8px] text-muted-foreground"
              >
                <Icon className="size-[55%]" />
              </span>
            ),
          )}
        </div>
      </div>

      <div className="absolute inset-y-[3.5%] right-[2.5%] left-[12%] grid grid-cols-2 gap-[1.2cqw]">
        <div className="flex min-h-0 flex-col gap-[1cqw]">
          <article className="ob-lift flex min-h-0 flex-[1.05] flex-col justify-center overflow-hidden rounded-[12px] border border-border bg-card px-[1.3cqw] py-[0.85cqw]">
            <span className="text-[clamp(8px,1.4cqw,12px)] font-medium text-muted-foreground">Question</span>
            <p className="mt-[0.45cqw] line-clamp-3 text-[clamp(8px,1.5cqw,13px)] leading-snug">
              Find the acceleration of a cart moving from rest under a constant force.
            </p>
          </article>
          <WandStep n={1} copy="Use the kinematic relation for constant acceleration." formula />
          <WandStep n={2} copy="Substitute the known values and solve." />
        </div>
        <div className="relative min-h-0">
          <div className="absolute inset-x-0 top-[67.4%] flex -translate-y-1/2 justify-end">
            <article className="ob-w-card ob-lift flex w-[88%] min-w-0 flex-col justify-center overflow-hidden rounded-[12px] border border-border bg-card px-[1.3cqw] py-[1.1cqw]">
              <p className="text-[clamp(9px,1.6cqw,13px)] font-semibold">Explain</p>
              <p className="mt-[0.55cqw] text-[clamp(8px,1.35cqw,12px)] leading-snug text-muted-foreground">
                The equation connects velocity to acceleration over time. Starting from rest means the initial velocity is zero.
              </p>
              <div className="mt-[0.8cqw] flex justify-center">
                <KinematicFormula className="max-w-full rounded-[8px] bg-[#f8d7e8] px-[0.8cqw] py-[0.4cqw] font-display text-[clamp(8px,1.5cqw,13px)] leading-none font-semibold whitespace-nowrap text-[#3f1d36]" />
              </div>
            </article>
          </div>
        </div>
      </div>

      <svg className="ob-w-arrow pointer-events-none absolute inset-0 z-10 h-full w-full text-foreground" viewBox="0 0 125 100" aria-hidden="true">
        <line x1="67.69" y1="50.75" x2="74.29" y2="63.79" stroke="currentColor" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <polygon points="75.51,66.20 73.09,64.40 75.49,63.18" fill="currentColor" />
      </svg>

      <div className="ob-w-cursor pointer-events-none absolute z-30">
        <Pointer className="h-[clamp(13px,2.6cqw,18px)] w-[clamp(13px,2.6cqw,18px)] drop-shadow-sm" />
      </div>
    </div>
  )
}

function DatabaseCard({
  label,
  count,
  icon: Icon,
  className = "",
  badgeClass = "",
}: {
  label: string
  count: string
  icon: typeof FunctionSquare
  className?: string
  badgeClass?: string
}) {
  return (
    <article className={`ob-lift relative flex aspect-square min-w-0 flex-col justify-center rounded-[12px] border border-border bg-card px-[1cqw] ${className}`}>
      <span
        className="grid size-[clamp(22px,5.2cqw,32px)] place-items-center rounded-[8px] text-white"
        style={{ backgroundColor: "var(--brand-red)" }}
      >
        <Icon className="size-[55%]" />
      </span>
      <span className="mt-[0.7cqw] block truncate text-[clamp(7px,1.25cqw,11px)] leading-none font-semibold">{label}</span>
      <span className="mt-[0.35cqw] block truncate text-[clamp(6px,1cqw,9px)] leading-none text-muted-foreground">{count}</span>
      {badgeClass ? (
        <span className={`${badgeClass} bg-brand-gradient absolute -top-[0.55cqw] -right-[0.55cqw] grid size-[clamp(14px,2.4cqw,18px)] place-items-center rounded-[8px] text-[clamp(7px,1.1cqw,9px)] leading-none font-bold text-white shadow-sm`}>
          +1
        </span>
      ) : null}
    </article>
  )
}

function SceneMemory() {
  return (
    <div className="absolute inset-0 flex">
      <aside className="flex w-[35%] shrink-0 flex-col justify-end border-r border-border bg-sidebar px-[1.4cqw] py-[1.4cqw]">
        <p className="mb-[1cqw] truncate text-[clamp(7px,1.15cqw,11px)] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
          Personal Database · Memory Box
        </p>
        <div className="grid shrink-0 grid-cols-2 gap-[1cqw]">
          <DatabaseCard label="Formulas" count="6 saved" icon={FunctionSquare} className="ob-m-form" badgeClass="ob-m-plus-f" />
          <DatabaseCard label="Questions" count="3 saved" icon={BookMarked} className="ob-m-sol" badgeClass="ob-m-plus-s" />
        </div>
      </aside>

      <div className="ob-dots relative min-w-0 flex-1">
        <div className="absolute inset-[5%_3.5%] flex flex-col gap-[1cqw]">
          <span className="ob-m-ring pointer-events-none absolute inset-0 rounded-[14px]" />
          <article className="ob-lift relative z-[1] flex min-h-0 flex-[1.05] flex-col justify-center overflow-hidden rounded-[12px] border border-border bg-card px-[1.3cqw] py-[0.9cqw]">
            <div className="flex items-start justify-between gap-[1cqw]">
              <span className="text-[clamp(8px,1.35cqw,12px)] font-medium text-muted-foreground">Question</span>
              <span className="ob-m-mark relative grid size-[clamp(16px,3cqw,22px)] shrink-0 place-items-center overflow-hidden rounded-[8px] border border-border bg-card shadow-sm">
                <span className="ob-m-fill bg-brand-gradient absolute inset-0" />
                <Bookmark className="ob-m-outline relative size-[58%]" />
                <Bookmark className="ob-m-solid absolute size-[58%] fill-white text-white" />
              </span>
            </div>
            <p className="mt-[0.5cqw] line-clamp-3 text-[clamp(8px,1.5cqw,13px)] leading-snug">
              Find the acceleration of a cart moving from rest under a constant force.
            </p>
          </article>
          <article className="ob-lift relative z-[1] flex min-h-0 flex-1 flex-col justify-center overflow-visible rounded-[12px] border border-border bg-card px-[1.3cqw] py-[0.8cqw]">
            <div className="flex items-center gap-[0.65cqw]">
              <span className="grid size-[clamp(14px,2.5cqw,20px)] shrink-0 place-items-center rounded-full border border-border text-[clamp(8px,1.25cqw,11px)] font-semibold">
                1
              </span>
              <span className="truncate text-[clamp(8px,1.4cqw,12px)] font-semibold text-muted-foreground">Step 1</span>
            </div>
            <p className="mt-[0.4cqw] line-clamp-2 text-[clamp(8px,1.35cqw,12px)] leading-snug">
              Use the kinematic relation for constant acceleration.
            </p>
            <div className="relative mt-[clamp(26px,6.2cqw,36px)] w-fit">
              <div className="ob-m-menu absolute bottom-[calc(100%+0.45cqw)] left-0 z-20 inline-flex items-center gap-[0.35cqw] rounded-[12px] border border-border bg-popover p-[0.35cqw] text-[clamp(7px,1.2cqw,11px)] leading-none font-semibold whitespace-nowrap shadow-xl">
                <span className="rounded-[8px] px-[0.65cqw] py-[0.32cqw]">Explain</span>
                <span className="ob-m-save rounded-[8px] px-[0.65cqw] py-[0.32cqw] text-muted-foreground">Save to Formulas</span>
              </div>
              <KinematicFormula className="ob-m-formula inline-block rounded-[8px] px-[0.7cqw] py-[0.32cqw] font-display text-[clamp(8px,1.55cqw,13px)] leading-none font-semibold whitespace-nowrap" />
            </div>
          </article>
          <article className="ob-lift relative z-[1] flex min-h-0 flex-1 flex-col justify-center overflow-hidden rounded-[12px] border border-border bg-card px-[1.3cqw] py-[0.8cqw]">
            <div className="flex items-center gap-[0.65cqw]">
              <span className="grid size-[clamp(14px,2.5cqw,20px)] shrink-0 place-items-center rounded-full border border-border text-[clamp(8px,1.25cqw,11px)] font-semibold">
                2
              </span>
              <span className="truncate text-[clamp(8px,1.4cqw,12px)] font-semibold text-muted-foreground">Step 2</span>
            </div>
            <p className="mt-[0.4cqw] line-clamp-2 text-[clamp(8px,1.35cqw,12px)] leading-snug">
              Substitute the known values and solve.
            </p>
            <KinematicFormula className="mt-[0.55cqw] inline-block w-fit rounded-[8px] bg-secondary px-[0.7cqw] py-[0.3cqw] font-display text-[clamp(8px,1.45cqw,12px)] leading-none font-semibold whitespace-nowrap" />
          </article>
        </div>
      </div>

      <div className="ob-m-cursor pointer-events-none absolute z-40">
        <Pointer className="h-[clamp(13px,2.6cqw,18px)] w-[clamp(13px,2.6cqw,18px)] drop-shadow-sm" />
      </div>
    </div>
  )
}

function TypeStep({
  step,
  before,
  token,
  after = "",
}: {
  step: number
  before: string
  token?: string
  after?: string
}) {
  return (
    <span className={`ob-t-k ob-t-k${step} absolute inset-0 overflow-hidden`}>
      <span className="ml-auto flex h-full w-max min-w-full items-center text-[clamp(8px,1.55cqw,13px)] leading-none font-medium whitespace-nowrap">
        {before}
        {token ? <span className="ob-t-hl">{token}</span> : null}
        <i className="ob-t-caret" />
        {after}
      </span>
    </span>
  )
}

function SceneTasks() {
  return (
    <div className="absolute inset-0 grid grid-cols-[0.88fr_1.12fr]">
      <aside className="flex min-w-0 flex-col border-r border-border bg-secondary/25 px-[1.6cqw] py-[1.5cqw]">
        <p className="mb-[1.1cqw] text-[clamp(8px,1.45cqw,12px)] font-bold tracking-wide text-muted-foreground uppercase">
          Task Tracker
        </p>
        <div className="relative">
          <div className="ob-t-empty absolute inset-0 flex flex-col items-center justify-center rounded-[12px] border border-dashed border-border/80 bg-card/60 px-[1cqw] text-center">
            <p className="text-[clamp(8px,1.4cqw,12px)] font-semibold text-foreground/80">No problem set yet</p>
          </div>
          <div className="ob-t-card">
            <article className="rounded-[12px] border border-border/80 bg-card p-[1.2cqw] shadow-[0_8px_24px_-18px_rgba(38,18,39,0.32)]">
              <p className="text-[clamp(8px,1.35cqw,11px)] text-muted-foreground">Serway BOOK.pdf</p>
              <h3 className="mt-[0.35cqw] text-[clamp(11px,2cqw,14px)] font-semibold">Chapter 24</h3>
              <p className="mt-[0.3cqw] text-[clamp(8px,1.4cqw,12px)] text-muted-foreground">0/5 completed</p>
              <div className="mt-[0.9cqw] flex flex-wrap gap-[0.55cqw]">
                {["Q1", "Q2", "Q3", "Q4", "Q5"].map((label) => (
                  <span
                    key={label}
                    className="grid size-[clamp(22px,4.6cqw,32px)] place-items-center rounded-[8px] border border-border bg-background text-[clamp(8px,1.35cqw,11px)] font-semibold text-foreground"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </article>
            <div className="mt-[1.1cqw] flex items-center gap-[0.6cqw] text-[clamp(8px,1.35cqw,11px)] text-muted-foreground">
              <span className="size-[clamp(6px,1.1cqw,8px)] shrink-0 rounded-full bg-emerald-500" />
              5 questions ready
            </div>
          </div>
        </div>
      </aside>

      <aside className="relative flex min-w-0 flex-col bg-card">
        <div className="flex items-center gap-[0.9cqw] border-b border-border px-[1.4cqw] py-[1.1cqw]">
          <TutorAvatar className="size-[clamp(22px,4.4cqw,28px)] shrink-0 rounded-[8px]" />
          <div className="min-w-0">
            <p className="truncate text-[clamp(10px,1.8cqw,13px)] leading-none font-semibold">Delvin</p>
            <p className="mt-[0.3cqw] truncate text-[clamp(8px,1.3cqw,10px)] text-muted-foreground">Your physics study partner</p>
          </div>
          <span className="ml-auto size-[clamp(6px,1.1cqw,8px)] shrink-0 rounded-full bg-emerald-500" />
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <div className="absolute inset-x-[1.3cqw] bottom-[0.6cqw] flex flex-col gap-[0.7cqw]">
            <div className="ob-t-user ml-auto flex w-full max-w-[92%] flex-col items-end">
              <div className="bg-brand-gradient max-w-full rounded-[12px] px-[1.1cqw] py-[0.7cqw] text-[clamp(9px,1.65cqw,13px)] leading-snug font-medium text-white shadow-sm">
                Add these questions from Section 24: 1 2 3 4 5
              </div>
              <span className="mt-[0.4cqw] inline-flex max-w-full items-center gap-[0.45cqw] rounded-[8px] border border-border bg-secondary px-[0.8cqw] py-[0.35cqw] text-[clamp(8px,1.3cqw,11px)] font-medium text-secondary-foreground">
                <FileText className="size-[clamp(10px,1.7cqw,14px)] shrink-0" />
                <span className="truncate">Serway BOOK.pdf</span>
              </span>
            </div>
            <div className="ob-t-reply max-w-[92%] rounded-[12px] border border-border bg-background px-[1.1cqw] py-[0.75cqw] text-[clamp(9px,1.6cqw,13px)] leading-snug shadow-sm">
              5 questions added to Chapter 24. Start question 1?
            </div>
          </div>
        </div>
        <div className="relative px-[1.2cqw] pb-[1.1cqw]">
          <div className="ob-t-chip absolute bottom-full left-[1.2cqw] mb-[0.5cqw] inline-flex max-w-[calc(100%-2.4cqw)] items-center gap-[0.5cqw] rounded-[8px] border border-border bg-secondary px-[0.85cqw] py-[0.4cqw] text-[clamp(8px,1.35cqw,11px)] font-medium">
            <FileText className="size-[clamp(11px,1.8cqw,14px)] shrink-0" />
            <span className="truncate">Serway BOOK.pdf</span>
          </div>
          <div className="flex items-center gap-[0.6cqw] rounded-[12px] border border-border bg-background p-[0.55cqw]">
            <div className="relative shrink-0">
              <div className="ob-t-menu absolute bottom-[calc(100%+0.7cqw)] left-0 z-20 w-max rounded-[12px] border border-border bg-popover p-[0.4cqw] shadow-xl">
                <div className="ob-t-item rounded-[8px] px-[0.8cqw] py-[0.5cqw] text-[clamp(8px,1.45cqw,12px)] font-semibold whitespace-nowrap">
                  Section questions
                </div>
              </div>
              <span className="ob-t-plus grid size-[clamp(22px,4.2cqw,32px)] place-items-center rounded-[8px] bg-secondary text-muted-foreground">
                <Plus className="size-[52%]" />
              </span>
            </div>
            <div className="relative min-w-0 flex-1 overflow-hidden">
              <span className="ob-t-ph block truncate text-[clamp(8px,1.5cqw,12px)] leading-none text-muted-foreground">Section questions</span>
              <TypeStep step={0} before="Add these questions from Section [X]: [Y, Z]" />
              <TypeStep step={1} before="Add these questions from Section " token="[X]" after=": [Y, Z]" />
              <TypeStep step={2} before="Add these questions from Section " after=": [Y, Z]" />
              <TypeStep step={3} before="Add these questions from Section 2" after=": [Y, Z]" />
              <TypeStep step={4} before="Add these questions from Section 24" after=": [Y, Z]" />
              <TypeStep step={5} before="Add these questions from Section 24: " token="[Y, Z]" />
              <TypeStep step={6} before="Add these questions from Section 24: " />
              <TypeStep step={7} before="Add these questions from Section 24: 1" />
              <TypeStep step={8} before="Add these questions from Section 24: 1 2" />
              <TypeStep step={9} before="Add these questions from Section 24: 1 2 3" />
              <TypeStep step={10} before="Add these questions from Section 24: 1 2 3 4" />
              <TypeStep step={11} before="Add these questions from Section 24: 1 2 3 4 5" />
            </div>
            <span className="ob-t-send bg-brand-gradient grid size-[clamp(22px,4.2cqw,32px)] shrink-0 place-items-center rounded-full text-white">
              <ArrowUp className="size-[52%]" />
            </span>
          </div>
        </div>
      </aside>

      <div className="ob-t-pdf pointer-events-none absolute z-20 w-[clamp(24px,6cqw,36px)]">
        <div className="ob-lift relative overflow-hidden rounded-[8px] border border-border bg-card px-[12%] py-[14%]">
          <span className="absolute top-0 right-0 aspect-square w-[42%] bg-foreground/10" style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }} />
          <span className="bg-brand-gradient relative block w-fit rounded px-[10%] py-[4%] text-[clamp(5px,1cqw,8px)] font-bold tracking-wide text-white">PDF</span>
          <span className="mt-[16%] block h-[2px] w-[78%] rounded-full bg-foreground/15" />
          <span className="mt-[10%] block h-[2px] w-[54%] rounded-full bg-foreground/15" />
        </div>
      </div>
      <div className="ob-t-cursor pointer-events-none absolute z-30">
        <Pointer className="h-[clamp(12px,2.4cqw,16px)] w-[clamp(12px,2.4cqw,16px)] drop-shadow-sm" />
      </div>
    </div>
  )
}

const FINALE_SYMBOLS = [
  { value: "\u222b", className: "left-[16%] top-[24%]", delay: "0s", duration: "5.5s", tone: "text-foreground/30" },
  { value: "\u0394", className: "left-[34%] top-[15%]", delay: "0.7s", duration: "6.5s", tone: "text-primary/40" },
  { value: "\u221e", className: "left-[52%] top-[12%]", delay: "2.1s", duration: "6.5s", tone: "text-foreground/30" },
  { value: "\u03a3", className: "right-[20%] top-[22%]", delay: "1.4s", duration: "7.5s", tone: "text-foreground/30" },
  { value: "\u03c0", className: "right-[13%] top-[48%]", delay: "0.35s", duration: "5.5s", tone: "text-primary/40" },
  { value: "\u03b8", className: "right-[28%] bottom-[18%]", delay: "1.05s", duration: "6.5s", tone: "text-foreground/30" },
  { value: "\u03bb", className: "left-[18%] bottom-[23%]", delay: "1.75s", duration: "7.5s", tone: "text-primary/40" },
  { value: "v\u2080", className: "left-[8%] top-[51%]", delay: "0.9s", duration: "5.5s", tone: "text-foreground/30" },
  { value: "\u03a9", className: "left-[39%] bottom-[14%]", delay: "1.3s", duration: "6.5s", tone: "text-primary/40" },
]

function SceneReady() {
  return (
    <div className="ob-dots absolute inset-0 flex items-center justify-center">
      <img
        src="/Desk.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full scale-105 object-cover opacity-35 blur-[3px]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-background/55" />
      {FINALE_SYMBOLS.map((symbol) => (
        <span
          key={symbol.value}
          aria-hidden="true"
          className={`ob-f-float pointer-events-none absolute font-display text-[clamp(16px,3.6cqw,24px)] ${symbol.className} ${symbol.tone}`}
          style={{ "--ob-delay": symbol.delay, "--ob-dur": symbol.duration } as CSSProperties}
        >
          {symbol.value}
        </span>
      ))}
      <div className="relative z-10 flex flex-col items-center justify-center gap-[1.2cqw] text-center">
        <div
          aria-hidden="true"
          className="absolute top-[38%] left-1/2 -z-10 size-[clamp(120px,28cqw,180px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-xl"
          style={{
            background:
              "radial-gradient(ellipse at center, color-mix(in oklab, var(--brand) 30%, transparent) 0%, color-mix(in oklab, var(--brand-purple) 20%, transparent) 42%, transparent 72%)",
          }}
        />
        <div className="ob-f-float" style={{ "--ob-dur": "3.5s", "--ob-delay": "0s" } as CSSProperties}>
          <TutorAvatar className="size-[clamp(72px,18cqw,112px)] rounded-[12px]" />
        </div>
        <p className="font-display text-[clamp(12px,2.4cqw,15px)] font-medium tracking-wide text-foreground/85">
          Your visual study desk
        </p>
      </div>
    </div>
  )
}

const SCENES = [SceneCanvas, SceneWand, SceneMemory, SceneTasks, SceneReady]

export function OnboardingScene({ activeSlide }: { activeSlide: number }) {
  const Scene = SCENES[activeSlide] ?? SceneCanvas
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <style>{SCENE_CSS}</style>
      <div key={activeSlide} className="ob-stage">
        <Scene />
      </div>
    </div>
  )
}
