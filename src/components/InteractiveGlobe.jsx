import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const NODE_COUNT = 58;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const NODES = Array.from({ length: NODE_COUNT }, (_, index) => {
  const y = 1 - (2 * (index + 0.5)) / NODE_COUNT;
  return {
    latitude: Math.asin(y),
    longitude: index * GOLDEN_ANGLE,
  };
});

const LATITUDE_LINES = [-1.15, -0.77, -0.38, 0, 0.38, 0.77, 1.15].map((latitude) =>
  Array.from({ length: 48 }, (_, index) => [latitude, (index / 48) * Math.PI * 2])
);
const LONGITUDE_LINES = Array.from({ length: 12 }, (_, lineIndex) => {
  const longitude = (lineIndex / 12) * Math.PI * 2;
  return Array.from({ length: 37 }, (_, index) => [
    -1.42 + (index / 36) * 2.84,
    longitude,
  ]);
});
const NETWORK_EDGES = NODES.flatMap((_, index) =>
  [3, 8].map((offset) => [index, (index + offset) % NODE_COUNT])
);

function projectPoint(latitude, longitude, rotation, centerX, centerY, radius) {
  const rotatedLongitude = longitude + rotation.y;
  const x = Math.cos(latitude) * Math.sin(rotatedLongitude);
  const baseY = Math.sin(latitude);
  const baseZ = Math.cos(latitude) * Math.cos(rotatedLongitude);
  const y = baseY * Math.cos(rotation.x) - baseZ * Math.sin(rotation.x);
  const z = baseY * Math.sin(rotation.x) + baseZ * Math.cos(rotation.x);

  return {
    x: centerX + x * radius,
    y: centerY + y * radius,
    z,
  };
}

function drawCurve(context, coordinates, project, closePath = false, highlight = false) {
  const segmentCount = closePath ? coordinates.length : coordinates.length - 1;

  for (let index = 0; index < segmentCount; index += 1) {
    const first = project(...coordinates[index]);
    const second = project(...coordinates[(index + 1) % coordinates.length]);
    const isFront = (first.z + second.z) / 2 > 0;

    context.beginPath();
    context.moveTo(first.x, first.y);
    context.lineTo(second.x, second.y);
    context.strokeStyle = isFront
      ? highlight ? 'rgba(110, 231, 183, 0.38)' : 'rgba(110, 231, 183, 0.2)'
      : 'rgba(110, 231, 183, 0.035)';
    context.lineWidth = highlight ? 1 : 0.7;
    context.stroke();
  }
}

