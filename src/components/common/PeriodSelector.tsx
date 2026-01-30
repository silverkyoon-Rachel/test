import React from 'react';
import { PeriodType } from '../../types';

interface PeriodSelectorProps {
  value: PeriodType;
  onChange: (value: PeriodType) => void;
  color?: 'blue' | 'orange' | 'green' | 'purple';
  size?: 'sm' | 'md';
}

const colorClasses = {
  blue: {
    active: 'bg-blue-600 text-white',
    inactive: 'bg-blue-100 text-blue-700 hover:bg-blue-200'
  },
  orange: {
    active: 'bg-orange-600 text-white',
    inactive: 'bg-orange-100 text-orange-700 hover:bg-orange-200'
  },
  green: {
    active: 'bg-green-600 text-white',
    inactive: 'bg-green-100 text-green-700 hover:bg-green-200'
  },
  purple: {
    active: 'bg-purple-600 text-white',
    inactive: 'bg-purple-100 text-purple-700 hover:bg-purple-200'
  }
};

export const PeriodSelector: React.FC<PeriodSelectorProps> = ({
  value,
  onChange,
  color = 'blue',
  size = 'sm'
}) => {
  const classes = colorClasses[color];
  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm';

  return (
    <div className="flex gap-1">
      <button
        onClick={() => onChange('당월')}
        className={`${sizeClass} font-semibold rounded transition-colors ${
          value === '당월' ? classes.active : classes.inactive
        }`}
      >
        당월
      </button>
      <button
        onClick={() => onChange('누적')}
        className={`${sizeClass} font-semibold rounded transition-colors ${
          value === '누적' ? classes.active : classes.inactive
        }`}
      >
        누적
      </button>
    </div>
  );
};
