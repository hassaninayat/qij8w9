import React from 'react';
import { ReactNode } from 'react';

interface GridProps {
  children: ReactNode;
  columns?: number;
  gap?: string;
}

export const Grid: React.FC<GridProps> = ({ children, columns = 3, gap = '4' }) => {
  const gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;

  return (
    <div
      className={`grid gap-${gap}`}
      style={{ gridTemplateColumns }}
    >
      {children}
    </div>
  );
};

export default Grid;