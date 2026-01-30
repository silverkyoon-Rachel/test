import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { InsightsData, ChannelInsights } from '../types';
import {
  defaultKeyPerformanceData,
  defaultKeyRiskData,
  defaultCeoStrategyData,
  defaultChannelInsights,
  defaultPLSummaryText
} from '../constants/insights';

interface UseInsightsDataReturn {
  // Main insights data
  keyPerformanceData: string[];
  keyRiskData: string[];
  ceoStrategyData: string[];
  setKeyPerformanceData: (data: string[]) => void;
  setKeyRiskData: (data: string[]) => void;
  setCeoStrategyData: (data: string[]) => void;

  // Temp editing data
  tempKeyPerformanceData: string[];
  tempKeyRiskData: string[];
  tempCeoStrategyData: string[];
  setTempKeyPerformanceData: (data: string[]) => void;
  setTempKeyRiskData: (data: string[]) => void;
  setTempCeoStrategyData: (data: string[]) => void;

  // Channel insights
  channelInsights: ChannelInsights;
  tempChannelInsights: { [key: string]: string[] };
  setChannelInsights: (insights: ChannelInsights) => void;
  setTempChannelInsights: (insights: { [key: string]: string[] }) => void;
  saveChannelInsights: (channel: string, data: string[]) => void;

  // P&L Summary
  plSummaryText: string;
  setPLSummaryText: (text: string) => void;

  // Utility functions
  saveInsightsData: (performance?: string[], risk?: string[], strategy?: string[]) => void;
  exportInsightsData: () => void;
  importInsightsData: (event: React.ChangeEvent<HTMLInputElement>) => void;
  copyToClipboard: () => void;
  resetToDefaults: () => void;
}

const STORAGE_KEY = 'mlInsightsData';
const CHANNEL_STORAGE_KEY = 'mlChannelInsightsData';

export const useInsightsData = (): UseInsightsDataReturn => {
  // Main insights state
  const [keyPerformanceData, setKeyPerformanceData] = useState<string[]>(defaultKeyPerformanceData);
  const [keyRiskData, setKeyRiskData] = useState<string[]>(defaultKeyRiskData);
  const [ceoStrategyData, setCeoStrategyData] = useState<string[]>(defaultCeoStrategyData);

  // Temp editing state
  const [tempKeyPerformanceData, setTempKeyPerformanceData] = useState<string[]>([]);
  const [tempKeyRiskData, setTempKeyRiskData] = useState<string[]>([]);
  const [tempCeoStrategyData, setTempCeoStrategyData] = useState<string[]>([]);

  // Channel insights state
  const [channelInsights, setChannelInsights] = useState<ChannelInsights>(defaultChannelInsights);
  const [tempChannelInsights, setTempChannelInsights] = useState<{ [key: string]: string[] }>({});

  // P&L Summary state
  const [plSummaryText, setPLSummaryText] = useState(defaultPLSummaryText);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsed: InsightsData = JSON.parse(savedData);
        if (parsed.keyPerformance) setKeyPerformanceData(parsed.keyPerformance);
        if (parsed.keyRisk) setKeyRiskData(parsed.keyRisk);
        if (parsed.ceoStrategy) setCeoStrategyData(parsed.ceoStrategy);
      } catch (e) {
        console.error('Failed to load saved data:', e);
      }
    }
  }, []);

  // Load channel insights from localStorage
  useEffect(() => {
    const savedChannelData = localStorage.getItem(CHANNEL_STORAGE_KEY);
    if (savedChannelData) {
      try {
        const parsed = JSON.parse(savedChannelData);
        setChannelInsights({ ...defaultChannelInsights, ...parsed });
      } catch (e) {
        console.error('Failed to load channel insights:', e);
      }
    }
  }, []);

  // Save main insights data
  const saveInsightsData = useCallback((
    performance?: string[],
    risk?: string[],
    strategy?: string[]
  ) => {
    const dataToSave: InsightsData = {
      keyPerformance: performance || keyPerformanceData,
      keyRisk: risk || keyRiskData,
      ceoStrategy: strategy || ceoStrategyData,
      lastUpdated: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    toast.success('인사이트 데이터가 저장되었습니다');
  }, [keyPerformanceData, keyRiskData, ceoStrategyData]);

  // Save channel insights
  const saveChannelInsights = useCallback((channel: string, data: string[]) => {
    const newInsights = { ...channelInsights, [channel]: data };
    setChannelInsights(newInsights);
    localStorage.setItem(CHANNEL_STORAGE_KEY, JSON.stringify(newInsights));
    toast.success(`${channel} AI 분석이 저장되었습니다`);
  }, [channelInsights]);

  // Export insights data as JSON
  const exportInsightsData = useCallback(() => {
    const dataToExport: InsightsData = {
      keyPerformance: keyPerformanceData,
      keyRisk: keyRiskData,
      ceoStrategy: ceoStrategyData,
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ml-insights-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('인사이트 데이터가 다운로드되었습니다');
  }, [keyPerformanceData, keyRiskData, ceoStrategyData]);

  // Import insights data from JSON file
  const importInsightsData = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported: InsightsData = JSON.parse(e.target?.result as string);
        if (imported.keyPerformance) setKeyPerformanceData(imported.keyPerformance);
        if (imported.keyRisk) setKeyRiskData(imported.keyRisk);
        if (imported.ceoStrategy) setCeoStrategyData(imported.ceoStrategy);

        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          keyPerformance: imported.keyPerformance,
          keyRisk: imported.keyRisk,
          ceoStrategy: imported.ceoStrategy,
          lastUpdated: new Date().toISOString()
        }));

        toast.success('인사이트 데이터를 불러왔습니다');
      } catch (error) {
        toast.error('파일을 읽는 중 오류가 발생했습니다');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  }, []);

  // Copy to clipboard
  const copyToClipboard = useCallback(() => {
    const textData = `
=== 핵심 성과 ===
${keyPerformanceData.map((item, i) => `${i + 1}. ${item}`).join('\n')}

=== 주요 리스크 ===
${keyRiskData.map((item, i) => `${i + 1}. ${item}`).join('\n')}

=== CEO 전략 방향 ===
${ceoStrategyData.map((item, i) => `${i + 1}. ${item}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(textData).then(() => {
      toast.success('클립보드에 복사되었습니다');
    }).catch(() => {
      toast.error('복사 중 오류가 발생했습니다');
    });
  }, [keyPerformanceData, keyRiskData, ceoStrategyData]);

  // Reset to defaults
  const resetToDefaults = useCallback(() => {
    setKeyPerformanceData(defaultKeyPerformanceData);
    setKeyRiskData(defaultKeyRiskData);
    setCeoStrategyData(defaultCeoStrategyData);
    setChannelInsights(defaultChannelInsights);
    setPLSummaryText(defaultPLSummaryText);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(CHANNEL_STORAGE_KEY);
    toast.success('기본값으로 초기화되었습니다');
  }, []);

  return {
    keyPerformanceData,
    keyRiskData,
    ceoStrategyData,
    setKeyPerformanceData,
    setKeyRiskData,
    setCeoStrategyData,
    tempKeyPerformanceData,
    tempKeyRiskData,
    tempCeoStrategyData,
    setTempKeyPerformanceData,
    setTempKeyRiskData,
    setTempCeoStrategyData,
    channelInsights,
    tempChannelInsights,
    setChannelInsights,
    setTempChannelInsights,
    saveChannelInsights,
    plSummaryText,
    setPLSummaryText,
    saveInsightsData,
    exportInsightsData,
    importInsightsData,
    copyToClipboard,
    resetToDefaults
  };
};
