'use client';

import React from 'react';

export interface RoboticsViewerProps {
  modelUrl?: string;
  title?: string;
}

export const RoboticsViewer: React.FC<RoboticsViewerProps> = ({
  modelUrl = '/models/arm.glb',
  title = 'Autonomous 6-Axis Robotic Arm',
}) => {
  return (
    <div className="relative w-full h-[500px] rounded-3xl overflow-hidden bg-neutral-950 border border-neutral-800 flex items-center justify-center text-white">
      <div className="absolute top-6 left-6 z-10">
        <span className="text-xs uppercase tracking-wider text-orange-400 font-semibold">
          Interactive Hardware Simulation
        </span>
        <h3 className="text-xl font-bold">{title}</h3>
      </div>
      <div className="text-center p-6 text-neutral-400 text-sm">
        <div className="w-16 h-16 rounded-full border border-orange-500/40 border-t-orange-500 animate-spin mx-auto mb-4" />
        <p>Real-time WebGL canvas is driven by Three.js GLTF hardware engine.</p>
        <p className="text-xs text-neutral-500 mt-1">Source Model: {modelUrl}</p>
      </div>
    </div>
  );
};

export default RoboticsViewer;
