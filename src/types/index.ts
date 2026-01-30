// Store data type
export interface StoreData {
  name: string;
  sales: number;
  profit: number;
  profitRate: number;
  yoy: number;
}

// Year-month option type
export interface YearMonthOption {
  value: string;
  label: string;
}

// Channel insights type
export interface ChannelInsights {
  [key: string]: string[];
}

// Salary detail data type
export interface SalaryDetailData {
  headcount: { before: string; after: string; yoy: string };
  salaryPerPerson: { before: string; after: string; yoy: string };
  note: string;
}

// Insights data for localStorage
export interface InsightsData {
  keyPerformance: string[];
  keyRisk: string[];
  ceoStrategy: string[];
  lastUpdated?: string;
  exportDate?: string;
}

// Region type
export type Region = '국내' | '중국' | '홍콩마카오' | '대만';

// Brands by region type
export interface BrandsByRegion {
  [key: string]: string[];
}

// Period type for filters
export type PeriodType = '당월' | '누적';

// Tab types
export type SalesAnalysisTab = '채널별' | '아이템별' | '성별패턴';
export type ProfitAnalysisTab = '채널별' | '아이템별' | '매장별';
export type ExpenseAnalysisTab = '광고비' | 'VMD/매장보수' | '샘플비';

// UI Toggle states
export interface UIToggleState {
  showSalesDetail: boolean;
  showItemDetail: boolean;
  showProfitDetail: boolean;
  showProfitRateDetail: boolean;
  showItemProfitDetail: boolean;
  showExpenseDetail: boolean;
  showSalaryDetail: boolean;
  showDiscountDetail: boolean;
  showItemDiscountDetail: boolean;
  showStoreDetail: boolean;
  showStoreProfitDetail: boolean;
  showSeasonSalesItemDetail: boolean;
  showMuItemDetail: boolean;
  showAccInventoryDetail: boolean;
  showEndInventoryDetail: boolean;
  showTagSeasonInventoryDetail: boolean;
  showTagSeasonSalesDetail: boolean;
}

// AI Panel open states
export interface AIPanelState {
  openAISales: boolean;
  openAIProfit: boolean;
  openAIExpense: boolean;
  openAIDiscount: boolean;
  openAIStore: boolean;
  openAISeasonSales: boolean;
  openAIMU: boolean;
  openAIAccInventory: boolean;
  openAIEndInventory: boolean;
  openAIHeadcount: boolean;
  openAITagInventory: boolean;
}

// Filter state
export interface FilterState {
  selectedBrand: string;
  selectedRegion: Region;
  selectedYearMonth: string;
  salesPeriod: PeriodType;
  profitPeriod: PeriodType;
  expensePeriod: PeriodType;
  discountPeriod: PeriodType;
  storePeriod: PeriodType;
  endInventoryPeriod: PeriodType;
  storeView: PeriodType;
  muType: '발주' | '매출';
  costType: '발주' | '매출';
  directCostType: PeriodType;
  expenseType: PeriodType;
  tagSalesTab: PeriodType;
}

// Auth state
export interface AuthState {
  isLoggedIn: boolean;
  username: string;
  password: string;
  loginError: string;
}

// Editable insight card props
export interface InsightCardProps {
  title: string;
  icon: string;
  data: string[];
  isEditing: boolean;
  onEdit: () => void;
  onSave: (data: string[]) => void;
  onCancel: () => void;
  gradientClass: string;
  iconColor: string;
  bulletColor: string;
  bulletIcon?: string;
}

// Tab navigation props
export interface TabNavigationProps {
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

// Period selector props
export interface PeriodSelectorProps {
  value: PeriodType;
  onChange: (value: PeriodType) => void;
  color?: string;
}

// Chart data types
export interface YOYChartData {
  month: string;
  [key: string]: number | string | null;
}
