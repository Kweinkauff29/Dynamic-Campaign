import { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../game/store';
import type { Unit, Base } from '../game/types';

export const GameMap = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [viewport, setViewport] = useState({ x: 0, y: 0, zoom: 1 });
    const isDragging = useRef(false);
    const lastMousePos = useRef({ x: 0, y: 0 });

    // Only subscribe to stable data or low-frequency updates here
    const { bases } = useGameStore();

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        let animationFrameId: number;

        const render = () => {
            // Clear screen
            ctx.fillStyle = '#111';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw Grid
            ctx.strokeStyle = '#222';
            ctx.lineWidth = 1;
            const gridSize = 50 * viewport.zoom;
            const offsetX = viewport.x % gridSize;
            const offsetY = viewport.y % gridSize;

            ctx.beginPath();
            for (let x = offsetX; x < canvas.width; x += gridSize) {
                ctx.moveTo(x, 0);
                ctx.lineTo(x, canvas.height);
            }
            for (let y = offsetY; y < canvas.height; y += gridSize) {
                ctx.moveTo(0, y);
                ctx.lineTo(canvas.width, y);
            }
            ctx.stroke();

            // World to Screen transformation helper
            const worldToScreen = (wx: number, wy: number) => {
                return {
                    x: (wx * viewport.zoom) + viewport.x,
                    y: (wy * viewport.zoom) + viewport.y
                };
            };

            // Draw Bases
            Object.values(bases).forEach((base: Base) => {
                const screenPos = worldToScreen(base.position.x, base.position.y);

                ctx.fillStyle = base.controlledBy === 'BLUE' ? '#3b82f6' : '#ef4444';
                ctx.beginPath();
                ctx.rect(screenPos.x - 10, screenPos.y - 10, 20, 20);
                ctx.fill();

                ctx.fillStyle = '#fff';
                ctx.font = '12px sans-serif';
                ctx.fillText(base.name, screenPos.x - 20, screenPos.y + 25);
            });

            // Draw Units (get fresh state from store directly loop)
            const currentUnits = useGameStore.getState().units;

            Object.values(currentUnits).forEach((unit: Unit) => {
                const screenPos = worldToScreen(unit.position.x, unit.position.y);

                ctx.fillStyle = unit.side === 'BLUE' ? '#60a5fa' : '#f87171';
                ctx.beginPath();
                ctx.arc(screenPos.x, screenPos.y, 8 * viewport.zoom, 0, Math.PI * 2);
                ctx.fill();
            });

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => cancelAnimationFrame(animationFrameId);
    }, [viewport, bases]); // Re-bind if viewport changes

    // Resize Handler
    useEffect(() => {
        const handleResize = () => {
            if (wrapperRef.current && canvasRef.current) {
                canvasRef.current.width = wrapperRef.current.clientWidth;
                canvasRef.current.height = wrapperRef.current.clientHeight;
            }
        };
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Pan Handlers
    const handleMouseDown = (e: React.MouseEvent) => {
        isDragging.current = true;
        lastMousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging.current) return;
        const dx = e.clientX - lastMousePos.current.x;
        const dy = e.clientY - lastMousePos.current.y;
        setViewport(prev => ({ ...prev, x: prev.x + dx, y: prev.y + dy }));
        lastMousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
        isDragging.current = false;
    };

    // Zoom Handler
    const handleWheel = (e: React.WheelEvent) => {
        const scaleAmount = -e.deltaY * 0.001;
        setViewport(prev => ({
            ...prev,
            zoom: Math.max(0.1, Math.min(5, prev.zoom + scaleAmount))
        }));
    };

    return (
        <div
            ref={wrapperRef}
            style={{ width: '100%', height: '100%', overflow: 'hidden', cursor: 'grab' }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onWheel={handleWheel}
        >
            <canvas ref={canvasRef} />
        </div>
    );
};
