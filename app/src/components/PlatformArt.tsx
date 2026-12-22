// Original library illustrations on a shared 128 × 76 canvas.
import type { JSX } from 'preact';
import { isPlatform, type Platform } from '../lib/platforms';

const ink = '#171e31';
const silver = '#c6cfdf';
const slate = '#546481';
const blue = '#7d9eea';
const lavender = '#9b9bea';
const red = '#ff6e76';

function Screen({ x, y, width, height, tint = '#395d89' }: {
  x: number; y: number; width: number; height: number; tint?: string;
}) {
  return (
    <svg x={x} y={y} width={width} height={height} viewBox="0 0 100 100" preserveAspectRatio="none">
      <rect width="100" height="100" rx="5" fill={tint} />
      <path d="M5 0H69L22 100H5Q0 100 0 95V5Q0 0 5 0Z" fill="#fff" opacity=".14" />
      <path d="M6 92H94" stroke="#fff" stroke-width="2" opacity=".12" />
    </svg>
  );
}

function Dpad({ x, y, color = ink }: { x: number; y: number; color?: string }) {
  return <path transform={`translate(${x} ${y})`} d="M-2-6h4v4h4v4H2v4h-4V2h-4v-4h4Z" fill={color} />;
}

function Buttons({ x, y, color = ink }: { x: number; y: number; color?: string }) {
  return <path transform={`translate(${x} ${y})`} d="M0-5h.01M5 0h.01M0 5h.01M-5 0h.01" stroke={color} stroke-width="3.2" stroke-linecap="round" />;
}

