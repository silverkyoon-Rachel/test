import React, { ReactNode } from 'react';
import { Sparkles } from 'lucide-react';
import { ResizableSheet } from '../ResizableSheet';

interface MetricCardProps {
  title: string;
  icon: string;
  value: string;
  subValue?: string;
  yoyLabel?: string;
  yoyValue?: number;
  showAIButton?: boolean;
  isAIOpen?: boolean;
  onAIOpenChange?: (open: boolean) => void;
  aiContent?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  icon,
  value,
  subValue,
  yoyLabel,
  yoyValue,
  showAIButton = false,
  isAIOpen = false,
  onAIOpenChange,
  aiContent,
  children,
  className = ''
}) => {
  const getYOYClass = (val: number | undefined) => {
    if (val === undefined) return '';
    return val >= 100 ? 'text-green-600' : 'text-red-600';
  };

  const getYOYBgClass = (val: number | undefined) => {
    if (val === undefined) return 'bg-gray-100';
    return val >= 100 ? 'bg-green-100' : 'bg-red-100';
  };

  return (
    <div className={`bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow min-h-[400px] ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center">
          <span className="text-2xl mr-2">{icon}</span>
          <h3 className="text-sm font-semibold text-gray-600">{title}</h3>
        </div>
        {showAIButton && onAIOpenChange && aiContent && (
          <ResizableSheet
            open={isAIOpen}
            onOpenChange={onAIOpenChange}
            trigger={
              <button className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-purple-600 hover:text-purple-800 hover:bg-purple-50 rounded transition-colors">
                <Sparkles className="w-3 h-3" />
                AI 분석
              </button>
            }
            title={`${title} AI 분석`}
            description={`AI가 분석한 ${title} 인사이트와 권장사항입니다.`}
          >
            {aiContent}
          </ResizableSheet>
        )}
      </div>

      <div className="mb-3">
        <div className="text-3xl font-bold text-gray-800">{value}</div>
        {subValue && <div className="text-sm text-gray-500">{subValue}</div>}
      </div>

      {yoyValue !== undefined && yoyLabel && (
        <div className="flex items-center gap-2 mb-3">
          <span className={`px-2 py-1 rounded text-xs font-semibold ${getYOYBgClass(yoyValue)} ${getYOYClass(yoyValue)}`}>
            YOY {yoyValue}%
          </span>
          {yoyLabel && <span className="text-xs text-gray-500">{yoyLabel}</span>}
        </div>
      )}

      {children}
    </div>
  );
};
