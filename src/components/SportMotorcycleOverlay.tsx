import React, { useEffect, useRef, useState } from 'react';
import {
  clampMotoDpr,
  computeSportMotoPose,
  SPORT_MOTO_OPACITY,
  stepMotionSparks,
  stepSmokePuffs,
  type MotoMotionSpark,
  type MotoSmokePuff,
  type SportMotoPose,
} from '../utils/sportMotorcycle';

const REAR_AXLE_X = -52;
const FRONT_AXLE_X = 54;
const REAR_WHEEL_R = 23;
const FRONT_WHEEL_R = 21.5;

function drawAlloyWheel(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  angleRad: number,
  rimColor: string,
  rimSecondary: string,
  tireWidth: number
) {
  ctx.save();
  ctx.translate(cx, cy);

  // Subtle ambient rim halo on the dark asphalt
  const halo = ctx.createRadialGradient(0, 0, radius * 0.45, 0, 0, radius * 1.45);
  halo.addColorStop(0, `${rimColor}33`);
  halo.addColorStop(0.55, `${rimSecondary}18`);
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.45, 0, Math.PI * 2);
  ctx.fill();

  // Outer sculpted rubber tire with dark glossy sidewall sheen
  const tireGrad = ctx.createRadialGradient(-radius * 0.25, -radius * 0.25, radius * 0.55, 0, 0, radius);
  tireGrad.addColorStop(0, '#1e293b');
  tireGrad.addColorStop(0.6, '#0b101b');
  tireGrad.addColorStop(1, '#02040a');
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = tireGrad;
  ctx.fill();

  // Tire tread outer rim bevel
  ctx.beginPath();
  ctx.arc(0, 0, radius - 0.8, 0, Math.PI * 2);
  ctx.lineWidth = tireWidth;
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
  ctx.stroke();

  // Inner dark wheel barrel
  const rimR = radius - 6.2;
  ctx.beginPath();
  ctx.arc(0, 0, rimR, 0, Math.PI * 2);
  ctx.fillStyle = '#050811';
  ctx.fill();

  // Neon metallic rim reflection ring (dual cyan/purple)
  const rimGrad = ctx.createLinearGradient(-rimR, -rimR, rimR, rimR);
  rimGrad.addColorStop(0, rimColor);
  rimGrad.addColorStop(0.5, '#f8fafc');
  rimGrad.addColorStop(1, rimSecondary);
  ctx.beginPath();
  ctx.arc(0, 0, rimR, 0, Math.PI * 2);
  ctx.lineWidth = 2.1;
  ctx.strokeStyle = rimGrad;
  ctx.stroke();

  // Inner machined rim lip highlight
  ctx.beginPath();
  ctx.arc(0, 0, rimR - 2.1, 0, Math.PI * 2);
  ctx.lineWidth = 0.8;
  ctx.strokeStyle = `${rimColor}88`;
  ctx.stroke();

  // Spinning Y-split alloy spokes (5 twin pairs)
  ctx.save();
  ctx.rotate(angleRad);
  const spokeCount = 5;
  for (let i = 0; i < spokeCount; i++) {
    const base = (i * Math.PI * 2) / spokeCount;
    for (const spread of [-0.17, 0.17]) {
      const tip = base + spread;
      ctx.beginPath();
      ctx.moveTo(Math.cos(base) * 5.2, Math.sin(base) * 5.2);
      ctx.lineTo(Math.cos(tip) * (rimR - 1.2), Math.sin(tip) * (rimR - 1.2));
      ctx.lineWidth = 1.65;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(226, 232, 240, 0.72)' : `${rimColor}cc`;
      ctx.stroke();
    }
  }
  ctx.restore();

  // Floating drilled brake rotor disc
  const discR = radius * 0.44;
  ctx.beginPath();
  ctx.arc(0, 0, discR, 0, Math.PI * 2);
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = 'rgba(203, 213, 225, 0.58)';
  ctx.stroke();

  // Radial brake caliper
  ctx.fillStyle = '#fb923c';
  ctx.beginPath();
  ctx.roundRect(-discR - 2.5, -4, 4.8, 7.5, 1.5);
  ctx.fill();

  // Brushed hub axle bolt
  ctx.beginPath();
  ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = '#0f172a';
  ctx.fill();
  ctx.lineWidth = 1.3;
  ctx.strokeStyle = '#cbd5e1';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 1.8, 0, Math.PI * 2);
  ctx.fillStyle = '#f8fafc';
  ctx.fill();

  ctx.restore();
}