export default function InteractiveGlobe() {
  const canvasRef = useRef(null);
  const rotationRef = useRef({ x: -0.16, y: 0.22 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef(null);
  const drawRef = useRef(null);
  const requestFrameRef = useRef(null);
  const draggingRef = useRef(false);
  const [dragging, setDragging] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;

    let width = 0;
    let height = 0;
    let frameId = null;
    let lastFrame = 0;
    let isVisible = true;
    let isPageVisible = document.visibilityState !== 'hidden';

    const draw = () => {
      if (!width || !height) return;

      context.clearRect(0, 0, width, height);
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) * 0.37;
      const project = (latitude, longitude) =>
        projectPoint(latitude, longitude, rotationRef.current, centerX, centerY, radius);

      context.save();
      context.translate(centerX, centerY);
      context.rotate(-0.34);
      context.beginPath();
      context.ellipse(0, 0, radius * 1.34, radius * 0.44, 0, 0, Math.PI * 2);
      context.strokeStyle = 'rgba(110, 231, 183, 0.28)';
      context.lineWidth = 1.15;
      context.stroke();
      context.restore();

      const sphereGlow = context.createRadialGradient(
        centerX - radius * 0.34,
        centerY - radius * 0.38,
        radius * 0.06,
        centerX,
        centerY,
        radius
      );
      sphereGlow.addColorStop(0, 'rgba(20, 83, 45, 0.4)');
      sphereGlow.addColorStop(0.68, 'rgba(8, 29, 27, 0.76)');
      sphereGlow.addColorStop(1, 'rgba(5, 13, 17, 0.96)');
      context.beginPath();
      context.arc(centerX, centerY, radius, 0, Math.PI * 2);
      context.fillStyle = sphereGlow;
      context.fill();

      context.save();
      context.beginPath();
      context.arc(centerX, centerY, radius, 0, Math.PI * 2);
      context.clip();

      LATITUDE_LINES.forEach((coordinates, index) =>
        drawCurve(context, coordinates, project, true, index === 3)
      );
      LONGITUDE_LINES.forEach((coordinates) => drawCurve(context, coordinates, project));

      const projectedNodes = NODES.map((node) =>
        project(node.latitude, node.longitude)
      );
      NETWORK_EDGES.forEach(([start, end]) => {
        const first = projectedNodes[start];
        const second = projectedNodes[end];
        const depth = (first.z + second.z) / 2;
        if (depth < -0.15) return;

        context.beginPath();
        context.moveTo(first.x, first.y);
        context.lineTo(second.x, second.y);
        context.strokeStyle = `rgba(52, 211, 153, ${0.08 + Math.max(0, depth) * 0.12})`;
        context.lineWidth = 0.65;
        context.stroke();
      });

      projectedNodes.forEach((point) => {
        const nodeRadius = 1.1 + ((point.z + 1) / 2) * 1.3;
        context.beginPath();
        context.arc(point.x, point.y, nodeRadius, 0, Math.PI * 2);
        context.fillStyle = point.z > 0
          ? `rgba(167, 243, 208, ${0.24 + point.z * 0.64})`
          : 'rgba(52, 211, 153, 0.14)';
        context.fill();
      });
      context.restore();

      context.beginPath();
      context.arc(centerX, centerY, radius, 0, Math.PI * 2);
      context.strokeStyle = 'rgba(110, 231, 183, 0.5)';
      context.lineWidth = 1;
      context.stroke();

      context.save();
      context.translate(centerX, centerY);
      context.rotate(-0.34);
      context.beginPath();
      context.ellipse(0, 0, radius * 1.34, radius * 0.44, 0, 0, Math.PI);
      context.strokeStyle = 'rgba(110, 231, 183, 0.52)';
      context.lineWidth = 1.5;
      context.stroke();
      context.restore();
    };

    const requestDraw = () => {
      if (frameId !== null || !isVisible || !isPageVisible) return;
      frameId = window.requestAnimationFrame((timestamp) => {
        frameId = null;
        if (!isVisible || !isPageVisible) return;

        const timeSinceDraw = lastFrame ? timestamp - lastFrame : 33;
        if (timeSinceDraw < 33) {
          requestDraw();
          return;
        }
        const elapsed = Math.min(timeSinceDraw, 50);
        lastFrame = timestamp;
        const velocity = velocityRef.current;
        const isCoasting = Math.abs(velocity.x) + Math.abs(velocity.y) > 0.000025;

        if (isCoasting && !draggingRef.current) {
          rotationRef.current.x = Math.max(-1.2, Math.min(1.2, rotationRef.current.x + velocity.x * elapsed));
          rotationRef.current.y += velocity.y * elapsed;
          const decay = Math.exp(-elapsed / 420);
          velocity.x *= decay;
          velocity.y *= decay;
          if (Math.abs(velocity.x) + Math.abs(velocity.y) <= 0.000025) {
            velocity.x = 0;
            velocity.y = 0;
          }
        } else if (!draggingRef.current && !prefersReducedMotion) {
          rotationRef.current.y += elapsed * 0.000075;
        }

        draw();
        if (!draggingRef.current && (!prefersReducedMotion || velocity.x || velocity.y)) {
          requestDraw();
        }
      });
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        window.innerWidth <= 680 ? 1.25 : 1.5
      );
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw();
    };

    const onVisibilityChange = () => {
      isPageVisible = document.visibilityState !== 'hidden';
      if (!isPageVisible && frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      } else {
        requestDraw();
      }
    };

    drawRef.current = draw;
    requestFrameRef.current = requestDraw;
    resize();

    let resizeObserver;
    let intersectionObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener('resize', resize, { passive: true });
    }

    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          lastFrame = 0;
          requestDraw();
        } else if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
          frameId = null;
        }
      });
      intersectionObserver.observe(canvas);
    }

    document.addEventListener('visibilitychange', onVisibilityChange);
    requestDraw();

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      drawRef.current = null;
      requestFrameRef.current = null;
    };
  }, [prefersReducedMotion]);

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: event.timeStamp,
    };
    velocityRef.current = { x: 0, y: 0 };
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - drag.x;
    const deltaY = event.clientY - drag.y;
    const elapsed = Math.max(event.timeStamp - drag.time, 1);
    drag.x = event.clientX;
    drag.y = event.clientY;
    drag.time = event.timeStamp;
    rotationRef.current.y += deltaX * 0.008;
    rotationRef.current.x = Math.max(-1.2, Math.min(1.2, rotationRef.current.x + deltaY * 0.008));
    velocityRef.current = {
      x: deltaY * 0.008 / elapsed,
      y: deltaX * 0.008 / elapsed,
    };
    requestFrameRef.current?.();
  };

  const handlePointerEnd = (event) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    dragRef.current = null;
    draggingRef.current = false;
    setDragging(false);
    if (!prefersReducedMotion) requestFrameRef.current?.();
    else velocityRef.current = { x: 0, y: 0 };
  };

  const handleKeyDown = (event) => {
    const keyRotations = {
      ArrowDown: [0.12, 0],
      ArrowLeft: [0, -0.12],
      ArrowRight: [0, 0.12],
      ArrowUp: [-0.12, 0],
    };
    const rotation = keyRotations[event.key];
    if (!rotation) return;

    event.preventDefault();
    rotationRef.current.x = Math.max(-1.2, Math.min(1.2, rotationRef.current.x + rotation[0]));
    rotationRef.current.y += rotation[1];
    drawRef.current?.();
  };

  return (
    <div className="contact-globe-column">
      <div
        className={`contact-globe${dragging ? ' dragging' : ''}`}
        role="group"
        aria-label="Interactive globe. Use the arrow keys to rotate."
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onLostPointerCapture={handlePointerEnd}
      >
        <canvas ref={canvasRef} aria-hidden="true" />
      </div>
    </div>
  );
}
