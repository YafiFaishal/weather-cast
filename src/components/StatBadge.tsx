import React from 'react';
import { SceneKey } from '../utils/weatherToScene';

interface StatBadgeProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  sceneKey?: SceneKey;
}

export const StatBadge: React.FC<StatBadgeProps> = ({ label, value, icon, sceneKey }) => {
  return (
    <div className="flex flex-col items-center justify-center p-2 glass-card flex-1 min-w-[72px]"
         style={{ background: 'rgba(255,255,255,0.12)', border: 'none' }}>
      <span className="text-[8px] md:text-[10px] text-sky-blue mb-1 uppercase font-pixel tracking-wider text-center whitespace-nowrap overflow-hidden text-ellipsis w-full px-1" title={label}>{label}</span>
      <div className="flex items-center gap-1 text-white overflow-hidden w-full justify-center">
        {icon && <span className="text-xs">{icon}</span>}
        <span className="font-tech-mono text-xs md:text-sm whitespace-nowrap overflow-hidden text-ellipsis px-1">{value}</span>
      </div>
    </div>
  );
};