function drawSportMotorcycle(
  ctx: CanvasRenderingContext2D,
  pose: SportMotoPose
) {
  const { x, groundY, scale, wheelAngleRad, suspensionY, pitchRad, exhaustPulse } = pose;

  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(scale, scale);

  // Soft ground shadow + glowing neon lane reflection under tires
  const groundRefl = ctx.createRadialGradient(0, 2, 10, 0, 2, 92);
  groundRefl.addColorStop(0, 'rgba(56, 189, 248, 0.42)');
  groundRefl.addColorStop(0.5, 'rgba(192, 132, 252, 0.24)');
  groundRefl.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = groundRefl;
  ctx.beginPath();
  ctx.ellipse(0, 2, 92, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Contact patches right under rear & front tires
  ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
  ctx.beginPath();
  ctx.ellipse(REAR_AXLE_X, 1, 20, 3.2, 0, 0, Math.PI * 2);
  ctx.ellipse(FRONT_AXLE_X, 1, 17, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wheels stay planted on groundY
  drawAlloyWheel(
    ctx,
    REAR_AXLE_X,
    -REAR_WHEEL_R,
    REAR_WHEEL_R,
    wheelAngleRad,
    '#C084FC',
    '#38BDF8',
    2.4
  );
  drawAlloyWheel(
    ctx,
    FRONT_AXLE_X,
    -FRONT_WHEEL_R,
    FRONT_WHEEL_R,
    wheelAngleRad * 1.07,
    '#38BDF8',
    '#C084FC',
    2.0
  );

  // Sprung chassis assembly with subtle suspension breathing
  ctx.save();
  ctx.translate(0, suspensionY);
  ctx.rotate(pitchRad);

  // Volumetric front headlight beam cone cutting gently forward in soft cyan-white light
  const beamGrad = ctx.createLinearGradient(68, -46, 265, -34);
  beamGrad.addColorStop(0, 'rgba(224, 242, 254, 0.72)');
  beamGrad.addColorStop(0.28, 'rgba(56, 189, 248, 0.34)');
  beamGrad.addColorStop(0.68, 'rgba(192, 132, 252, 0.12)');
  beamGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(67, -46);
  ctx.lineTo(265, -78);
  ctx.lineTo(265, 2);
  ctx.lineTo(66, -37);
  ctx.closePath();
  ctx.fill();

  // Inner sharp high-beam core ray
  const coreBeam = ctx.createLinearGradient(68, -43, 195, -37);
  coreBeam.addColorStop(0, 'rgba(255, 255, 255, 0.75)');
  coreBeam.addColorStop(0.45, 'rgba(186, 230, 253, 0.28)');
  coreBeam.addColorStop(1, 'rgba(186, 230, 253, 0)');
  ctx.fillStyle = coreBeam;
  ctx.beginPath();
  ctx.moveTo(67, -44);
  ctx.lineTo(195, -53);
  ctx.lineTo(195, -24);
  ctx.lineTo(67, -40);
  ctx.closePath();
  ctx.fill();

  // Rear sculpted aluminum swingarm
  const swingGrad = ctx.createLinearGradient(REAR_AXLE_X, -22, -6, -30);
  swingGrad.addColorStop(0, '#475569');
  swingGrad.addColorStop(0.5, '#cbd5e1');
  swingGrad.addColorStop(1, '#334155');
  ctx.fillStyle = swingGrad;
  ctx.beginPath();
  ctx.moveTo(REAR_AXLE_X - 2, -26);
  ctx.lineTo(-10, -33);
  ctx.lineTo(-10, -23);
  ctx.lineTo(REAR_AXLE_X + 2, -19.5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(192, 132, 252, 0.45)';
  ctx.lineWidth = 0.85;
  ctx.stroke();

  // Rear monoshock spring peeking under tank/subframe
  ctx.strokeStyle = '#fb923c';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(-22, -31);
  ctx.lineTo(-16, -42);
  ctx.stroke();

  // Exposed dark engine crankcase & brushed metallic clutch cover
  const engineGrad = ctx.createLinearGradient(-16, -42, 22, -16);
  engineGrad.addColorStop(0, '#0f172a');
  engineGrad.addColorStop(0.55, '#334155');
  engineGrad.addColorStop(1, '#090d16');
  ctx.fillStyle = engineGrad;
  ctx.beginPath();
  ctx.moveTo(-16, -24);
  ctx.lineTo(-10, -40);
  ctx.lineTo(18, -38);
  ctx.lineTo(24, -21);
  ctx.lineTo(8, -14);
  ctx.lineTo(-11, -15);
  ctx.closePath();
  ctx.fill();
  // Clutch housing ring
  ctx.beginPath();
  ctx.arc(0, -23, 7.5, 0, Math.PI * 2);
  ctx.fillStyle = '#1e293b';
  ctx.fill();
  ctx.lineWidth = 1.1;
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.65)';
  ctx.stroke();

  // Swept titanium exhaust header & upswept rear muffler canister
  const pipeGrad = ctx.createLinearGradient(-56, -26, 16, -15);
  pipeGrad.addColorStop(0, '#f8fafc');
  pipeGrad.addColorStop(0.35, '#94a3b8');
  pipeGrad.addColorStop(0.75, '#475569');
  pipeGrad.addColorStop(1, '#fb923c');
  ctx.strokeStyle = pipeGrad;
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(15, -16);
  ctx.quadraticCurveTo(-8, -12, -26, -17);
  ctx.lineTo(-42, -22);
  ctx.stroke();

  // Muffler canister
  ctx.save();
  ctx.translate(-44, -24);
  ctx.rotate(-0.34);
  const canGrad = ctx.createLinearGradient(-22, -4, 4, 5);
  canGrad.addColorStop(0, '#0f172a');
  canGrad.addColorStop(0.45, '#cbd5e1');
  canGrad.addColorStop(1, '#1e293b');
  ctx.fillStyle = canGrad;
  ctx.beginPath();
  ctx.roundRect(-22, -4.5, 25, 8.5, 3);
  ctx.fill();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 0.8;
  ctx.stroke();
  // Subtle warm exhaust heat tip glint
  ctx.fillStyle = `rgba(251, 146, 60, ${(0.55 * exhaustPulse).toFixed(3)})`;
  ctx.beginPath();
  ctx.ellipse(-22, -0.2, 2.2, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Twin-spar aluminum perimeter frame connecting steering head to swingarm pivot
  const sparGrad = ctx.createLinearGradient(-12, -32, 35, -52);
  sparGrad.addColorStop(0, '#64748b');
  sparGrad.addColorStop(0.45, '#f1f5f9');
  sparGrad.addColorStop(1, '#94a3b8');
  ctx.strokeStyle = sparGrad;
  ctx.lineWidth = 5.2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-11, -30);
  ctx.lineTo(12, -43);
  ctx.lineTo(35, -50);
  ctx.stroke();

  // Inner dark frame relief slot for crisp 3D depth
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-4, -33);
  ctx.lineTo(25, -46);
  ctx.stroke();

  // Rear subframe struts
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-12, -36);
  ctx.lineTo(-50, -52);
  ctx.moveTo(-6, -34);
  ctx.lineTo(-34, -49);
  ctx.stroke();

  // Inverted USD front forks (gold/anodized upper stanchion + chrome lower tube)
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(FRONT_AXLE_X, -FRONT_WHEEL_R);
  ctx.lineTo(44, -40);
  ctx.stroke();

  const forkGold = ctx.createLinearGradient(35, -58, 46, -34);
  forkGold.addColorStop(0, '#fde68a');
  forkGold.addColorStop(0.48, '#f59e0b');
  forkGold.addColorStop(1, '#92400e');
  ctx.strokeStyle = forkGold;
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.moveTo(45, -36);
  ctx.lineTo(36, -57);
  ctx.stroke();

  // Sculpted front mudguard fender hugging tire arc
  const fenderGrad = ctx.createLinearGradient(38, -42, 66, -33);
  fenderGrad.addColorStop(0, '#0f172a');
  fenderGrad.addColorStop(0.5, '#38bdf8');
  fenderGrad.addColorStop(1, '#c084fc');
  ctx.fillStyle = fenderGrad;
  ctx.beginPath();
  ctx.arc(FRONT_AXLE_X, -FRONT_WHEEL_R, FRONT_WHEEL_R + 3.2, -Math.PI * 0.92, -Math.PI * 0.28);
  ctx.lineTo(FRONT_AXLE_X + 10, -FRONT_WHEEL_R - 14);
  ctx.arc(FRONT_AXLE_X, -FRONT_WHEEL_R, FRONT_WHEEL_R - 1.4, -Math.PI * 0.34, -Math.PI * 0.88, true);
  ctx.closePath();
  ctx.fill();

  // Muscular sculpted fuel tank (3D metallic-glass cyan -> purple gradient)
  const tankGrad = ctx.createLinearGradient(-14, -64, 34, -38);
  tankGrad.addColorStop(0, '#1e1b4b');
  tankGrad.addColorStop(0.32, '#7c3aed');
  tankGrad.addColorStop(0.68, '#0284c7');
  tankGrad.addColorStop(1, '#e0f2fe');
  ctx.fillStyle = tankGrad;
  ctx.beginPath();
  ctx.moveTo(-14, -44);
  ctx.quadraticCurveTo(-8, -58, 12, -62);
  ctx.quadraticCurveTo(27, -64, 36, -52);
  ctx.lineTo(29, -42);
  ctx.lineTo(-4, -39);
  ctx.closePath();
  ctx.fill();

  // Specular tank glass crease highlight
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-6, -51);
  ctx.quadraticCurveTo(10, -61, 29, -56);
  ctx.stroke();

  // Aggressive aerodynamic side fairing with ram-air intake vent
  const fairingGrad = ctx.createLinearGradient(12, -55, 68, -22);
  fairingGrad.addColorStop(0, '#c084fc');
  fairingGrad.addColorStop(0.45, '#0f172a');
  fairingGrad.addColorStop(0.8, '#38bdf8');
  fairingGrad.addColorStop(1, '#e0f2fe');
  ctx.fillStyle = fairingGrad;
  ctx.beginPath();
  ctx.moveTo(22, -46);
  ctx.lineTo(39, -55);
  ctx.lineTo(66, -48); // Nose upper brow
  ctx.quadraticCurveTo(72, -43, 66, -37); // Nose tip
  ctx.lineTo(44, -27);
  ctx.lineTo(24, -18); // Belly pan front
  ctx.lineTo(2, -17); // Belly pan rear
  ctx.lineTo(14, -36);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Glowing side fairing aerodynamic slash line
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(15, -38);
  ctx.lineTo(52, -45);
  ctx.lineTo(64, -41);
  ctx.stroke();

  // Deep intake duct accent
  ctx.fillStyle = '#030712';
  ctx.beginPath();
  ctx.moveTo(27, -39);
  ctx.lineTo(44, -41);
  ctx.lineTo(39, -31);
  ctx.lineTo(24, -32);
  ctx.closePath();
  ctx.fill();

  // Sculpted stepped sport seat (rider + pillion)
  ctx.fillStyle = '#090d16';
  ctx.strokeStyle = 'rgba(192, 132, 252, 0.5)';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(-40, -48);
  ctx.lineTo(-14, -44);
  ctx.lineTo(-10, -40);
  ctx.lineTo(-34, -42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Upswept sharp racing tail cowl
  const tailGrad = ctx.createLinearGradient(-72, -59, -24, -40);
  tailGrad.addColorStop(0, '#c084fc');
  tailGrad.addColorStop(0.55, '#3b0764');
  tailGrad.addColorStop(1, '#38bdf8');
  ctx.fillStyle = tailGrad;
  ctx.beginPath();
  ctx.moveTo(-71, -56); // Sharp tail tip
  ctx.lineTo(-42, -52); // Pillion cowl
  ctx.lineTo(-34, -43);
  ctx.lineTo(-18, -42);
  ctx.lineTo(-44, -43);
  ctx.lineTo(-65, -49);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.65)';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Crisp LED tail light glow (warm coral/orange blade)
  ctx.fillStyle = '#fb923c';
  ctx.beginPath();
  ctx.roundRect(-72.5, -55, 5, 3.2, 1.5);
  ctx.fill();

  // Smoked aerodynamic bubble windscreen
  const screenGrad = ctx.createLinearGradient(34, -55, 55, -67);
  screenGrad.addColorStop(0, 'rgba(15, 23, 42, 0.92)');
  screenGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.45)');
  screenGrad.addColorStop(1, 'rgba(224, 242, 254, 0.72)');
  ctx.fillStyle = screenGrad;
  ctx.beginPath();
  ctx.moveTo(39, -55);
  ctx.quadraticCurveTo(46, -69, 57, -64);
  ctx.lineTo(63, -49);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.6)';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // Clip-on racing handlebar & mirror stalk
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(35, -56);
  ctx.lineTo(25, -57);
  ctx.stroke();

  // Realistic proportional 3D-shaded seated sport rider (moves with suspension bounce)
  // 1) Armored riding boot planted firmly on rearset footpeg (-17, -21)
  ctx.save();
  ctx.fillStyle = '#070a12';
  ctx.strokeStyle = 'rgba(192, 132, 252, 0.7)';
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.moveTo(-25, -20.5);
  ctx.lineTo(-14, -19.5);
  ctx.quadraticCurveTo(-11, -21.5, -14.5, -24.5);
  ctx.lineTo(-22, -26);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Boot heel/sole warm orange rim glint
  ctx.strokeStyle = '#fb923c';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(-24, -20);
  ctx.lineTo(-13.5, -19.6);
  ctx.stroke();

  // 2) Lower leg / shin armor rising from boot to bent knee tucked into tank recess
  const shinGrad = ctx.createLinearGradient(-22, -25, 0, -45);
  shinGrad.addColorStop(0, '#0b1020');
  shinGrad.addColorStop(0.55, '#1e293b');
  shinGrad.addColorStop(1, '#334155');
  ctx.fillStyle = shinGrad;
  ctx.beginPath();
  ctx.moveTo(-22, -25.5);
  ctx.lineTo(-14.5, -24.5);
  ctx.lineTo(-2, -41.5);
  ctx.lineTo(-10, -45);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // 3) Seated thigh & hip firmly planted on sculpted sport saddle
  const thighGrad = ctx.createLinearGradient(-34, -46, 0, -40);
  thighGrad.addColorStop(0, '#090d16');
  thighGrad.addColorStop(0.55, '#1e293b');
  thighGrad.addColorStop(1, '#0f172a');
  ctx.fillStyle = thighGrad;
  ctx.beginPath();
  ctx.moveTo(-31, -46);
  ctx.quadraticCurveTo(-18, -51, -2, -44);
  ctx.quadraticCurveTo(3, -41, -3, -37.5);
  ctx.lineTo(-20, -42);
  ctx.lineTo(-30, -42.5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(192, 132, 252, 0.58)';
  ctx.lineWidth = 0.95;
  ctx.stroke();
  // Orange knee slider puck highlight
  ctx.fillStyle = '#fb923c';
  ctx.beginPath();
  ctx.ellipse(-2.5, -40.8, 3.2, 2.0, -0.35, 0, Math.PI * 2);
  ctx.fill();

  // 4) Armored dark metallic-leather riding jacket with aerodynamic speed hump
  const jacketGrad = ctx.createLinearGradient(-34, -46, 16, -74);
  jacketGrad.addColorStop(0, '#0a0e18');
  jacketGrad.addColorStop(0.45, '#1f2937');
  jacketGrad.addColorStop(0.78, '#312e81');
  jacketGrad.addColorStop(1, '#0f172a');
  ctx.fillStyle = jacketGrad;
  ctx.beginPath();
  ctx.moveTo(-32, -46); // Lower back on saddle
  ctx.quadraticCurveTo(-24, -67, -6, -72.5); // Aerodynamic back arch / speed hump
  ctx.quadraticCurveTo(6, -75.5, 16.5, -69); // Broad front shoulder
  ctx.lineTo(13.5, -56); // Chest tucking close to fuel tank
  ctx.lineTo(-10, -46.5); // Waist line
  ctx.closePath();
  ctx.fill();

  // Multi-color edge rim lighting on jacket back (#C084FC -> #38BDF8 -> #FB923C)
  const backRimGrad = ctx.createLinearGradient(-32, -46, 15, -72);
  backRimGrad.addColorStop(0, '#fb923c');
  backRimGrad.addColorStop(0.42, '#c084fc');
  backRimGrad.addColorStop(0.82, '#38bdf8');
  backRimGrad.addColorStop(1, '#e0f2fe');
  ctx.strokeStyle = backRimGrad;
  ctx.lineWidth = 1.65;
  ctx.beginPath();
  ctx.moveTo(-31.5, -46.5);
  ctx.quadraticCurveTo(-24, -67, -6, -72.5);
  ctx.quadraticCurveTo(6, -75.5, 16, -69);
  ctx.stroke();

  // Subtle shoulder armor plate crease
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(-14, -64);
  ctx.quadraticCurveTo(0, -69, 12, -64);
  ctx.stroke();

  // 5) Forward-reaching armored arm & riding glove firmly gripping handlebar
  const armGrad = ctx.createLinearGradient(8, -68, 28, -56);
  armGrad.addColorStop(0, '#1e293b');
  armGrad.addColorStop(0.5, '#0f172a');
  armGrad.addColorStop(1, '#334155');
  ctx.fillStyle = armGrad;
  ctx.beginPath();
  ctx.moveTo(8, -69); // Shoulder top
  ctx.lineTo(17, -66); // Outer shoulder
  ctx.lineTo(17.5, -56.5); // Elbow crease
  ctx.lineTo(29, -58.5); // Wrist upper
  ctx.lineTo(28.5, -54.5); // Wrist lower
  ctx.lineTo(12, -52); // Elbow pad
  ctx.lineTo(5, -63.5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.62)';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // Warm orange elbow slider glint
  ctx.fillStyle = '#fb923c';
  ctx.beginPath();
  ctx.arc(13.5, -53.8, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Dark gloved hand wrapped firmly on clip-on bar (26, -57)
  ctx.fillStyle = '#090d16';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  ctx.ellipse(27.2, -56.8, 4.2, 3.0, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 6) Glossy full-face aero racing helmet tucked behind windscreen
  const hx = 21.5;
  const hy = -76.5;
  // Subtle collar rim linking helmet into jacket neck
  ctx.fillStyle = '#050811';
  ctx.beginPath();
  ctx.ellipse(hx - 4.5, hy + 6.5, 6.2, 3.6, -0.35, 0, Math.PI * 2);
  ctx.fill();

  // Helmet outer shell gradient
  const helmetGrad = ctx.createRadialGradient(hx + 2, hy - 3, 2, hx, hy, 12);
  helmetGrad.addColorStop(0, '#475569');
  helmetGrad.addColorStop(0.42, '#1e293b');
  helmetGrad.addColorStop(0.82, '#090d16');
  helmetGrad.addColorStop(1, '#02040a');
  ctx.fillStyle = helmetGrad;
  ctx.beginPath();
  ctx.moveTo(hx - 10.5, hy + 3); // Rear lower shell
  ctx.lineTo(hx - 13, hy - 3.5); // Rear aero spoiler tip
  ctx.quadraticCurveTo(hx - 4, hy - 11.5, hx + 6.5, hy - 8.2); // Helmet crown
  ctx.quadraticCurveTo(hx + 12.2, hy - 5.2, hx + 11.2, hy + 2.8); // Chin guard front
  ctx.quadraticCurveTo(hx + 3, hy + 7.2, hx - 7.5, hy + 5.6); // Chin base
  ctx.closePath();
  ctx.fill();

  // Helmet rim highlight (#C084FC -> #38BDF8)
  const hRim = ctx.createLinearGradient(hx - 12, hy - 4, hx + 10, hy - 6);
  hRim.addColorStop(0, '#c084fc');
  hRim.addColorStop(0.55, '#38bdf8');
  hRim.addColorStop(1, '#e0f2fe');
  ctx.strokeStyle = hRim;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(hx - 12.5, hy - 3.5);
  ctx.quadraticCurveTo(hx - 4, hy - 11.2, hx + 6.5, hy - 8.0);
  ctx.quadraticCurveTo(hx + 10, hy - 6, hx + 11, hy - 2.5);
  ctx.stroke();

  // Glowing cyan/purple reflective visor strip
  const visorGrad = ctx.createLinearGradient(hx + 1, hy - 5, hx + 12, hy + 1.5);
  visorGrad.addColorStop(0, '#c084fc');
  visorGrad.addColorStop(0.45, '#38bdf8');
  visorGrad.addColorStop(1, '#e0f2fe');
  ctx.fillStyle = visorGrad;
  ctx.beginPath();
  ctx.moveTo(hx + 1.2, hy - 4.2);
  ctx.quadraticCurveTo(hx + 7.2, hy - 5.2, hx + 11.1, hy - 2.2);
  ctx.lineTo(hx + 10.6, hy + 1.4);
  ctx.quadraticCurveTo(hx + 5.8, hy + 0.6, hx + 1.6, hy - 1.2);
  ctx.closePath();
  ctx.fill();

  // Razor white specular glint across visor
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(hx + 3.2, hy - 3.4);
  ctx.lineTo(hx + 9.2, hy - 2.2);
  ctx.stroke();

  ctx.restore(); // End seated rider

  // LED projector headlight lens flare
  const lensGlow = ctx.createRadialGradient(66, -42.5, 1, 66, -42.5, 11);
  lensGlow.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
  lensGlow.addColorStop(0.4, 'rgba(56, 189, 248, 0.78)');
  lensGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = lensGlow;
  ctx.beginPath();
  ctx.arc(66, -42.5, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore(); // End sprung chassis
  ctx.restore(); // End bike transform
}

export const SportMotorcycleOverlay: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = 560;
    let height = 280;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(240, Math.floor(rect.width));
      height = Math.max(140, Math.floor(rect.height));
      const dpr = clampMotoDpr(window.devicePixelRatio);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const puffs: MotoSmokePuff[] = [];
    const sparks: MotoMotionSpark[] = [];
    let rafId = 0;
    let elapsedSec = 0;
    let lastTimestamp = performance.now();
    let frameCount = 0;

    const drawFrame = (tSec: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);
      const pose = computeSportMotoPose(width, height, tSec);

      // Subtle glowing horizontal lane strip beneath the cruising superbike
      const laneGrad = ctx.createLinearGradient(0, pose.groundY, width, pose.groundY);
      laneGrad.addColorStop(0, 'rgba(56, 189, 248, 0.08)');
      laneGrad.addColorStop(0.35, 'rgba(56, 189, 248, 0.42)');
      laneGrad.addColorStop(0.68, 'rgba(192, 132, 252, 0.38)');
      laneGrad.addColorStop(1, 'rgba(52, 211, 153, 0.08)');
      ctx.save();
      ctx.strokeStyle = laneGrad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, pose.groundY + 1);
      ctx.lineTo(width, pose.groundY + 1);
      ctx.stroke();

      // Secondary scrolling speed dashes
      ctx.setLineDash([22, 42]);
      ctx.lineDashOffset = pose.laneScrollPx;
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.22)';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(0, pose.groundY + 8);
      ctx.lineTo(width, pose.groundY + 8);
      ctx.stroke();
      ctx.restore();

      // Emit exhaust smoke puffs & trailing orange/emerald sparks when animating
      if (!reducedMotion && dt > 0) {
        if (frameCount % 3 === 0 && puffs.length < 28) {
          puffs.push({
            x: pose.x - 66 * pose.scale,
            y: pose.groundY - (18 + Math.random() * 8) * pose.scale + pose.suspensionY,
            vx: -(48 + Math.random() * 36),
            vy: -(6 + Math.random() * 14),
            radius: 3.5 * pose.scale,
            maxRadius: (16 + Math.random() * 10) * pose.scale,
            life: 0,
            maxLife: 0.72 + Math.random() * 0.32,
          });
        }

        if (frameCount % 2 === 0 && sparks.length < 34) {
          const isOrange = Math.random() < 0.62;
          sparks.push({
            x: pose.x + (REAR_AXLE_X - 8) * pose.scale,
            y: pose.groundY - (1.5 + Math.random() * 4) * pose.scale,
            vx: -(85 + Math.random() * 95),
            vy: -(16 + Math.random() * 34),
            life: 0,
            maxLife: 0.32 + Math.random() * 0.24,
            size: 1.2 + Math.random() * 1.4,
            color: isOrange ? '#FB923C' : '#34D399',
          });
        }

        stepSmokePuffs(puffs, dt);
        stepMotionSparks(sparks, dt);
      }

      // Render smooth translucent exhaust smoke puffs
      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];
        const alpha = (1 - p.life / p.maxLife) * 0.44;
        const g = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, p.radius);
        g.addColorStop(0, `rgba(226, 232, 240, ${alpha.toFixed(3)})`);
        g.addColorStop(0.55, `rgba(148, 163, 184, ${(alpha * 0.58).toFixed(3)})`);
        g.addColorStop(1, 'rgba(148, 163, 184, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render trailing warm orange (#FB923C) & emerald (#34D399) motion sparks
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        const alpha = 1 - s.life / s.maxLife;
        ctx.save();
        ctx.globalAlpha = alpha * 0.96;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size + 0.35;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x + 8.5, s.y + 0.9);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw sculpted 3D glowing street/sport motorcycle
      drawSportMotorcycle(ctx, pose);
    };

    if (reducedMotion) {
      drawFrame(0.85, 0);
      const onResizeStatic = () => {
        resize();
        drawFrame(0.85, 0);
      };
      window.addEventListener('resize', onResizeStatic);
      return () => window.removeEventListener('resize', onResizeStatic);
    }

    const tick = (now: number) => {
      rafId = 0;
      if (document.hidden) {
        lastTimestamp = now;
        return;
      }
      const dt = Math.min(0.1, Math.max(0, (now - lastTimestamp) / 1000));
      lastTimestamp = now;
      elapsedSec += dt;
      frameCount += 1;

      drawFrame(elapsedSec, dt);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId || document.hidden) return;
      lastTimestamp = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        startLoop();
      }
    };

    const onResize = () => {
      resize();
      drawFrame(elapsedSec, 0);
    };

    drawFrame(0, 0);
    startLoop();

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="sport-motorcycle-canvas"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        borderRadius: 'inherit',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: SPORT_MOTO_OPACITY,
      }}
    />
  );
};
