import { useState } from "react";
import cameraAngles from "../image/camera-angles.webp";
import logo from "../image/iecesmediamanager.png";

// Cut-out outlines in the pixels of the 1024x1024 logo, listed back to front.
// Redraw these if the logo image changes.
const PARTS = [
  { name: "backdrop", from: "scale(0.92)", delay: 5.45, outline: "0,0 1024,0 1024,735 868,735 830,643 195,623 150,740 0,740" },
  { name: "film-left", from: "translateX(-45%) rotate(-12deg)", delay: 5, outline: "70,540 90,510 150,475 255,440 262,460 235,480 235,630 205,640 150,745 100,725 68,660" },
  { name: "film-right", from: "translateX(45%) rotate(12deg)", delay: 5, outline: "870,495 905,500 945,530 960,580 952,690 900,738 865,738 830,645 850,600" },
  { name: "clapper", from: "translate(30%, -35%) rotate(25deg)", delay: 4.85, outline: "645,335 890,235 908,285 904,312 911,322 901,420 889,500 870,500 875,425 650,390" },
  { name: "laptop", from: "translateX(50%)", delay: 4.7, outline: "575,372 882,416 870,520 845,605 832,648 640,632 612,625 632,580 636,540 625,490 600,455 570,435" },
  { name: "seal", from: "translateY(-45%)", delay: 5.15, outline: "510,0 570,45 580,75 655,58 670,130 668,175 655,215 652,260 617,322 560,357 510,364 455,352 403,322 373,270 368,215 348,170 358,130 358,62 440,68 455,45" },
  { name: "mic", from: "translate(-35%, -25%) rotate(-30deg)", delay: 4.55, outline: "203,330 213,288 250,263 290,261 332,288 349,335 347,375 364,430 300,455 262,425 243,400 216,375" },
  { name: "emblem", from: "translateY(45%)", delay: 5.55, outline: "52,770 125,733 150,740 135,815 120,838 148,870 148,930 235,868 370,838 512,826 650,838 790,866 878,930 882,870 915,838 893,812 868,735 973,770 922,850 884,938 700,938 600,982 510,1005 420,982 330,938 143,938 103,850" },
  { name: "title", from: "scale(1.6)", delay: 6.15, outline: "195,623 830,643 868,735 893,812 925,838 886,870 884,938 790,874 650,844 512,831 370,844 235,876 143,938 143,870 105,838 130,820 150,740" },
  { name: "camera", from: "none", delay: 4.25, outline: "232,630 232,470 245,452 285,448 300,440 335,428 358,420 362,385 385,360 412,345 445,340 480,343 490,360 524,373 542,405 540,440 582,455 617,495 632,550 620,600 592,634 560,647 500,647 455,630" },
].map(({ outline, ...part }) => ({
  ...part,
  clipPath: `polygon(${outline
    .split(" ")
    .map((point) => point.split(",").map((n) => `${(n / 10.24).toFixed(2)}%`).join(" "))
    .join(", ")})`,
}));

/**
 * Looping login logo: a camera shoots from four angles, the other parts fly in,
 * the finished logo holds for 5s, then it starts over. Timing lives in index.css.
 */
export default function AnimatedLogo() {
  const [cycle, setCycle] = useState(0);

  return (
    <div
      key={cycle} // remounting restarts every animation
      className="animated-logo"
      onAnimationEnd={(e) => e.target === e.currentTarget && setCycle((n) => n + 1)}
    >
      <img src={logo} alt="IECES Media Manager" className="animated-logo-full drop-shadow-lg" />
      {PARTS.map(({ name, from, delay, clipPath }) => (
        <img
          key={name}
          src={logo}
          alt=""
          aria-hidden="true"
          className={`animated-logo-part animated-logo-${name}`}
          style={{ clipPath, "--from": from, animationDelay: `${delay}s` }}
        />
      ))}
      <div className="camera-tour" aria-hidden="true">
        <div className="camera-tour-frames" style={{ backgroundImage: `url(${cameraAngles})` }} />
        <div className="camera-tour-flash" />
      </div>
      <span className="animated-logo-shine" />
    </div>
  );
}
