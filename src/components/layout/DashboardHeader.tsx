import React from 'react';
import { Calendar } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { YearMonthOption } from '../../types';

interface DashboardHeaderProps {
  selectedYearMonth: string;
  onYearMonthChange: (value: string) => void;
  yearMonthOptions: YearMonthOption[];
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  selectedYearMonth,
  onYearMonthChange,
  yearMonthOptions
}) => {
  return (
    <div className="bg-gradient-to-r from-slate-800 to-slate-600 text-white rounded-lg p-6 mb-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 flex items-center">
          <div className="text-3xl font-bold tracking-tight">F&F</div>
        </div>
        <div className="flex-1 text-center">
          <h1 className="text-2xl font-bold mb-1">26년 1월 경영실적 대시보드</h1>
          <p className="text-slate-200">(최근 데이터 업데이트: 2026년 02월 13일)</p>
        </div>
        <div className="flex-1 flex items-center justify-end gap-3">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
            <Calendar className="w-4 h-4 text-slate-300" />
            <span className="text-slate-200 font-medium">조회 기준:</span>
            <Select value={selectedYearMonth} onValueChange={onYearMonthChange}>
              <SelectTrigger className="w-[140px] bg-white/95 text-gray-900 border-0 shadow-lg hover:bg-white transition-all font-semibold">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {yearMonthOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
};
