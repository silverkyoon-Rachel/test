import { useState, useCallback } from 'react';
import { FilterState, Region, PeriodType } from '../types';
import { brandsByRegion } from '../constants/brands';

interface UseFiltersReturn extends FilterState {
  setSelectedBrand: (brand: string) => void;
  setSelectedRegion: (region: Region) => void;
  setSelectedYearMonth: (yearMonth: string) => void;
  setSalesPeriod: (period: PeriodType) => void;
  setProfitPeriod: (period: PeriodType) => void;
  setExpensePeriod: (period: PeriodType) => void;
  setDiscountPeriod: (period: PeriodType) => void;
  setStorePeriod: (period: PeriodType) => void;
  setEndInventoryPeriod: (period: PeriodType) => void;
  setStoreView: (view: PeriodType) => void;
  setMuType: (type: '발주' | '매출') => void;
  setCostType: (type: '발주' | '매출') => void;
  setDirectCostType: (type: PeriodType) => void;
  setExpenseType: (type: PeriodType) => void;
  setTagSalesTab: (tab: PeriodType) => void;
  handleRegionChange: (region: Region) => void;
  brands: string[];
}

export const useFilters = (): UseFiltersReturn => {
  const [selectedBrand, setSelectedBrand] = useState('MLB HK');
  const [selectedRegion, setSelectedRegion] = useState<Region>('홍콩마카오');
  const [selectedYearMonth, setSelectedYearMonth] = useState('2025-12');
  const [salesPeriod, setSalesPeriod] = useState<PeriodType>('당월');
  const [profitPeriod, setProfitPeriod] = useState<PeriodType>('당월');
  const [expensePeriod, setExpensePeriod] = useState<PeriodType>('당월');
  const [discountPeriod, setDiscountPeriod] = useState<PeriodType>('당월');
  const [storePeriod, setStorePeriod] = useState<PeriodType>('당월');
  const [endInventoryPeriod, setEndInventoryPeriod] = useState<PeriodType>('당월');
  const [storeView, setStoreView] = useState<PeriodType>('당월');
  const [muType, setMuType] = useState<'발주' | '매출'>('발주');
  const [costType, setCostType] = useState<'발주' | '매출'>('발주');
  const [directCostType, setDirectCostType] = useState<PeriodType>('당월');
  const [expenseType, setExpenseType] = useState<PeriodType>('당월');
  const [tagSalesTab, setTagSalesTab] = useState<PeriodType>('당월');

  // Get brands for current region
  const brands = brandsByRegion[selectedRegion] || [];

  // Handle region change - also update brand to first brand of new region
  const handleRegionChange = useCallback((region: Region) => {
    setSelectedRegion(region);
    const newBrands = brandsByRegion[region];
    if (newBrands && newBrands.length > 0) {
      setSelectedBrand(newBrands[0]);
    }
  }, []);

  return {
    selectedBrand,
    selectedRegion,
    selectedYearMonth,
    salesPeriod,
    profitPeriod,
    expensePeriod,
    discountPeriod,
    storePeriod,
    endInventoryPeriod,
    storeView,
    muType,
    costType,
    directCostType,
    expenseType,
    tagSalesTab,
    setSelectedBrand,
    setSelectedRegion,
    setSelectedYearMonth,
    setSalesPeriod,
    setProfitPeriod,
    setExpensePeriod,
    setDiscountPeriod,
    setStorePeriod,
    setEndInventoryPeriod,
    setStoreView,
    setMuType,
    setCostType,
    setDirectCostType,
    setExpenseType,
    setTagSalesTab,
    handleRegionChange,
    brands
  };
};
