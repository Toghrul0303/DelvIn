"use client"

import {
  ArrowUp,
  Bookmark,
  BookMarked,
  Calculator,
  ChevronDown,
  CircleHelp,
  Eraser,
  FileText,
  FunctionSquare,
  Hand,
  MousePointer2,
  Pencil,
  Plus,
  Trash2,
  Type,
} from "lucide-react"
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
.ob-g-pdf { left: 12%; top: 22%; transform: scale(0.92); }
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
.ob-r-side { animation: ob-r-in 0.48s cubic-bezier(0.22, 1, 0.36, 1) both; }
.ob-r-desk { animation: ob-r-in 0.52s 0.07s cubic-bezier(0.22, 1, 0.36, 1) both; }
.ob-r-chat { animation: ob-r-in 0.55s 0.14s cubic-bezier(0.22, 1, 0.36, 1) both; }
.ob-r-avatar { animation: ob-r-avatar 2.8s 0.7s ease-in-out infinite; }

@keyframes ob-g-pdf {
  0% { opacity: 0; left: 8%; top: 22%; transform: scale(0.9); }
  5% { opacity: 1; left: 10%; top: 26%; transform: scale(1); }
  17% { opacity: 1; left: 60%; top: 74%; transform: scale(1); }
  23% { opacity: 0; left: 62%; top: 78%; transform: scale(0.8); }
  100% { opacity: 0; left: 8%; top: 22%; transform: scale(0.9); }
}
@keyframes ob-g-cursor {
  0% { opacity: 0; left: 14%; top: 36%; transform: scale(1); }
  5% { opacity: 1; left: 16%; top: 40%; }
  17% { opacity: 1; left: 64%; top: 78%; }
  27% { opacity: 1; left: 65%; top: 89%; transform: scale(1); }
  30% { opacity: 1; left: 65%; top: 91%; transform: scale(0.86); }
  33% { opacity: 1; left: 65%; top: 89%; transform: scale(1); }
  39% { opacity: 1; left: 66%; top: 70%; transform: scale(1); }
  42% { opacity: 1; left: 66%; top: 72%; transform: scale(0.86); }
  45% { opacity: 1; left: 68%; top: 70%; transform: scale(1); }
  52% { opacity: 1; left: 95.5%; top: 89%; transform: scale(1); }
  55% { opacity: 1; left: 95.5%; top: 91%; transform: scale(0.86); }
  58% { opacity: 1; left: 90%; top: 84%; transform: scale(1); }
  66% { opacity: 0; left: 90%; top: 80%; }
  100% { opacity: 0; left: 14%; top: 36%; transform: scale(1); }
}
@keyframes ob-g-chip {
  0%, 16% { opacity: 0; transform: translateY(4px) scale(0.9); }
  22%, 52% { opacity: 1; transform: none; }
  57%, 100% { opacity: 0; transform: translateY(2px) scale(0.96); }
}
@keyframes ob-g-menu {
  0%, 31% { opacity: 0; transform: translateY(6px) scale(0.96); }
  35%, 46% { opacity: 1; transform: none; }
  50%, 100% { opacity: 0; transform: translateY(4px) scale(0.98); }
}
@keyframes ob-g-item {
  0%, 38% { background-color: transparent; }
  41%, 45% { background-color: var(--accent); }
  100% { background-color: transparent; }
}
@keyframes ob-g-plus {
  0%, 28% { transform: scale(1); }
  31% { transform: scale(0.84); }
  35%, 100% { transform: scale(1); }
}
@keyframes ob-g-plus-fill {
  0%, 31% { opacity: 0; }
  35%, 46% { opacity: 1; }
  50%, 100% { opacity: 0; }
}
@keyframes ob-g-plus-icon {
  0%, 31% { color: var(--muted-foreground); }
  35%, 46% { color: white; }
  50%, 100% { color: var(--muted-foreground); }
}
@keyframes ob-g-typed {
  0%, 43% { opacity: 0; }
  47%, 53% { opacity: 1; }
  57%, 100% { opacity: 0; }
}
@keyframes ob-g-ph {
  0%, 43% { opacity: 1; }
  47%, 53% { opacity: 0; }
  57%, 100% { opacity: 1; }
}
@keyframes ob-g-send {
  0%, 52% { transform: scale(1); }
  55% { transform: scale(0.84); }
  59%, 100% { transform: scale(1); }
}
@keyframes ob-g-bubble {
  0%, 54% { opacity: 0; transform: translateY(6px) scale(0.97); }
  60%, 96% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translateY(4px) scale(0.98); }
}
@keyframes ob-g-think {
  0%, 57% { opacity: 0; }
  61%, 70% { opacity: 1; }
  76%, 100% { opacity: 0; }
}
@keyframes ob-g-blink {
  0%, 80%, 100% { opacity: 0.3; }
  40% { opacity: 1; }
}
@keyframes ob-g-q {
  0%, 62% { opacity: 0; transform: translateY(8px); }
  66%, 96% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translateY(6px); }
}
@keyframes ob-g-s1 {
  0%, 67% { opacity: 0; transform: translateY(8px); }
  71%, 96% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translateY(6px); }
}
@keyframes ob-g-s2 {
  0%, 72% { opacity: 0; transform: translateY(8px); }
  76%, 96% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translateY(6px); }
}
@keyframes ob-g-s3 {
  0%, 77% { opacity: 0; transform: translateY(8px); }
  81%, 96% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translateY(6px); }
}
.ob-w-cursor, .ob-w-menu, .ob-w-card, .ob-w-arrow, .ob-w-tool-fill { opacity: 0; }
.ob-w-cursor { left: 8%; top: 30%; }
.ob-w-menu { transform: translateX(-50%) translateY(4px) scale(0.96); }
.ob-w-card { transform: translate(6px, 6px); }
.ob-w-arrow-line { stroke-dasharray: 1; stroke-dashoffset: 1; }
.ob-w-tool-icon { color: var(--primary); }
@keyframes ob-w-cursor {
  0% { opacity: 0; left: 8%; top: 30%; transform: scale(1); }
  6% { opacity: 1; left: 6%; top: 46%; }
  16% { opacity: 1; left: 3.4%; top: 62%; transform: scale(1); }
  20% { opacity: 1; left: 3.4%; top: 64%; transform: scale(0.86); }
  24% { opacity: 1; left: 4.5%; top: 62%; transform: scale(1); }
  36% { opacity: 1; left: 24%; top: 44%; transform: scale(1); }
  40% { opacity: 1; left: 24%; top: 46%; transform: scale(0.86); }
  46% { opacity: 1; left: 15%; top: 34%; transform: scale(1); }
  50% { opacity: 1; left: 15%; top: 36%; transform: scale(0.86); }
  54% { opacity: 1; left: 17%; top: 34%; transform: scale(1); }
  64% { opacity: 0; left: 30%; top: 40%; }
  100% { opacity: 0; left: 8%; top: 30%; transform: scale(1); }
}
@keyframes ob-w-tool {
  0%, 16% { transform: scale(1); }
  20% { transform: scale(0.86); }
  24%, 100% { transform: scale(1); }
}
@keyframes ob-w-tool-fill {
  0%, 18% { opacity: 0; }
  23%, 96% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes ob-w-tool-icon {
  0%, 18% { color: var(--primary); }
  23%, 96% { color: white; }
  100% { color: var(--primary); }
}
@keyframes ob-w-formula {
  0%, 34% { background-color: transparent; color: var(--foreground); }
  40%, 96% { background-color: #f8d7e8; color: #3f1d36; }
  100% { background-color: transparent; color: var(--foreground); }
}
@keyframes ob-w-menu {
  0%, 40% { opacity: 0; transform: translateX(-50%) translateY(4px) scale(0.96); }
  44%, 53% { opacity: 1; transform: translateX(-50%); }
  57%, 100% { opacity: 0; transform: translateX(-50%) translateY(3px) scale(0.98); }
}
@keyframes ob-w-mitem {
  0%, 47% { background-color: transparent; }
  49%, 53% { background-color: var(--accent); }
  100% { background-color: transparent; }
}
@keyframes ob-w-card {
  0%, 54% { opacity: 0; transform: translate(6px, 6px); }
  66%, 96% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translate(4px, 4px); }
}
@keyframes ob-w-arrow {
  0%, 60% { opacity: 0; }
  64%, 96% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes ob-w-arrow-line {
  0%, 62% { stroke-dashoffset: 1; }
  78%, 96% { stroke-dashoffset: 0; }
  100% { stroke-dashoffset: 1; }
}
@keyframes ob-w-arrow-head {
  0%, 74% { opacity: 0; }
  80%, 96% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes ob-m-cursor {
  0% { opacity: 0; left: 62%; top: 66%; transform: scale(1); }
  3% { opacity: 1; left: 62%; top: 66%; }
  10% { opacity: 1; left: 94.2%; top: 17.6%; transform: scale(1); }
  18% { opacity: 1; left: 94.2%; top: 19.5%; transform: scale(0.86); }
  22% { opacity: 1; left: 94.8%; top: 17.6%; transform: scale(1); }
  48% { opacity: 1; left: 94.8%; top: 17.6%; transform: scale(1); }
  57% { opacity: 1; left: 45%; top: 52%; transform: scale(1); }
  62% { opacity: 1; left: 45%; top: 53.4%; transform: scale(0.86); }
  65% { opacity: 1; left: 46%; top: 52%; transform: scale(1); }
  68% { opacity: 1; left: 56%; top: 46.4%; transform: scale(1); }
  76% { opacity: 1; left: 56%; top: 47%; transform: scale(0.86); }
  79% { opacity: 1; left: 57%; top: 46.4%; transform: scale(1); }
  86% { opacity: 0; left: 54%; top: 48%; }
  100% { opacity: 0; left: 62%; top: 66%; transform: scale(1); }
}
@keyframes ob-m-mark {
  0%, 16% { transform: scale(1); }
  18% { transform: scale(0.82); }
  24% { transform: scale(1.14); }
  30%, 100% { transform: scale(1); }
}
@keyframes ob-m-fill {
  0%, 18% { opacity: 0; }
  22%, 96% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes ob-m-outline {
  0%, 18% { opacity: 1; }
  22%, 96% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes ob-m-ring {
  0%, 18% { opacity: 0; box-shadow: 0 0 0 0 transparent; }
  26% {
    opacity: 1;
    box-shadow:
      0 0 0 2px color-mix(in oklab, var(--brand) 50%, transparent),
      0 0 18px color-mix(in oklab, var(--brand) 26%, transparent);
  }
  40%, 96% { opacity: 1; box-shadow: 0 0 0 1.5px color-mix(in oklab, var(--brand) 32%, transparent); }
  100% { opacity: 0; box-shadow: 0 0 0 0 transparent; }
}
@keyframes ob-m-sol {
  0%, 20% { box-shadow: 0 1px 1px rgb(0 0 0 / 0.04), 0 12px 28px -16px rgb(0 0 0 / 0.28); }
  28% {
    box-shadow:
      0 0 0 2px color-mix(in oklab, var(--brand) 45%, transparent),
      0 10px 22px -12px color-mix(in oklab, var(--brand) 70%, transparent);
  }
  40%, 100% { box-shadow: 0 1px 1px rgb(0 0 0 / 0.04), 0 12px 28px -16px rgb(0 0 0 / 0.28); }
}
@keyframes ob-m-form {
  0%, 74% { box-shadow: 0 1px 1px rgb(0 0 0 / 0.04), 0 12px 28px -16px rgb(0 0 0 / 0.28); }
  82% {
    box-shadow:
      0 0 0 2px color-mix(in oklab, var(--brand) 45%, transparent),
      0 10px 22px -12px color-mix(in oklab, var(--brand) 70%, transparent);
  }
  92%, 100% { box-shadow: 0 1px 1px rgb(0 0 0 / 0.04), 0 12px 28px -16px rgb(0 0 0 / 0.28); }
}
@keyframes ob-m-plus-s {
  0%, 20% { opacity: 0; transform: scale(0.6); }
  26% { opacity: 1; transform: scale(1.14); }
  32%, 96% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0.6); }
}
@keyframes ob-m-plus-f {
  0%, 74% { opacity: 0; transform: scale(0.6); }
  80% { opacity: 1; transform: scale(1.14); }
  86%, 96% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0.6); }
}
@keyframes ob-m-formula {
  0%, 60% { background-color: transparent; color: var(--foreground); }
  66%, 96% { background-color: #f8d7e8; color: #3f1d36; }
  100% { background-color: transparent; color: var(--foreground); }
}
@keyframes ob-m-menu {
  0%, 62% { opacity: 0; transform: translateY(4px) scale(0.96); }
  66%, 76% { opacity: 1; transform: none; }
  80%, 100% { opacity: 0; transform: translateY(3px) scale(0.98); }
}
@keyframes ob-m-save {
  0%, 70% { background-color: transparent; }
  73%, 77% { background-color: #f4e8ee; }
  100% { background-color: transparent; }
}
@keyframes ob-t-blink {
  0%, 45% { opacity: 1; }
  46%, 100% { opacity: 0; }
}
@keyframes ob-t-pdf {
  0% { opacity: 0; left: 34%; top: 32%; transform: scale(0.9); }
  3% { opacity: 1; left: 36%; top: 36%; transform: scale(1); }
  14% { opacity: 1; left: 68%; top: 76%; transform: scale(1); }
  18% { opacity: 0; left: 70%; top: 80%; transform: scale(0.86); }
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
  14% { opacity: 1; left: 70%; top: 78%; transform: scale(1); }
  24% { opacity: 1; left: 64.8%; top: 93%; transform: scale(1); }
  27% { opacity: 1; left: 64.8%; top: 93.6%; transform: scale(0.86); }
  29% { opacity: 1; left: 65.4%; top: 93%; transform: scale(1); }
  34% { opacity: 1; left: 72%; top: 85.8%; transform: scale(1); }
  36% { opacity: 1; left: 72%; top: 86.2%; transform: scale(0.86); }
  38% { opacity: 1; left: 73%; top: 85.8%; transform: scale(1); }
  42% { opacity: 1; left: 84%; top: 78%; transform: scale(1); }
  70% { opacity: 1; left: 84%; top: 78%; transform: scale(1); }
  74% { opacity: 1; left: 96.4%; top: 93%; transform: scale(1); }
  76% { opacity: 1; left: 96.4%; top: 93.6%; transform: scale(0.86); }
  78% { opacity: 1; left: 94%; top: 93%; transform: scale(1); }
  86% { opacity: 0; left: 86%; top: 76%; }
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
@keyframes ob-r-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}
@keyframes ob-r-avatar {
  0%, 100% { box-shadow: 0 0 0 0 color-mix(in oklab, var(--brand) 0%, transparent); }
  50% { box-shadow: 0 0 0 3px color-mix(in oklab, var(--brand) 34%, transparent); }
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
.ob-w-cursor { animation: ob-w-cursor 6.5s linear infinite both; }
.ob-w-tool { animation: ob-w-tool 6.5s linear infinite both; }
.ob-w-tool-fill { animation: ob-w-tool-fill 6.5s linear infinite both; }
.ob-w-tool-icon { animation: ob-w-tool-icon 6.5s linear infinite both; }
.ob-w-formula { animation: ob-w-formula 6.5s linear infinite both; }
.ob-w-menu { animation: ob-w-menu 6.5s linear infinite both; }
.ob-w-mitem { animation: ob-w-mitem 6.5s linear infinite both; }
.ob-w-card { animation: ob-w-card 6.5s linear infinite both; }
.ob-w-arrow { animation: ob-w-arrow 6.5s linear infinite both; }
.ob-w-arrow-line { animation: ob-w-arrow-line 6.5s linear infinite both; }
.ob-w-arrow-head { animation: ob-w-arrow-head 6.5s linear infinite both; }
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
  .ob-w-arrow-line { stroke-dashoffset: 0 !important; }
  .ob-w-arrow-head { opacity: 1 !important; }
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

function Line({ width = "100%" }: { width?: string }) {
  return (
    <span
      className="block h-[clamp(2px,0.7cqw,4px)] rounded-full bg-foreground/15"
      style={{ width }}
    />
  )
}

function DeskStep({ n, formula, className }: { n: number; formula: string; className: string }) {
  return (
    <article
      className={`${className} ob-lift flex min-h-0 flex-1 items-center gap-[1.1cqw] overflow-hidden rounded-[12px] border border-border bg-card px-[1.2cqw]`}
    >
      <span className="grid size-[clamp(11px,2.1cqw,16px)] shrink-0 place-items-center rounded-full border border-border text-[clamp(7px,1.25cqw,10px)] font-semibold">
        {n}
      </span>
      <div className="min-w-0 flex-1">
        <span className="ob-g-math inline-block max-w-full truncate rounded-md px-[0.9cqw] py-[0.35cqw] font-display text-[clamp(8px,1.7cqw,12px)] leading-none font-semibold">
          {formula}
        </span>
        <span className="mt-[0.55cqw] block h-[clamp(2px,0.45cqw,3px)] w-[76%] rounded-full bg-foreground/15" />
      </div>
    </article>
  )
}

function SceneCanvas() {
  return (
    <div className="absolute inset-0 flex">
      <div className="ob-dots relative min-w-0 w-[62%]">
        <div className="absolute inset-x-[3%] inset-y-[4.5%] flex flex-col gap-[1cqw]">
          <article className="ob-g-q ob-lift flex min-h-0 flex-[1.28] gap-[1.2cqw] overflow-hidden rounded-[12px] border border-border bg-card p-[1.2cqw]">
            <div className="flex min-w-0 flex-1 flex-col justify-center">
              <span className="text-[clamp(6.5px,1.15cqw,9px)] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Question
              </span>
              <div className="mt-[0.8cqw] space-y-[0.7cqw]">
                <Line />
                <Line width="84%" />
                <Line width="62%" />
              </div>
            </div>
            <div className="grid w-[30%] shrink-0 place-items-center rounded-[9px] border border-border bg-muted/70">
              <svg viewBox="0 0 48 32" className="h-[68%] w-[78%]" aria-hidden="true">
                <path d="M6 27 L24 6 L42 27" fill="none" stroke="url(#ob-g-stroke)" strokeWidth="1.7" />
                <path d="M24 6 V27 M14 27 H34" stroke="var(--border)" strokeWidth="1.1" />
                <defs>
                  <linearGradient id="ob-g-stroke" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="var(--brand-red)" />
                    <stop offset="100%" stopColor="var(--brand-purple)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </article>
          <DeskStep n={1} formula="d sin θ" className="ob-g-s1" />
          <DeskStep n={2} formula="2π Δ / λ" className="ob-g-s2" />
          <DeskStep n={3} formula="φ = 0.33" className="ob-g-s3" />
        </div>
      </div>

      <aside className="relative flex w-[38%] min-w-0 flex-col border-l border-border bg-card">
        <div className="flex items-center gap-[1cqw] border-b border-border px-[1.5cqw] py-[1.15cqw]">
          <TutorAvatar className="size-4 rounded-md sm:size-5" />
          <span className="truncate text-[clamp(8px,1.65cqw,12px)] font-semibold">Delvin</span>
        </div>

        <div className="relative min-h-0 flex-1">
          <div className="ob-g-bubble absolute inset-x-[1.3cqw] bottom-[0.6cqw]">
            <div className="bg-brand-gradient ml-auto w-fit max-w-full rounded-[12px] px-[1.4cqw] py-[0.85cqw] text-[clamp(7px,1.35cqw,11px)] leading-none font-medium whitespace-nowrap text-white shadow-sm">
              Solve the problem
            </div>
            <div className="mt-[0.55cqw] flex justify-end">
              <span className="inline-flex max-w-full items-center gap-[0.55cqw] rounded-[9px] bg-secondary px-[0.9cqw] py-[0.35cqw] text-[clamp(6.5px,1.2cqw,10px)] font-medium text-secondary-foreground">
                <FileText className="size-[clamp(8px,1.5cqw,11px)] shrink-0" />
                <span className="truncate">Serway.pdf</span>
              </span>
            </div>
          </div>
          <div className="ob-g-think absolute bottom-[0.8cqw] left-[1.3cqw] flex items-center gap-[0.7cqw]">
            <span className="bg-brand-gradient size-[clamp(10px,2cqw,14px)] shrink-0 rounded-[6px]" />
            <span className="flex items-center gap-[0.45cqw] rounded-[12px] border border-border bg-background px-[1.1cqw] py-[0.65cqw]">
              <i className="ob-g-dot block size-[clamp(3px,0.55cqw,4px)] rounded-full bg-foreground/70" />
              <i className="ob-g-dot ob-g-dot-2 block size-[clamp(3px,0.55cqw,4px)] rounded-full bg-foreground/70" />
              <i className="ob-g-dot ob-g-dot-3 block size-[clamp(3px,0.55cqw,4px)] rounded-full bg-foreground/70" />
            </span>
          </div>
        </div>

        <div className="relative px-[1.2cqw] pb-[1.15cqw]">
          <div className="ob-g-chip absolute bottom-full left-[1.2cqw] mb-[0.45cqw] inline-flex max-w-[calc(100%-2.4cqw)] items-center gap-[0.7cqw] rounded-[9px] border border-border bg-secondary/60 px-[1cqw] py-[0.45cqw] text-[clamp(6.5px,1.2cqw,10px)] font-medium">
            <FileText className="size-[clamp(8px,1.5cqw,12px)] shrink-0" />
            <span className="truncate">Serway.pdf</span>
          </div>
          <div className="flex items-center gap-[0.65cqw] rounded-[12px] border border-border bg-background p-[0.65cqw]">
            <div className="relative shrink-0">
              <div className="ob-g-menu absolute bottom-full left-0 z-20 mb-[7cqh] w-[24cqw] rounded-[12px] border border-border bg-popover p-[0.45cqw] shadow-xl">
                <div className="ob-g-item truncate rounded-[8px] px-[0.9cqw] py-[0.65cqw] text-[clamp(6.5px,1.3cqw,10px)] font-semibold">
                  Solve the problem
                </div>
                <div className="truncate px-[0.9cqw] py-[0.5cqw] text-[clamp(6px,1.15cqw,9px)] font-medium text-muted-foreground">
                  Extract formulas
                </div>
              </div>
              <span className="ob-g-plus relative grid size-[clamp(16px,3.5cqw,24px)] place-items-center overflow-hidden rounded-[8px] bg-secondary text-muted-foreground">
                <span className="ob-g-plus-fill bg-brand-gradient absolute inset-0" />
                <Plus className="ob-g-plus-icon relative size-[58%]" />
              </span>
            </div>
            <div className="relative min-w-0 flex-1">
              <span className="ob-g-ph block truncate text-[clamp(7px,1.3cqw,11px)] text-muted-foreground">
                Ask DelvIn
              </span>
              <span className="ob-g-typed absolute inset-0 truncate text-[clamp(7px,1.3cqw,11px)] font-medium">
                Solve the problem
              </span>
            </div>
            <span className="ob-g-send bg-brand-gradient grid size-[clamp(16px,3.5cqw,24px)] shrink-0 place-items-center rounded-full text-white">
              <ArrowUp className="size-[58%]" />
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

const TOOLBAR_ICONS = [MousePointer2, Hand, Pencil, Eraser, Type, CircleHelp, Calculator]

function KinematicFormula({ className }: { className?: string }) {
  return (
    <span className={className}>
      v<span className="px-[0.28em] font-normal">=</span>v<sub className="text-[0.62em]">0</sub>
      <span className="px-[0.28em] font-normal">+</span>at
    </span>
  )
}

function SceneWand() {
  return (
    <div className="ob-dots absolute inset-0">
      <div className="absolute top-1/2 left-2 z-20 -translate-y-1/2">
        <div className="ob-lift flex flex-col items-center gap-[0.4cqw] rounded-[10px] border border-border bg-card/95 p-[0.45cqw]">
          {TOOLBAR_ICONS.map((Icon, index) =>
            index === 5 ? (
              <span
                key="explain"
                className="ob-w-tool relative grid size-[clamp(14px,3cqw,22px)] place-items-center overflow-hidden rounded-[8px]"
              >
                <span className="ob-w-tool-fill bg-brand-gradient absolute inset-0 rounded-[8px]" />
                <CircleHelp className="ob-w-tool-icon relative size-[64%]" />
              </span>
            ) : (
              <span
                key={index}
                className="grid size-[clamp(14px,3cqw,22px)] place-items-center rounded-[8px] text-muted-foreground"
              >
                <Icon className="size-[58%]" />
              </span>
            ),
          )}
        </div>
      </div>

      <article className="ob-lift absolute top-[4.5%] right-[3%] left-[12%] flex flex-col justify-center overflow-hidden rounded-[12px] border border-border bg-card px-[1.5cqw] py-[1.15cqw]">
        <span className="text-[clamp(6px,1.05cqw,8px)] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          Question
        </span>
        <div className="mt-[0.65cqw] space-y-[0.5cqw]">
          <Line width="92%" />
          <Line width="68%" />
        </div>
      </article>

      <article className="ob-w-step ob-lift absolute top-[28%] left-[12%] flex h-[33%] w-[42%] items-center gap-[1cqw] overflow-visible rounded-[12px] border border-border bg-card px-[1.3cqw]">
        <span className="grid size-[clamp(11px,2cqw,15px)] shrink-0 place-items-center rounded-full border border-border text-[clamp(7px,1.15cqw,9px)] font-semibold">
          1
        </span>
        <div className="relative min-w-0">
          <div className="ob-w-menu absolute bottom-[calc(100%+0.7cqw)] left-1/2 z-20 flex items-center gap-[1.1cqw] rounded-full border border-black/10 bg-white px-[1.3cqw] py-[0.4cqw] text-[clamp(6.5px,1.2cqw,10px)] leading-none font-semibold whitespace-nowrap text-slate-900 shadow-md">
            <span className="ob-w-mitem rounded-full px-[0.45cqw] py-[0.15cqw]">Explain</span>
            <span className="text-slate-700">Save to FormulaBox</span>
          </div>
          <KinematicFormula className="ob-w-formula inline-block rounded-md px-[0.8cqw] py-[0.4cqw] font-display text-[clamp(8px,1.7cqw,13px)] leading-none font-semibold whitespace-nowrap" />
          <span className="mt-[0.75cqw] block h-[clamp(2px,0.4cqw,3px)] w-[78%] rounded-full bg-foreground/15" />
        </div>
      </article>

      <article className="ob-lift absolute top-[65%] left-[12%] flex h-[29%] w-[42%] items-center gap-[1cqw] overflow-hidden rounded-[12px] border border-border bg-card px-[1.3cqw]">
        <span className="grid size-[clamp(11px,2cqw,15px)] shrink-0 place-items-center rounded-full border border-border text-[clamp(7px,1.15cqw,9px)] font-semibold">
          2
        </span>
        <div className="min-w-0 flex-1 space-y-[0.55cqw]">
          <Line width="86%" />
          <Line width="54%" />
        </div>
      </article>

      <article className="ob-w-card ob-lift absolute top-[52%] right-[3%] bottom-[6%] left-[62%] flex min-w-0 flex-col justify-center overflow-hidden rounded-[12px] border border-border bg-card px-[1.3cqw] py-[1cqw]">
        <div className="flex items-center gap-[0.7cqw]">
          <span className="text-[clamp(7px,1.15cqw,9px)] font-semibold text-muted-foreground">1</span>
          <span className="truncate text-[clamp(7px,1.3cqw,11px)] font-semibold">What the equation says</span>
        </div>
        <div className="mt-[0.75cqw] space-y-[0.48cqw]">
          <Line width="94%" />
          <Line width="70%" />
        </div>
        <div className="mt-[0.8cqw] flex justify-center">
          <KinematicFormula className="max-w-full truncate rounded-md bg-[#f8d7e8] px-[0.75cqw] py-[0.32cqw] font-display text-[clamp(7px,1.4cqw,11px)] leading-none font-semibold whitespace-nowrap text-slate-900" />
        </div>
      </article>

      <svg className="ob-w-arrow pointer-events-none absolute inset-0 z-10 h-full w-full text-foreground" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line className="ob-w-arrow-line" x1="54" y1="44.5" x2="61.2" y2="51.2" pathLength="1" stroke="currentColor" strokeWidth="1.75" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
      </svg>
      <span
        className="ob-w-arrow-head pointer-events-none absolute z-10 text-foreground"
        style={{ left: "62%", top: "52%", width: "clamp(9px, 1.8cqw, 13px)", height: "clamp(9px, 1.8cqw, 13px)", transform: "translate(-88%, -50%)" }}
      >
        <svg viewBox="0 0 10 10" className="h-full w-full" style={{ transform: "rotate(28deg)", transformOrigin: "88% 50%" }} aria-hidden="true">
          <path d="M0.8 1 8.8 5 0.8 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>

      <div className="ob-w-cursor pointer-events-none absolute z-30">
        <Pointer className="h-[clamp(13px,2.6cqw,18px)] w-[clamp(13px,2.6cqw,18px)] drop-shadow-sm" />
      </div>
    </div>
  )
}

function DatabaseCard({
  label,
  icon: Icon,
  className = "",
  badgeClass = "",
}: {
  label: string
  icon: typeof FunctionSquare
  className?: string
  badgeClass?: string
}) {
  return (
    <article className={`ob-lift relative flex aspect-square min-w-0 flex-col justify-center rounded-[12px] border border-border bg-card px-[1cqw] ${className}`}>
      <span
        className="grid size-[clamp(22px,5.2cqw,30px)] place-items-center rounded-[9px] text-white"
        style={{ backgroundColor: "var(--brand-red)" }}
      >
        <Icon className="size-[55%]" />
      </span>
      <span className="mt-[0.7cqw] block truncate text-[clamp(6.5px,1.15cqw,10px)] leading-none font-semibold">{label}</span>
      {badgeClass ? (
        <span className={`${badgeClass} bg-brand-gradient absolute -top-[0.55cqw] -right-[0.55cqw] grid size-[clamp(11px,2.1cqw,15px)] place-items-center rounded-md text-[clamp(6px,1cqw,8px)] leading-none font-bold text-white shadow-sm`}>
          +1
        </span>
      ) : null}
    </article>
  )
}

function SceneMemory() {
  return (
    <div className="absolute inset-0 flex">
      <aside className="flex w-[35%] shrink-0 flex-col border-r border-border bg-sidebar px-[1.3cqw] py-[1.2cqw]">
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center rounded-[12px] border border-dashed border-border/80 bg-card/50 px-[1cqw] text-center">
          <p className="text-[clamp(6.5px,1.15cqw,9px)] font-semibold text-foreground/80">No problem set yet</p>
          <span className="mt-[0.7cqw] block h-[clamp(2px,0.4cqw,3px)] w-[72%] rounded-full bg-foreground/15" />
        </div>
        <p className="mt-[1cqw] mb-[0.7cqw] truncate text-[clamp(5px,0.85cqw,7px)] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
          Personal Database · Memory Box
        </p>
        <div className="grid shrink-0 grid-cols-2 gap-[0.8cqw]">
          <DatabaseCard label="Formulas" icon={FunctionSquare} className="ob-m-form" badgeClass="ob-m-plus-f" />
          <DatabaseCard label="Questions" icon={BookMarked} className="ob-m-sol" badgeClass="ob-m-plus-s" />
        </div>
      </aside>

      <div className="ob-dots relative min-w-0 flex-1">
        <div className="absolute inset-[5%_3.5%] flex flex-col gap-[1cqw]">
          <span className="ob-m-ring pointer-events-none absolute inset-0 rounded-[14px]" />
          <article className="ob-lift relative z-[1] flex min-h-0 flex-[1.05] flex-col justify-center overflow-hidden rounded-[12px] border border-border bg-card px-[1.3cqw] py-[0.85cqw]">
            <div className="flex items-start justify-between gap-[1cqw]">
              <span className="text-[clamp(6px,1.05cqw,8px)] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Question
              </span>
              <span className="ob-m-mark relative grid size-[clamp(14px,2.8cqw,20px)] shrink-0 place-items-center overflow-hidden rounded-[7px] bg-popover shadow-sm">
                <span className="ob-m-fill bg-brand-gradient absolute inset-0" />
                <Bookmark className="ob-m-outline relative size-[58%]" />
                <Bookmark className="ob-m-solid absolute size-[58%] fill-white text-white" />
              </span>
            </div>
            <div className="mt-[0.55cqw] space-y-[0.4cqw]">
              <Line width="92%" />
              <Line width="60%" />
            </div>
          </article>
          <article className="ob-lift relative z-[1] flex min-h-0 flex-1 items-center gap-[0.9cqw] overflow-visible rounded-[12px] border border-border bg-card px-[1.2cqw]">
            <span className="grid size-[clamp(11px,2cqw,15px)] shrink-0 place-items-center rounded-full border border-border text-[clamp(7px,1.15cqw,9px)] font-semibold">
              1
            </span>
            <div className="relative flex w-fit items-center">
              <div className="ob-m-menu absolute bottom-[calc(100%+0.45cqw)] left-0 z-20 inline-flex items-center justify-center gap-3 rounded-full border border-black/10 bg-white px-[1cqw] py-[0.32cqw] text-[clamp(6px,1.05cqw,9px)] leading-none font-semibold whitespace-nowrap text-slate-900 shadow-md">
                <span className="inline-flex items-center leading-none">Explain</span>
                <span className="ob-m-save inline-flex items-center leading-none rounded-full px-[0.45cqw]">Save to Formulas</span>
              </div>
              <KinematicFormula className="ob-m-formula inline-block rounded-md px-[0.65cqw] py-[0.3cqw] font-display text-[clamp(7.5px,1.45cqw,12px)] leading-none font-semibold whitespace-nowrap" />
            </div>
          </article>
          <article className="ob-lift relative z-[1] flex min-h-0 flex-1 items-center gap-[0.9cqw] overflow-hidden rounded-[12px] border border-border bg-card px-[1.2cqw]">
            <span className="grid size-[clamp(11px,2cqw,15px)] shrink-0 place-items-center rounded-full border border-border text-[clamp(7px,1.15cqw,9px)] font-semibold">
              2
            </span>
            <div className="min-w-0 flex-1 space-y-[0.4cqw]">
              <Line width="82%" />
              <Line width="50%" />
            </div>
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
      <span className="ml-auto flex h-full w-max min-w-full items-center text-[clamp(5px,0.85cqw,7.5px)] leading-none font-medium whitespace-nowrap">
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
    <div className="absolute inset-0 flex">
      <aside className="flex w-[30%] shrink-0 flex-col border-r border-border bg-sidebar px-[1.1cqw] py-[1cqw]">
        <p className="truncate text-[clamp(5px,0.82cqw,7px)] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
          Task Tracker
        </p>
        <div className="mt-[0.65cqw] rounded-[12px] border border-border bg-card px-[0.8cqw] py-[0.55cqw]">
          <div className="flex items-center justify-between gap-[0.4cqw]">
            <span className="truncate text-[clamp(5px,0.85cqw,7.5px)] font-medium text-muted-foreground">Session progress</span>
            <span className="shrink-0 text-[clamp(5px,0.85cqw,7.5px)] font-semibold text-primary tabular-nums">0%</span>
          </div>
          <div className="mt-[0.4cqw] h-[clamp(3px,0.65cqw,5px)] overflow-hidden rounded-full bg-secondary">
            <div className="h-full w-0 rounded-full bg-brand-gradient" />
          </div>
        </div>
        <div className="mt-[0.55cqw] flex flex-nowrap items-center gap-x-[0.55cqw] text-[clamp(4.5px,0.72cqw,6.5px)] leading-none text-muted-foreground">
          <span className="inline-flex items-center gap-[0.28cqw]">
            <i className="size-[clamp(3.5px,0.65cqw,5px)] shrink-0 rounded-full bg-emerald-500" />
            Completed
          </span>
          <span className="inline-flex items-center gap-[0.28cqw]">
            <i className="size-[clamp(3.5px,0.65cqw,5px)] shrink-0 rounded-full bg-red-500" />
            Needs Review
          </span>
          <span className="inline-flex items-center gap-[0.28cqw]">
            <i className="size-[clamp(3.5px,0.65cqw,5px)] shrink-0 rounded-full bg-muted-foreground/70" />
            Skipped
          </span>
        </div>
        <div className="relative mt-[0.6cqw]">
          <div className="ob-t-empty absolute inset-0 flex flex-col items-center justify-center rounded-[12px] border border-dashed border-border/80 bg-card/50 px-[0.7cqw] text-center">
            <p className="text-[clamp(5.5px,0.95cqw,8px)] font-semibold text-foreground/80">No problem set yet</p>
            <span className="mt-[0.45cqw] block h-[2px] w-[68%] rounded-full bg-foreground/15" />
          </div>
          <article className="ob-t-card relative flex flex-col justify-center overflow-hidden rounded-[12px] border border-border bg-card px-[0.7cqw] py-[0.55cqw]">
            <div className="flex items-start gap-[0.35cqw]">
              <ChevronDown className="mt-[0.15cqw] size-[clamp(7px,1.3cqw,10px)] shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[clamp(4.5px,0.72cqw,6.5px)] text-muted-foreground">Serway BOOK.pdf</p>
                <p className="truncate text-[clamp(6px,1.05cqw,8.5px)] leading-tight font-semibold">Chapter 24</p>
                <p className="text-[clamp(4.5px,0.78cqw,7px)] text-muted-foreground">0/5 completed</p>
              </div>
              <Trash2 className="size-[clamp(6px,1.1cqw,9px)] shrink-0 text-muted-foreground/70" />
            </div>
            <div className="mt-[0.45cqw] grid grid-cols-5 gap-[0.3cqw]">
              {["Q1", "Q2", "Q3", "Q4", "Q5"].map((label) => (
                <span
                  key={label}
                  className="grid h-[clamp(13px,2.6cqw,18px)] place-items-center rounded-[4px] border border-border text-[clamp(4.5px,0.72cqw,7px)] font-semibold text-muted-foreground tabular-nums"
                >
                  {label}
                </span>
              ))}
            </div>
          </article>
        </div>
      </aside>

      <div className="ob-dots relative min-w-0 w-[32%]" />

      <aside className="relative flex w-[38%] min-w-0 flex-col border-l border-border bg-card">
        <div className="flex items-center gap-[0.8cqw] border-b border-border px-[1.2cqw] py-[0.85cqw]">
          <TutorAvatar className="size-4 shrink-0 rounded-md" />
          <span className="truncate text-[clamp(7px,1.35cqw,11px)] font-semibold">Delvin</span>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <div className="absolute inset-x-[0.9cqw] bottom-[0.4cqw] flex flex-col gap-[0.45cqw]">
            <div className="ob-t-user ml-auto flex w-full flex-col items-end">
              <div className="bg-brand-gradient max-w-full rounded-2xl rounded-br-md px-[0.9cqw] py-[0.5cqw] text-[clamp(5px,0.9cqw,8px)] leading-snug font-medium text-white shadow-sm">
                Add these questions from Section 24: 1 2 3 4 5
              </div>
              <span className="mt-[0.3cqw] inline-flex max-w-full items-center gap-[0.35cqw] rounded-[8px] bg-secondary px-[0.55cqw] py-[0.22cqw] text-[clamp(4.5px,0.78cqw,7px)] font-medium text-secondary-foreground">
                <FileText className="size-[clamp(7px,1.2cqw,10px)] shrink-0" />
                <span className="truncate">Serway BOOK.pdf</span>
              </span>
            </div>
            <div className="ob-t-reply flex items-start gap-[0.45cqw]">
              <TutorAvatar className="size-3.5 shrink-0 rounded-md sm:size-4" />
              <div className="min-w-0 rounded-[12px] border border-border bg-background px-[0.7cqw] py-[0.45cqw] shadow-sm">
                <p className="text-[clamp(5px,0.88cqw,8px)] leading-snug">5 questions added to Chapter 24.</p>
                <p className="mt-[0.3cqw] flex flex-wrap items-center gap-[0.3cqw]">
                  <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-[0.5cqw] py-[0.12cqw] text-[clamp(4.5px,0.78cqw,7px)] leading-none font-semibold text-primary">
                    Start question 1
                  </span>
                  <span className="text-[clamp(6px,1cqw,8px)] leading-none text-muted-foreground">?</span>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative px-[0.9cqw] pb-[0.85cqw]">
          <div className="ob-t-chip absolute bottom-full left-[0.9cqw] mb-[0.35cqw] inline-flex max-w-[calc(100%-1.8cqw)] items-center gap-[0.4cqw] rounded-[8px] border border-border bg-secondary/60 px-[0.6cqw] py-[0.28cqw] text-[clamp(4.5px,0.8cqw,7.5px)] font-medium">
            <FileText className="size-[clamp(7px,1.2cqw,10px)] shrink-0" />
            <span className="truncate">Serway BOOK.pdf</span>
          </div>
          <div className="flex items-center gap-[0.45cqw] rounded-[12px] border border-border bg-background p-[0.45cqw]">
            <div className="relative shrink-0">
              <div className="ob-t-menu absolute bottom-[calc(100%+0.7cqw)] left-0 z-20 w-[26cqw] rounded-[10px] border border-border bg-popover p-[0.35cqw] shadow-xl">
                <div className="ob-t-item truncate rounded-[6px] px-[0.55cqw] py-[0.4cqw] text-[clamp(5px,0.9cqw,8px)] font-semibold whitespace-nowrap">
                  Section questions
                </div>
              </div>
              <span className="ob-t-plus grid size-[clamp(14px,2.8cqw,20px)] place-items-center rounded-[8px] bg-secondary text-muted-foreground">
                <Plus className="size-[58%]" />
              </span>
            </div>
            <div className="relative min-w-0 flex-1">
              <span className="ob-t-ph block text-[clamp(5px,0.88cqw,8px)] leading-none text-muted-foreground">Ask DelvIn</span>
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
            <span className="ob-t-send bg-brand-gradient grid size-[clamp(14px,2.8cqw,20px)] shrink-0 place-items-center rounded-full text-white">
              <ArrowUp className="size-[58%]" />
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

const READY_CHIPS: Array<{ label: string; tone: "done" | "review" | "skip" }> = [
  { label: "Q11", tone: "done" },
  { label: "Q12", tone: "done" },
  { label: "Q13", tone: "done" },
  { label: "Q14", tone: "review" },
  { label: "Q15", tone: "review" },
  { label: "Q16", tone: "done" },
  { label: "Q17", tone: "review" },
  { label: "Q18", tone: "done" },
  { label: "Q19", tone: "done" },
  { label: "Q20", tone: "skip" },
]

const CHIP_TONE = {
  done: "bg-emerald-500 text-white",
  review: "bg-red-500 text-white",
  skip: "bg-muted-foreground/55 text-white",
}

function ReadyCard({
  lines,
  formula,
  purple = false,
  diagram,
}: {
  lines: string[]
  formula?: string
  purple?: boolean
  diagram?: "slit" | "gauss"
}) {
  return (
    <article className="flex min-h-0 flex-1 items-center gap-[0.4cqw] overflow-hidden rounded-[12px] border border-border bg-card px-[0.6cqw] py-[0.3cqw]">
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-[0.28cqw]">
        {lines.map((width, index) => (
          <Line key={index} width={width} />
        ))}
        {formula ? (
          <span
            className={`mt-[0.08cqw] inline-block w-fit max-w-full truncate rounded-[6px] px-[0.4cqw] py-[0.12cqw] font-display text-[clamp(4.5px,0.75cqw,7.5px)] leading-none font-semibold whitespace-nowrap ${
              purple
                ? "bg-[color-mix(in_oklab,var(--brand-purple)_24%,var(--card))] text-[color-mix(in_oklab,var(--brand-purple)_78%,var(--foreground))]"
                : "bg-[#f8d7e8] text-[#3f1d36]"
            }`}
          >
            {formula}
          </span>
        ) : null}
      </div>
      {diagram ? (
        <span className="grid h-[clamp(16px,5.2cqh,26px)] w-[30%] shrink-0 place-items-center rounded-[6px] border border-border bg-muted/70">
          {diagram === "slit" ? (
            <svg viewBox="0 0 40 26" className="h-[72%] w-[80%]" aria-hidden="true">
              <path d="M4 22 L20 5 L36 22" fill="none" stroke="url(#ob-r-slit)" strokeWidth="1.4" />
              <path d="M20 5 V22 M12 22 H28" stroke="var(--border)" strokeWidth="1" />
              <defs>
                <linearGradient id="ob-r-slit" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="var(--brand-red)" />
                  <stop offset="100%" stopColor="var(--brand-purple)" />
                </linearGradient>
              </defs>
            </svg>
          ) : (
            <svg viewBox="0 0 40 26" className="h-[72%] w-[80%]" aria-hidden="true">
              <ellipse cx="20" cy="13" rx="14" ry="8" fill="none" stroke="var(--brand-purple)" strokeWidth="1.2" />
              <circle cx="15" cy="13" r="2.1" fill="var(--brand-red)" />
              <circle cx="25" cy="13" r="2.1" fill="var(--brand)" />
            </svg>
          )}
        </span>
      ) : null}
    </article>
  )
}

function ReadyUser({ text, file }: { text: string; file: string }) {
  return (
    <div className="ml-auto flex w-full max-w-[98%] flex-col items-end">
      <div className="bg-brand-gradient max-w-full truncate rounded-[10px] rounded-br-[4px] px-[0.65cqw] py-[0.26cqw] text-[clamp(4.5px,0.72cqw,7px)] leading-none font-medium whitespace-nowrap text-white">
        {text}
      </div>
      <span className="mt-[0.16cqw] inline-flex max-w-full items-center gap-[0.22cqw] rounded-[5px] bg-secondary px-[0.35cqw] py-[0.1cqw] text-[clamp(3.5px,0.55cqw,5.5px)] leading-none font-medium text-secondary-foreground">
        <FileText className="size-[clamp(6px,0.95cqw,8px)] shrink-0" />
        <span className="truncate">{file}</span>
      </span>
    </div>
  )
}

function ReadyReply({ lines }: { lines: number }) {
  return (
    <div className="flex min-w-0 items-start gap-[0.3cqw]">
      <TutorAvatar className="size-[clamp(8px,1.5cqw,12px)] shrink-0 rounded-[5px]" />
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-[0.26cqw] rounded-[10px] border border-border bg-background px-[0.5cqw] py-[0.28cqw]">
        {Array.from({ length: lines }, (_, index) => (
          <Line key={index} width={index === lines - 1 ? "58%" : "94%"} />
        ))}
      </div>
    </div>
  )
}

function SceneReady() {
  return (
    <div className="absolute inset-0 flex overflow-hidden">
      <aside className="ob-r-side flex w-[24%] shrink-0 flex-col justify-between overflow-hidden border-r border-border bg-sidebar px-[0.7cqw] py-[0.55cqw]">
        <div>
        <div className="bg-brand-gradient flex items-center justify-center gap-[0.3cqw] rounded-[8px] py-[0.42cqw] text-[clamp(5px,0.82cqw,7.5px)] leading-none font-semibold whitespace-nowrap text-white">
          <Plus className="size-[clamp(7px,1.15cqw,10px)] shrink-0" />
          New Session
        </div>
        <p className="mt-[0.45cqw] truncate text-[clamp(4px,0.62cqw,6px)] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
          My Sessions
        </p>
        <div className="mt-[0.28cqw] space-y-[0.32cqw]">
          <div className="flex items-center gap-[0.35cqw]">
            <i className="size-[clamp(3px,0.5cqw,4.5px)] shrink-0 rounded-full bg-foreground/25" />
            <Line width="70%" />
          </div>
          <div className="flex items-center gap-[0.35cqw]">
            <i className="bg-brand-gradient size-[clamp(3px,0.5cqw,4.5px)] shrink-0 rounded-full" />
            <Line width="86%" />
          </div>
        </div>
        </div>

        <div>
        <p className="truncate text-[clamp(4px,0.62cqw,6px)] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
          Task Tracker
        </p>
        <div className="mt-[0.28cqw] rounded-[10px] border border-border bg-card px-[0.5cqw] py-[0.32cqw]">
          <div className="flex items-center justify-between gap-[0.3cqw]">
            <span className="truncate text-[clamp(4px,0.68cqw,6.5px)] font-medium text-muted-foreground">Session progress</span>
            <span className="shrink-0 text-[clamp(4px,0.68cqw,6.5px)] font-semibold text-primary tabular-nums">78%</span>
          </div>
          <div className="mt-[0.28cqw] h-[clamp(3px,0.5cqw,4.5px)] overflow-hidden rounded-full bg-secondary">
            <div className="bg-brand-gradient h-full w-[78%] rounded-full" />
          </div>
        </div>
        <div className="mt-[0.35cqw] flex flex-nowrap items-center gap-x-[0.35cqw] text-[clamp(3.5px,0.5cqw,5.5px)] leading-none text-muted-foreground">
          <span className="inline-flex items-center gap-[0.18cqw]"><i className="size-[clamp(3px,0.42cqw,4.5px)] shrink-0 rounded-full bg-emerald-500" />Done</span>
          <span className="inline-flex items-center gap-[0.18cqw]"><i className="size-[clamp(3px,0.42cqw,4.5px)] shrink-0 rounded-full bg-red-500" />Review</span>
          <span className="inline-flex items-center gap-[0.18cqw]"><i className="size-[clamp(3px,0.42cqw,4.5px)] shrink-0 rounded-full bg-muted-foreground/55" />Skip</span>
        </div>

        <article className="mt-[0.4cqw] shrink-0 overflow-hidden rounded-[12px] border border-border bg-card px-[0.45cqw] py-[0.35cqw]">
          <div className="flex items-center justify-between gap-[0.3cqw]">
            <span className="truncate text-[clamp(5px,0.85cqw,7.5px)] leading-none font-semibold">Chapter 24</span>
            <span className="shrink-0 text-[clamp(3.5px,0.58cqw,5.5px)] text-muted-foreground tabular-nums">7/10</span>
          </div>
          <div className="mt-[0.35cqw] grid grid-cols-5 gap-[0.22cqw]">
            {READY_CHIPS.map((chip) => (
              <span
                key={chip.label}
                className={`grid aspect-[1.35] place-items-center rounded-[3px] text-[clamp(3.5px,0.52cqw,5.5px)] leading-none font-semibold tabular-nums ${CHIP_TONE[chip.tone]}`}
              >
                {chip.label}
              </span>
            ))}
          </div>
        </article>
        </div>

        <div>
        <p className="truncate text-[clamp(3.5px,0.55cqw,5.5px)] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
          Personal Database · Memory Box
        </p>
        <div className="mt-[0.28cqw] grid grid-cols-2 gap-[0.35cqw]">
          <article className="flex aspect-square min-w-0 flex-col justify-center overflow-hidden rounded-[12px] border border-border bg-card px-[0.4cqw]">
            <span
              className="grid size-[clamp(12px,2.4cqw,16px)] place-items-center rounded-[6px] text-white"
              style={{ backgroundColor: "var(--brand-red)" }}
            >
              <FunctionSquare className="size-[55%]" />
            </span>
            <span className="mt-[0.22cqw] truncate text-[clamp(4px,0.65cqw,6.5px)] leading-none font-semibold">Formulas</span>
            <span className="mt-[0.16cqw] truncate text-[clamp(3.5px,0.52cqw,5.5px)] leading-none text-muted-foreground">6 items</span>
            <span className="mt-[0.28cqw] block"><Line width="78%" /></span>
          </article>
          <article className="flex aspect-square min-w-0 flex-col justify-center overflow-hidden rounded-[12px] border border-border bg-card px-[0.4cqw]">
            <span
              className="grid size-[clamp(12px,2.4cqw,16px)] place-items-center rounded-[6px] text-white"
              style={{ backgroundColor: "var(--brand-red)" }}
            >
              <BookMarked className="size-[55%]" />
            </span>
            <span className="mt-[0.22cqw] truncate text-[clamp(4px,0.65cqw,6.5px)] leading-none font-semibold">Questions</span>
            <span className="mt-[0.16cqw] truncate text-[clamp(3.5px,0.52cqw,5.5px)] leading-none text-muted-foreground">3 items</span>
            <span className="mt-[0.28cqw] block"><Line width="64%" /></span>
          </article>
        </div>
        </div>
      </aside>

      <div className="ob-r-desk ob-dots flex min-w-0 w-[48%] gap-[0.55cqw] overflow-hidden p-[0.6cqw]">
        <div className="flex min-w-0 flex-1 flex-col gap-[0.45cqw]">
          <ReadyCard lines={["90%", "64%"]} diagram="slit" />
          <ReadyCard lines={["84%", "52%"]} formula="d sin θ" />
          <ReadyCard lines={["78%"]} formula="Δφ" />
          <ReadyCard lines={["88%", "70%", "46%"]} />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-[0.45cqw]">
          <ReadyCard lines={["86%", "58%"]} diagram="gauss" />
          <ReadyCard lines={["80%", "48%"]} formula="Φ = Q/ε" purple />
          <ReadyCard lines={["74%"]} formula="Φ = 0" />
          <ReadyCard lines={["92%", "66%", "40%"]} />
        </div>
      </div>

      <aside className="ob-r-chat flex w-[28%] min-w-0 flex-col overflow-hidden border-l border-border bg-card">
        <div className="flex items-center gap-[0.4cqw] border-b border-border px-[0.65cqw] py-[0.4cqw]">
          <TutorAvatar className="ob-r-avatar size-[clamp(11px,2cqw,15px)] shrink-0 rounded-[6px]" />
          <span className="min-w-0 flex-1 truncate text-[clamp(5.5px,0.95cqw,8.5px)] font-semibold">Delvin</span>
          <span className="flex shrink-0 items-center rounded-full border border-border bg-secondary p-px">
            <span className="bg-brand-gradient rounded-full px-[0.4cqw] py-[0.12cqw] text-[clamp(3.5px,0.55cqw,5.5px)] leading-none font-semibold whitespace-nowrap text-white">
              Detailed
            </span>
            <span className="px-[0.35cqw] py-[0.12cqw] text-[clamp(3.5px,0.55cqw,5.5px)] leading-none font-medium whitespace-nowrap text-muted-foreground">
              Socratic
            </span>
          </span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col justify-between overflow-hidden px-[0.6cqw] py-[0.4cqw]">
          <ReadyUser text="Solve the problem" file="screenshot.png" />
          <ReadyReply lines={2} />
          <ReadyUser text="Add these questions" file="Serway BOOK.pdf" />
          <ReadyReply lines={3} />
          <ReadyUser text="Extract question 11" file="Serway BOOK.pdf" />
          <ReadyReply lines={2} />
        </div>
        <div className="px-[0.6cqw] pb-[0.5cqw]">
          <div className="flex items-center gap-[0.35cqw] rounded-[10px] border border-border bg-background p-[0.32cqw]">
            <span className="grid size-[clamp(11px,2.1cqw,16px)] shrink-0 place-items-center rounded-[6px] bg-secondary text-muted-foreground">
              <Plus className="size-[58%]" />
            </span>
            <span className="min-w-0 flex-1 truncate text-[clamp(4.5px,0.75cqw,7px)] leading-none text-muted-foreground">
              Ask Delvin
            </span>
            <span className="bg-brand-gradient grid size-[clamp(11px,2.1cqw,16px)] shrink-0 place-items-center rounded-full text-white">
              <ArrowUp className="size-[58%]" />
            </span>
          </div>
        </div>
      </aside>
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
