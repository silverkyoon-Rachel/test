import React from 'react';
import { Toaster } from 'sonner';
import { ChevronDown, ChevronRight } from 'lucide-react';

import { DashboardHeader } from '../components/layout/DashboardHeader';
import { FilterBar } from '../components/layout/FilterBar';
import { InsightCard } from '../components/cards/InsightCard';

import { useFilters } from '../hooks/useFilters';
import { useUIState } from '../hooks/useUIState';
import { useInsightsData } from '../hooks/useInsightsData';

import { regions, yearMonthOptions, isMLBBrand } from '../constants/brands';
import { Region } from '../types';

// Import the original content component (will be replaced incrementally)
import { DashboardContent } from './DashboardContent';

interface DashboardPageProps {
  onLogout?: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onLogout }) => {
  const filters = useFilters();
  const uiState = useUIState();
  const insightsData = useInsightsData();

  const handleRegionChange = (region: Region) => {
    filters.handleRegionChange(region);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <Toaster position="top-center" richColors />

      {/* Header */}
      <DashboardHeader
        selectedYearMonth={filters.selectedYearMonth}
        onYearMonthChange={filters.setSelectedYearMonth}
        yearMonthOptions={yearMonthOptions}
      />

      {/* Filter Bar */}
      <FilterBar
        regions={regions}
        selectedRegion={filters.selectedRegion}
        onRegionChange={handleRegionChange}
        brands={filters.brands}
        selectedBrand={filters.selectedBrand}
        onBrandChange={filters.setSelectedBrand}
      />

      {/* Main Content - Show dashboard for MLB brands only */}
      {isMLBBrand(filters.selectedBrand) ? (
        <>
          {/* CEO Insights Section */}
          <div className="mb-4">
            <div className="bg-white rounded-lg shadow-md p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  실적 요약 및 CEO 인사이트 ({filters.selectedRegion} - {filters.selectedBrand})
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {/* Key Performance */}
                <InsightCard
                  title="핵심 성과"
                  icon="💡"
                  data={insightsData.keyPerformanceData}
                  tempData={insightsData.tempKeyPerformanceData}
                  isEditing={uiState.editingKeyPerformance}
                  onStartEdit={() => {
                    uiState.setEditingKeyPerformance(true);
                    insightsData.setTempKeyPerformanceData([...insightsData.keyPerformanceData]);
                  }}
                  onSave={() => {
                    insightsData.setKeyPerformanceData([...insightsData.tempKeyPerformanceData]);
                    insightsData.saveInsightsData(
                      [...insightsData.tempKeyPerformanceData],
                      insightsData.keyRiskData,
                      insightsData.ceoStrategyData
                    );
                    uiState.setEditingKeyPerformance(false);
                  }}
                  onCancel={() => {
                    uiState.setEditingKeyPerformance(false);
                    insightsData.setTempKeyPerformanceData([]);
                  }}
                  onDataChange={(index, value) => {
                    const newData = [...insightsData.tempKeyPerformanceData];
                    newData[index] = value;
                    insightsData.setTempKeyPerformanceData(newData);
                  }}
                  gradientClass="bg-gradient-to-r from-blue-50 to-indigo-50"
                  editButtonHoverClass="hover:bg-blue-100 text-blue-600"
                  bulletColor="text-green-600"
                  bulletIcon="✓"
                />

                {/* Key Risk */}
                <InsightCard
                  title="주요 리스크"
                  icon="⚠️"
                  data={insightsData.keyRiskData}
                  tempData={insightsData.tempKeyRiskData}
                  isEditing={uiState.editingKeyRisk}
                  onStartEdit={() => {
                    uiState.setEditingKeyRisk(true);
                    insightsData.setTempKeyRiskData([...insightsData.keyRiskData]);
                  }}
                  onSave={() => {
                    insightsData.setKeyRiskData([...insightsData.tempKeyRiskData]);
                    insightsData.saveInsightsData(
                      insightsData.keyPerformanceData,
                      [...insightsData.tempKeyRiskData],
                      insightsData.ceoStrategyData
                    );
                    uiState.setEditingKeyRisk(false);
                  }}
                  onCancel={() => {
                    uiState.setEditingKeyRisk(false);
                    insightsData.setTempKeyRiskData([]);
                  }}
                  onDataChange={(index, value) => {
                    const newData = [...insightsData.tempKeyRiskData];
                    newData[index] = value;
                    insightsData.setTempKeyRiskData(newData);
                  }}
                  gradientClass="bg-gradient-to-r from-orange-50 to-red-50"
                  editButtonHoverClass="hover:bg-orange-100 text-orange-600"
                  bulletColor="text-orange-600"
                />

                {/* CEO Strategy */}
                <InsightCard
                  title="CEO 전략 방향"
                  icon="🎯"
                  data={insightsData.ceoStrategyData}
                  tempData={insightsData.tempCeoStrategyData}
                  isEditing={uiState.editingCeoStrategy}
                  onStartEdit={() => {
                    uiState.setEditingCeoStrategy(true);
                    insightsData.setTempCeoStrategyData([...insightsData.ceoStrategyData]);
                  }}
                  onSave={() => {
                    insightsData.setCeoStrategyData([...insightsData.tempCeoStrategyData]);
                    insightsData.saveInsightsData(
                      insightsData.keyPerformanceData,
                      insightsData.keyRiskData,
                      [...insightsData.tempCeoStrategyData]
                    );
                    uiState.setEditingCeoStrategy(false);
                  }}
                  onCancel={() => {
                    uiState.setEditingCeoStrategy(false);
                    insightsData.setTempCeoStrategyData([]);
                  }}
                  onDataChange={(index, value) => {
                    const newData = [...insightsData.tempCeoStrategyData];
                    newData[index] = value;
                    insightsData.setTempCeoStrategyData(newData);
                  }}
                  gradientClass="bg-gradient-to-r from-purple-50 to-pink-50"
                  editButtonHoverClass="hover:bg-purple-100 text-purple-600"
                  bulletColor="text-purple-600"
                  showIndex={true}
                />
              </div>
            </div>
          </div>

          {/* MLB Brand Dashboard Content */}
          <DashboardContent
            filters={filters}
            uiState={uiState}
            insightsData={insightsData}
          />
        </>
      ) : (
        /* Placeholder for other brands */
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <div className="max-w-md mx-auto">
            <div className="text-6xl mb-4">📊</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{filters.selectedBrand} 대시보드</h2>
            <p className="text-gray-600">준비 중입니다.</p>
          </div>
        </div>
      )}

      <Toaster position="top-right" richColors />
    </div>
  );
};
