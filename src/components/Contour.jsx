import React, { memo } from 'react';

// Project a twisted ring as a family of closed contours in the hero's viewBox.
function contourPath(index) {
  const phase = index * Math.PI / 48;
  const points = [];
  for (let step = 0; step < 120; step++) {
    const angle = step * Math.PI / 60;
    const radius = 137 + 57 * Math.cos(phase + angle) + 31 * Math.cos(3 * angle + 1);
    const u = radius * Math.cos(angle);
    const v = radius * Math.sin(angle) * 0.54
      + 44 * Math.sin(phase + angle) + 62 * Math.sin(2 * angle + 1);
    const x = 230 + u * 0.92 + v * 0.39;
    const y = 215 - u * 0.39 + v * 0.92;
    points.push(x.toFixed(1) + ' ' + y.toFixed(1));
  }
  return 'M' + points.join('L') + 'Z';
}

const contours = Array.from({ length: 96 }, (_, index) => contourPath(index));
const colors = ['#9880ff99', '#bdafffaa', '#8770ff99', '#7145ff99'];

export default memo(function Contour() {
  return (
    <svg className="contour" viewBox="0 0 460 400" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.2">
        <path d="M18 90h10m-5 -5v10M405 36h10m-5 -5v10M438 280h10m-5 -5v10M109 360h10m-5 -5v10" />
      </g>
      {contours.map((path, index) => (
        <path key={index} d={path} stroke={colors[Math.floor(index / 24)]} strokeWidth=".92" />
      ))}
    </svg>
  );
});