const art: Record<Platform, JSX.Element> = {
  pc: <>
    <path d="M53 52h12l3 10h9v4H41v-4h9Z" fill={slate} />
    <rect x="20" y="11" width="78" height="44" rx="6" fill={silver} />
    <rect x="23" y="14" width="72" height="37" rx="3" fill={ink} />
    <Screen x={26} y={17} width={66} height={31} tint="#396d91" />
    <rect x="102" y="27" width="14" height="39" rx="3" fill={slate} />
    <path d="M106 33h6m-6 4h6" stroke={ink} stroke-width="2" stroke-linecap="round" />
    <circle cx="109" cy="59" r="2" fill="#89e2da" />
  </>,
  switch: <>
    <rect x="25" y="16" width="78" height="46" rx="4" fill={ink} stroke={slate} stroke-width="2" />
    <Screen x={32} y={21} width={64} height={36} />
    <path d="M20 15h10v48H20A11 11 0 0 1 9 52V26a11 11 0 0 1 11-11Z" fill="#40cee4" />
    <path d="M98 15h10a11 11 0 0 1 11 11v26a11 11 0 0 1-11 11H98Z" fill={red} />
    <circle cx="20" cy="30" r="5" fill={ink} />
    <circle cx="108" cy="46" r="5" fill={ink} />
    <Buttons x={20} y={46} />
    <Buttons x={108} y={30} />
    <path d="M23 21h4m74 0h4m-2-2v4" stroke={ink} stroke-width="1.5" />
  </>,
  'switch-2': <>
    <rect x="7" y="13" width="114" height="50" rx="14" fill="#414d67" />
    <path d="M25 13h78v50H25Z" fill={ink} stroke={slate} stroke-width="1.5" />
    <Screen x={28} y={17} width={72} height={41} tint="#465e8c" />
    <path d="M24.5 14v48" stroke="#76c9fa" stroke-width="1.6" />
    <path d="M103.5 14v48" stroke="#ff907c" stroke-width="1.6" />
    <circle cx="16" cy="28" r="5" fill={ink} stroke="#76c9fa" stroke-width="1.6" />
    <circle cx="112" cy="43" r="5" fill={ink} stroke="#ff907c" stroke-width="1.6" />
    <Buttons x={16} y={43} color={ink} />
    <Buttons x={112} y={28} color={ink} />
    <path d="M18 18h3m86 0h3m-1.5-1.5v3m-90 35h.01m91 0h.01m-3 4h.01" stroke={ink} stroke-width="1.6" stroke-linecap="round" />
  </>,
  '3ds': <>
    <rect x="25" y="4" width="78" height="33" rx="5" fill="#2f93b5" />
    <rect x="27" y="6" width="74" height="29" rx="4" fill={ink} />
    <Screen x={41} y={9} width={46} height={24} tint="#6b5d9e" />
    <path d="M32 21h.01m3 0h.01m58 0h.01m3 0h.01" stroke={slate} stroke-width="1.6" stroke-linecap="round" />
    <rect x="25" y="38" width="78" height="33" rx="5" fill="#45b5d6" />
    <path d="M31 37.5h66" stroke="#236f8b" stroke-width="3" stroke-linecap="round" />
    <rect x="46" y="41" width="36" height="28" rx="2" fill={ink} />
    <Screen x={49} y={42} width={30} height={22} tint="#6b5d9e" />
    <path d="M52 66.5h5m4.5 0h5m4.5 0h5" stroke={silver} stroke-width="1.4" stroke-linecap="round" />
    <circle cx="35.5" cy="47" r="4.5" fill={silver} stroke="#236f8b" />
    <Dpad x={35.5} y={60} />
    <Buttons x={92} y={51} />
  </>,
  nds: <>
    <rect x="25" y="4" width="78" height="33" rx="5" fill={silver} />
    <rect x="45" y="7" width="38" height="27" rx="2" fill={ink} />
    <Screen x={48} y={9} width={32} height={23} />
    <path d="M32 19h.01m4 0h.01m-4 4h.01m4 0h.01m52-4h.01m4 0h.01m-4 4h.01m4 0h.01" stroke={slate} stroke-width="2" stroke-linecap="round" />
    <rect x="25" y="38" width="78" height="33" rx="5" fill={silver} />
    <path d="M31 37.5h66" stroke={slate} stroke-width="3" stroke-linecap="round" />
    <rect x="45" y="41" width="38" height="27" rx="2" fill={ink} />
    <Screen x={48} y={43} width={32} height={23} />
    <Dpad x={35} y={52} />
    <Buttons x={93} y={51} />
    <path d="M88 62h.01m0 4h.01" stroke={ink} stroke-width="2" stroke-linecap="round" />
  </>,
  gba: <>
    <path d="M17 27q2-9 12-10l8-1v8L18 32Zm94 0q-2-9-12-10l-8-1v8l19 8Z" fill={silver} />
    <path d="M36 16q28-4 56 0 6 5 14 7 9 3 9 14 0 12-6 19-4 6-13 6-32 4-64 0-9 0-13-6-6-7-6-19 0-11 9-14 8-2 14-7Z" fill="#7668cf" />
    <path d="M38 17.5q26-3 52 0" fill="none" stroke="#a9a0f0" stroke-width="1.6" stroke-linecap="round" />
    <rect x="38" y="20" width="52" height="39" rx="5" fill={ink} />
    <Screen x={42} y={23} width={44} height={29} tint="#585e9e" />
    <path d="M54 55.5h20" stroke={slate} stroke-width="1.4" stroke-linecap="round" />
    <Dpad x={26} y={35} color={silver} />
    <circle cx="97" cy="38" r="3.4" fill={silver} />
    <circle cx="106" cy="34" r="3.4" fill={silver} />
    <path d="M31 46h.01m0 5h.01" stroke={silver} stroke-width="2.6" stroke-linecap="round" />
    <path d="m95 51 9-2m-9 5 8-2m-8 5 6-1.5" stroke="#443a8c" stroke-width="1.4" stroke-linecap="round" />
  </>,
  gbc: <>
    <path d="M49 4h30q5 0 5 5v54q0 3-4 5-16 5-32 0-4-2-4-5V9q0-5 5-5Z" fill="#a487e6" />
    <path d="M57 4h14v2H57Z" fill="#592861" />
    <path d="M50 9h28q3 0 3 3v23q0 3-3 4-14 3-28 0-3-1-3-4V12q0-3 3-3Z" fill={ink} />
    <Screen x={52} y={12} width={24} height={21} tint="#638658" />
    <path d="M60 36.5h8" stroke={silver} stroke-width="1.2" stroke-linecap="round" />
    <Dpad x={53} y={49} />
    <circle cx="70" cy="51" r="3" fill={ink} />
    <circle cx="78" cy="48" r="3" fill={ink} />
    <path d="M57 60h4m4 0h4" stroke={ink} stroke-width="1.8" stroke-linecap="round" />
    <path d="M75 59h.01m3 0h.01m-4.5 3h.01m3 0h.01m3 0h.01m-4.5 3h.01m3 0h.01" stroke="#592861" stroke-width="1.5" stroke-linecap="round" />
  </>,
  psp: <>
    <rect x="12" y="16" width="104" height="47" rx="18" fill={slate} />
    <rect x="13" y="17" width="102" height="43" rx="17" fill={ink} />
    <Screen x={33} y={21} width={62} height={34} tint="#425e9a" />
    <Dpad x={24} y={34} color={silver} />
    <circle cx="24" cy="48" r="4" fill={slate} />
    <Buttons x={104} y={34} color={silver} />
    <path d="M37 59h5m5 0h5m29 0h5m5 0h5" stroke={silver} stroke-linecap="round" />
  </>,
  vita: <>
    <rect x="9" y="14" width="110" height="50" rx="24" fill={silver} />
    <rect x="11" y="15.5" width="106" height="47" rx="23" fill="#253450" />
    <Screen x={32} y={20} width={64} height={37} tint="#386e89" />
    <Dpad x={21.5} y={31} color={silver} />
    <Buttons x={106.5} y={31} color={silver} />
    <circle cx="25" cy="45" r="4.6" fill={ink} stroke={slate} stroke-width="1.6" />
    <circle cx="103" cy="45" r="4.6" fill={ink} stroke={slate} stroke-width="1.6" />
    <path d="M27 55h.01m73 0h.01m3-1h.01" stroke={slate} stroke-width="2" stroke-linecap="round" />
  </>,
  ps1: <>
    <path d="M26 15h76l12 33H14Z" fill={silver} />
    <path d="M14 48h100v15q0 2-2 2H16q-2 0-2-2Z" fill="#8c9bb4" />
    <ellipse cx="64" cy="31" rx="29" ry="14" fill="#b3bed2" stroke="#73829f" stroke-width="1.4" />
    <path d="M57 33q7 4 14 0" fill="none" stroke="#4fb8a8" stroke-width="1.8" stroke-linecap="round" />
    <path d="M63 33v-7q5 0 4 4" fill="none" stroke={red} stroke-width="1.8" stroke-linecap="round" />
    <ellipse cx="26" cy="41" rx="6" ry="3.5" fill="#a2aec5" stroke="#73829f" />
    <ellipse cx="102" cy="41" rx="6" ry="3.5" fill="#a2aec5" stroke="#73829f" />
    <path d="M44 52h16m8 0h16" stroke={slate} stroke-width="2" stroke-linecap="round" />
    <rect x="43" y="55" width="18" height="7" rx="2" fill={ink} />
    <rect x="67" y="55" width="18" height="7" rx="2" fill={ink} />
  </>,
  ps2: <>
    <path d="m40 58 34 7 24-6v6l-24 7-34-8Z" fill="#3f6fe0" />
    <path d="m35 9 37-5v64l-37-7Z" fill="#313c59" />
    <path d="m72 4 14 4v56l-14 4Z" fill="#495a7b" />
    <path d="m86 15 9 2.5v43L86 64Z" fill="#26304a" />
    <path d="M75.5 6v60m3.5-59v58m3.5-57v56" stroke={ink} stroke-width="1.3" />
    <path d="M88.5 18v43m3-42v41" stroke={slate} />
    <path d="M42 37v-7h6v3.5h-6m15-4.5h-6v4h5v4h-6m10-8h6v4h-6v4h6" fill="none" stroke="#6f9bff" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
  </>,
  ps3: <>
    <path d="m38 9 34-5 18 4.5-18-3.5Z" fill="#7889a9" />
    <path d="m38 9 34-4v64l-34-5q-7-27 0-55Z" fill="#303c56" />
    <path d="m40 11 12-1.5q-7 27 0 55L40 63q-6-26 0-52Z" fill="#fff" opacity=".1" />
    <path d="m72 5 4 .5v63l-4 .5Z" fill={silver} />
    <path d="m76 5.5 14 3V37l5 1v26l-19 4.5Z" fill="#485773" />
    <path d="M82 13v20" stroke={ink} stroke-width="2.2" stroke-linecap="round" />
    <path d="M82 46v5m0 4v5m6-14v5m0 4v5" stroke={ink} stroke-width="2.2" />
    <circle cx="74" cy="30" r="1.2" fill={red} />
    <path d="M45 37h20" stroke={silver} stroke-width="1.4" stroke-dasharray="1.5 1" />
  </>,
  ps4: <>
    <path d="M30 18h76l10 24H12Z" fill="#566886" />
    <path d="M30 18h26l-8 24H12Z" fill="#303c56" />
    <path d="M34 20h8L26 40h-9Z" fill="#fff" opacity=".1" />
    <path d="m56 18-8 24" stroke="#89b5fa" stroke-width="1.8" />
    <path d="M12 42h104l-3 9H15Z" fill="#414d67" />
    <path d="M17 51h94v3H17Z" fill={ink} />
    <path d="M16 54h96l-6 10H22Z" fill="#354360" />
    <path d="M22 52.5h22m8 0h5m4 0h5" stroke={silver} stroke-width="1.2" />
    <path d="M94 59h8" stroke={silver} stroke-width="1.6" stroke-linecap="round" />
  </>,
  xbox: <>
    <path d="M28 15h72l14 30H14Z" fill="#4b5a75" />
    <path d="M28 15h11l25 11 25-11h11l3 6-27 9 33 10 5 5H95L64 35 33 45H14l5-5 33-10-27-9Z" fill="#2b364f" />
    <path d="M14 45h100l-3 19H17Z" fill="#34425d" />
    <path d="M14 45h100" stroke="#65758f" stroke-width="1.2" />
    <ellipse cx="64" cy="30" rx="11" ry="6.5" fill="#8bcf5c" stroke="#1d2a35" stroke-width="2" />
    <path d="M23 50h30" stroke={ink} stroke-width="2.4" stroke-linecap="round" />
    <path d="M58 47h12v15H58Z" fill="#4b5a75" />
    <circle cx="64" cy="51" r="1.8" fill={silver} />
    <circle cx="64" cy="57" r="2.4" fill={silver} />
    <path d="M28 58h5m7 0h5m38 0h5m7 0h5" stroke={ink} stroke-width="5" stroke-linecap="round" />
  </>,
  'xbox-360': <>
    <path d="m55 13 11-8 24-2 6 8-31 4Z" fill="#7f8da6" />
    <path d="m68 8 17-1.5" stroke={silver} stroke-width="2.5" stroke-linecap="round" />
    <path d="m38 12 25 3q-5 27 0 55l-25-6q5-26 0-52Z" fill="#dce3ee" />
    <path d="m63 15 33-5q-4 27 0 53l-33 7q-5-28 0-55Z" fill="#b3c0d4" />
    <path d="m69 18 22-3.5m-22 7L91 18" stroke="#8b9bb4" stroke-width="1.5" stroke-dasharray="1.5 1.5" />
    <path d="M55 20q-2 11-2 24" fill="none" stroke="#7f8da6" stroke-width="4.5" stroke-linecap="round" />
    <path d="M55 21q-2 11-2 22" fill="none" stroke={ink} stroke-width="1.4" stroke-linecap="round" />
    <path d="M45 21v5" stroke={ink} stroke-width="2.6" stroke-linecap="round" />
    <circle cx="50" cy="54" r="4.5" fill={silver} stroke="#8b9bb4" stroke-width="1.6" />
    <path d="M50 49.5a4.5 4.5 0 0 0-4.5 4.5" fill="none" stroke="#6cc243" stroke-width="2" />
  </>,
  gc: <>
    <path d="M60 17V9q0-4 5-4h22q5 0 5 4v12" fill="none" stroke={slate} stroke-width="4" />
    <path d="m29 27 17-13h41l15 13v29L86 70H29Z" fill="#5a4e9c" />
    <path d="M29 27h57v43H29Z" fill="#7d6bcb" />
    <path d="m29 27 17-13h41l15 13-16 1Z" fill="#9b8be0" />
    <path d="M86 28V70" stroke="#5a4e9c" />
    <ellipse cx="66" cy="20.5" rx="18" ry="5" fill="#8878d6" stroke="#5a4e9c" />
    <ellipse cx="66" cy="20.5" rx="10" ry="2.8" fill={ink} />
    <path d="M91 40v14m3-16v14m3-16v14" stroke={ink} stroke-width="1.4" />
    <rect x="34" y="36" width="47" height="26" rx="4" fill={silver} />
    <path d="M41 45h.01m11 0h.01m11 0h.01m11 0h.01" stroke={ink} stroke-width="7" stroke-linecap="round" />
    <path d="M40 56h14m7 0h14" stroke={slate} stroke-width="3" stroke-linecap="round" />
  </>,
  wii: <>
    <path d="m31 54 21 5 35-6v10l-34 8-22-7Z" fill="#8290aa" />
    <path d="m31 54 21 5v12l-21-7Z" fill={slate} />
    <path d="m35 9 16-3 33 3v46l-32 6-17-4Z" fill={silver} />
    <path d="m35 9 17 2v50l-17-4Z" fill="#e6ebf4" />
    <path d="m35 9 16-3 33 3-32 2Z" fill="#f3f6fb" />
    <path d="M44.5 17v27" stroke="#61d9fb" stroke-width="4" stroke-linecap="round" />
    <path d="M44.5 17v27" stroke={ink} stroke-width="2" stroke-linecap="round" />
    <path d="M39 16h.01m0 32h.01" stroke={slate} stroke-width="1.8" stroke-linecap="round" />
    <rect x="90" y="13" width="14" height="55" rx="4" fill="#e6ebf4" />
    <path d="M97 18v7m-3.5-3.5h7" stroke={slate} stroke-width="2" />
    <circle cx="97" cy="31" r="2.6" fill="none" stroke={slate} stroke-width="1.2" />
    <path d="M93.5 39h.01m3.5 0h.01m3.5 0h.01M97 55h.01m0 5h.01" stroke={slate} stroke-width="1.9" stroke-linecap="round" />
    <path d="M95 44h4m-4 2.5h4m-4 2.5h4" stroke="#a9b7cc" />
  </>,
  wiiu: <>
    <path d="m76 38 34-4 13 9-38 5Z" fill="#65758f" />
    <path d="m85 48 38-5v14l-38 8Z" fill={slate} />
    <path d="m94 52 21-3" stroke={ink} stroke-width="2" stroke-linecap="round" />
    <path d="M118 48.5v.01m0 5v.01" stroke="#61d9fb" stroke-width="2" stroke-linecap="round" />
    <rect x="5" y="15" width="92" height="50" rx="12" fill="#5a6a8a" />
    <rect x="7" y="17" width="88" height="46" rx="10" fill={ink} />
    <Screen x={26} y={23} width={50} height={30} />
    <path d="M47 19.5h8" stroke={slate} stroke-width="1.8" stroke-linecap="round" />
    <circle cx="16.5" cy="28" r="4" fill={silver} />
    <circle cx="85.5" cy="28" r="4" fill={silver} />
    <Dpad x={16.5} y={42} color={silver} />
    <Buttons x={85.5} y={42} color={silver} />
    <circle cx="51" cy="58" r="2" fill="none" stroke={silver} stroke-width="1.2" />
    <path d="M83 52h.01m0 4h.01" stroke={silver} stroke-width="1.6" stroke-linecap="round" />
  </>,
  n64: <>
    <path d="M28 21q2-6 9-6h54q7 0 9 6l14 27q3 10-4 17-13 4-24 0-3-6-8-7-14-3-28 0-5 1-8 7-11 4-24 0-7-7-4-17Z" fill="#3c4a66" />
    <path d="M28 21q2-6 9-6h54q7 0 9 6l12 24q-10 3-20 0-28-6-56 0-10 3-20 0Z" fill="#65738e" />
    <rect x="41" y="18" width="46" height="9" rx="4" fill="#8290aa" />
    <path d="M46 22.5h36" stroke={ink} stroke-width="3.5" stroke-linecap="round" />
    <path d="M52 30h24l2 9H50Z" fill={slate} stroke="#3c4a66" />
    <path d="M35 32v5m58-5v5" stroke={ink} stroke-width="4" stroke-linecap="round" />
    <path d="M27 54h.01m21-3h.01m32 0h.01m21 3h.01" stroke={silver} stroke-width="8.5" stroke-linecap="round" />
    <path d="M27 54h.01m21-3h.01m32 0h.01m21 3h.01" stroke={ink} stroke-width="5.5" stroke-linecap="round" />
    <circle cx="64" cy="50" r="1.7" fill={red} />
  </>,
  snes: <>
    <path d="M28 14h72l12 31H16Z" fill={silver} />
    <path d="M16 45h96v17q0 3-3 3H19q-3 0-3-3Z" fill="#9aa8c0" />
    <path d="M40 14h48l5 31H35Z" fill="#dde3ee" />
    <path d="M46 20h36l1 6H45Z" fill="#8c9bb4" />
    <path d="M49 23h30" stroke={ink} stroke-width="2.6" stroke-linecap="round" />
    <path d="M40 32h16v8H38.5Zm32 0h16l1.5 8H72Z" fill="#7c63cc" />
    <path d="M58 32h12v8H58Z" fill="#9aa8c0" />
    <path d="M16 53h96" stroke="#7f8da6" />
    <rect x="28" y="55" width="21" height="7" rx="3" fill={ink} />
    <rect x="55" y="55" width="21" height="7" rx="3" fill={ink} />
    <path d="M32 58.5h13m14 0h13" stroke={silver} stroke-width="1.6" stroke-dasharray="1.5 1.5" />
    <rect x="86" y="56" width="19" height="5" rx="1" fill={slate} />
    <circle cx="64" cy="49" r="1.3" fill={red} />
  </>,
  dreamcast: <>
    <path d="M29 14h70q3 0 4 3l11 31H14l11-31q1-3 4-3Z" fill="#e6ebf4" />
    <path d="M14 48h100v11q0 6-6 6H20q-6 0-6-6Z" fill="#a9b7cc" />
    <ellipse cx="64" cy="30" rx="31" ry="14" fill="#d6ddeb" stroke="#8b9bb5" stroke-width="1.4" />
    <path d="M58 41h12l-6 6Z" fill="#f99960" />
    <path d="M64 29.5q2-1 2 .5t-3 1.5-4-2 5-4 7 4-7 5" fill="none" stroke="#f0703c" stroke-width="1.5" stroke-linecap="round" />
    <ellipse cx="27" cy="41" rx="5" ry="3" fill={silver} stroke="#8b9bb5" />
    <ellipse cx="101" cy="41" rx="5" ry="3" fill={silver} stroke="#8b9bb5" />
    <path d="M34 56h.01m20 0h.01m20 0h.01m20 0h.01" stroke={slate} stroke-width="10" stroke-linecap="round" />
    <path d="M32 56h4m16 0h4m16 0h4m16 0h4" stroke={ink} stroke-width="4" stroke-linecap="round" />
  </>,
  saturn: <>
    <path d="M30 14h68q4 0 6 4l11 28H13l11-28q2-4 6-4Z" fill={slate} />
    <path d="M13 46h102v11q0 7-7 7H20q-7 0-7-7Z" fill="#34415c" />
    <path d="M39 16h50l7 24q-32 6-64 0Z" fill="#65758f" stroke="#34415c" stroke-width="1.2" />
    <ellipse cx="64" cy="28" rx="20" ry="8" fill={slate} stroke="#8b9bb4" />
    <path d="M57 28h14" stroke={silver} stroke-width="1.8" stroke-linecap="round" />
    <ellipse cx="24" cy="40" rx="4.5" ry="2.6" fill="#8b9bb4" />
    <ellipse cx="104" cy="40" rx="4.5" ry="2.6" fill="#8b9bb4" />
    <path d="M13 47h102" stroke="#7888a5" />
    <rect x="37" y="53" width="22" height="7" rx="2" fill={ink} stroke={slate} />
    <rect x="69" y="53" width="22" height="7" rx="2" fill={ink} stroke={slate} />
  </>,
  android: <>
    <rect x="43" y="4" width="42" height="66" rx="8" fill={slate} />
    <rect x="46" y="7" width="36" height="60" rx="6" fill={ink} />
    <Screen x={47} y={8} width={34} height={58} tint="#315968" />
    <circle cx="64" cy="12" r="1.5" fill={ink} />
    <path d="M52 44a12 12 0 0 1 24 0Z" fill="#91e5ae" />
    <path d="m56 30 3 4.5m13-4.5-3 4.5" stroke="#91e5ae" stroke-width="1.5" stroke-linecap="round" />
    <path d="M59 39.5h.01m10 0h.01" stroke={ink} stroke-width="2.2" stroke-linecap="round" />
    <path d="M58 63h12" stroke={silver} stroke-linecap="round" />
  </>,
  demo: <>
    <rect x="29" y="15" width="62" height="46" rx="6" fill={slate} />
    <rect x="36" y="20" width="63" height="46" rx="6" fill="#353e61" stroke={blue} stroke-width="2" />
    <path d="M36 30h63m-57-5h.01m5 0h.01m5 0h.01" stroke={blue} stroke-width="2" stroke-linecap="round" />
    <path d="M62 39v17l15-8.5Z" fill={lavender} stroke={lavender} stroke-width="2" stroke-linejoin="round" />
  </>,
};

const fallback = <>
  <path d="M40 23h48q12 0 16 12l7 16q5 14-8 15-5 0-12-7l-9-9H46l-9 9q-7 7-12 7-13-1-8-15l7-16q4-12 16-12Z" fill={slate} stroke={silver} stroke-width="2" />
  <Dpad x={39} y={38} color={silver} />
  <Buttons x={89} y={38} color={silver} />
</>;

export function PlatformArt({ slug }: { slug: string }) {
  return (
    <svg width="128" height="76" viewBox="0 0 128 76" aria-hidden="true" focusable="false">
      <ellipse cx="64" cy="68" rx="48" ry="5" fill="#000" opacity=".35" />
      {isPlatform(slug) ? art[slug] : fallback}
    </svg>
  );
}
