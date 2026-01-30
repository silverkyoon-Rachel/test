import { useState, useCallback } from 'react';
import { UIToggleState, AIPanelState, SalesAnalysisTab, ProfitAnalysisTab, ExpenseAnalysisTab } from '../types';

interface UseUIStateReturn {
  // Detail toggle states
  toggleState: UIToggleState;
  setShowSalesDetail: (show: boolean) => void;
  setShowItemDetail: (show: boolean) => void;
  setShowProfitDetail: (show: boolean) => void;
  setShowProfitRateDetail: (show: boolean) => void;
  setShowItemProfitDetail: (show: boolean) => void;
  setShowExpenseDetail: (show: boolean) => void;
  setShowSalaryDetail: (show: boolean) => void;
  setShowDiscountDetail: (show: boolean) => void;
  setShowItemDiscountDetail: (show: boolean) => void;
  setShowStoreDetail: (show: boolean) => void;
  setShowStoreProfitDetail: (show: boolean) => void;
  setShowSeasonSalesItemDetail: (show: boolean) => void;
  setShowMuItemDetail: (show: boolean) => void;
  setShowAccInventoryDetail: (show: boolean) => void;
  setShowEndInventoryDetail: (show: boolean) => void;
  setShowTagSeasonInventoryDetail: (show: boolean) => void;
  setShowTagSeasonSalesDetail: (show: boolean) => void;
  toggleAllDetails: () => void;

  // AI Panel states
  aiPanelState: AIPanelState;
  setOpenAISales: (open: boolean) => void;
  setOpenAIProfit: (open: boolean) => void;
  setOpenAIExpense: (open: boolean) => void;
  setOpenAIDiscount: (open: boolean) => void;
  setOpenAIStore: (open: boolean) => void;
  setOpenAISeasonSales: (open: boolean) => void;
  setOpenAIMU: (open: boolean) => void;
  setOpenAIAccInventory: (open: boolean) => void;
  setOpenAIEndInventory: (open: boolean) => void;
  setOpenAIHeadcount: (open: boolean) => void;
  setOpenAITagInventory: (open: boolean) => void;

  // Tab states
  salesAnalysisTab: SalesAnalysisTab;
  profitAnalysisTab: ProfitAnalysisTab;
  expenseAnalysisTab: ExpenseAnalysisTab;
  setSalesAnalysisTab: (tab: SalesAnalysisTab) => void;
  setProfitAnalysisTab: (tab: ProfitAnalysisTab) => void;
  setExpenseAnalysisTab: (tab: ExpenseAnalysisTab) => void;

  // Editing states
  editingKeyPerformance: boolean;
  editingKeyRisk: boolean;
  editingCeoStrategy: boolean;
  editingPLSummary: boolean;
  editingChannelInsights: { [key: string]: boolean };
  setEditingKeyPerformance: (editing: boolean) => void;
  setEditingKeyRisk: (editing: boolean) => void;
  setEditingCeoStrategy: (editing: boolean) => void;
  setEditingPLSummary: (editing: boolean) => void;
  setEditingChannelInsights: (state: { [key: string]: boolean }) => void;

  // Misc states
  sheetWidth: number;
  setSheetWidth: (width: number) => void;
  expandedItems: { [key: number]: boolean };
  setExpandedItems: (items: { [key: number]: boolean }) => void;
  toggleActionItem: (index: number) => void;
  selectedChannel: string | null;
  setSelectedChannel: (channel: string | null) => void;
  selectedSalesItem: string | null;
  setSelectedSalesItem: (item: string | null) => void;
  selectedInventoryItem: string | null;
  setSelectedInventoryItem: (item: string | null) => void;
  storeSearchTerm: string;
  setStoreSearchTerm: (term: string) => void;
  expandedChannel: string | null;
  setExpandedChannel: (channel: string | null) => void;
}

export const useUIState = (): UseUIStateReturn => {
  // Detail toggle states
  const [showSalesDetail, setShowSalesDetail] = useState(true);
  const [showItemDetail, setShowItemDetail] = useState(true);
  const [showProfitDetail, setShowProfitDetail] = useState(true);
  const [showProfitRateDetail, setShowProfitRateDetail] = useState(false);
  const [showItemProfitDetail, setShowItemProfitDetail] = useState(true);
  const [showExpenseDetail, setShowExpenseDetail] = useState(true);
  const [showSalaryDetail, setShowSalaryDetail] = useState(false);
  const [showDiscountDetail, setShowDiscountDetail] = useState(true);
  const [showItemDiscountDetail, setShowItemDiscountDetail] = useState(true);
  const [showStoreDetail, setShowStoreDetail] = useState(true);
  const [showStoreProfitDetail, setShowStoreProfitDetail] = useState(false);
  const [showSeasonSalesItemDetail, setShowSeasonSalesItemDetail] = useState(false);
  const [showMuItemDetail, setShowMuItemDetail] = useState(false);
  const [showAccInventoryDetail, setShowAccInventoryDetail] = useState(false);
  const [showEndInventoryDetail, setShowEndInventoryDetail] = useState(false);
  const [showTagSeasonInventoryDetail, setShowTagSeasonInventoryDetail] = useState(true);
  const [showTagSeasonSalesDetail, setShowTagSeasonSalesDetail] = useState(false);

  // AI Panel states
  const [openAISales, setOpenAISales] = useState(false);
  const [openAIProfit, setOpenAIProfit] = useState(false);
  const [openAIExpense, setOpenAIExpense] = useState(false);
  const [openAIDiscount, setOpenAIDiscount] = useState(false);
  const [openAIStore, setOpenAIStore] = useState(false);
  const [openAISeasonSales, setOpenAISeasonSales] = useState(false);
  const [openAIMU, setOpenAIMU] = useState(false);
  const [openAIAccInventory, setOpenAIAccInventory] = useState(false);
  const [openAIEndInventory, setOpenAIEndInventory] = useState(false);
  const [openAIHeadcount, setOpenAIHeadcount] = useState(false);
  const [openAITagInventory, setOpenAITagInventory] = useState(false);

  // Tab states
  const [salesAnalysisTab, setSalesAnalysisTab] = useState<SalesAnalysisTab>('채널별');
  const [profitAnalysisTab, setProfitAnalysisTab] = useState<ProfitAnalysisTab>('채널별');
  const [expenseAnalysisTab, setExpenseAnalysisTab] = useState<ExpenseAnalysisTab>('광고비');

  // Editing states
  const [editingKeyPerformance, setEditingKeyPerformance] = useState(false);
  const [editingKeyRisk, setEditingKeyRisk] = useState(false);
  const [editingCeoStrategy, setEditingCeoStrategy] = useState(false);
  const [editingPLSummary, setEditingPLSummary] = useState(false);
  const [editingChannelInsights, setEditingChannelInsights] = useState<{ [key: string]: boolean }>({});

  // Misc states
  const [sheetWidth, setSheetWidth] = useState(540);
  const [expandedItems, setExpandedItems] = useState<{ [key: number]: boolean }>({});
  const [selectedChannel, setSelectedChannel] = useState<string | null>(null);
  const [selectedSalesItem, setSelectedSalesItem] = useState<string | null>(null);
  const [selectedInventoryItem, setSelectedInventoryItem] = useState<string | null>(null);
  const [storeSearchTerm, setStoreSearchTerm] = useState('');
  const [expandedChannel, setExpandedChannel] = useState<string | null>(null);

  // Toggle all details
  const toggleAllDetails = useCallback(() => {
    const newState = !showSalesDetail;
    setShowSalesDetail(newState);
    setShowItemDetail(newState);
    setShowProfitDetail(newState);
    setShowItemProfitDetail(newState);
    setShowExpenseDetail(newState);
    setShowDiscountDetail(newState);
    setShowItemDiscountDetail(newState);
    setShowStoreDetail(newState);
    setShowStoreProfitDetail(newState);
    setShowSeasonSalesItemDetail(newState);
    setShowMuItemDetail(newState);
    setShowAccInventoryDetail(newState);
    setShowEndInventoryDetail(newState);
  }, [showSalesDetail]);

  // Toggle individual action item
  const toggleActionItem = useCallback((index: number) => {
    setExpandedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  }, []);

  // Construct toggle state object
  const toggleState: UIToggleState = {
    showSalesDetail,
    showItemDetail,
    showProfitDetail,
    showProfitRateDetail,
    showItemProfitDetail,
    showExpenseDetail,
    showSalaryDetail,
    showDiscountDetail,
    showItemDiscountDetail,
    showStoreDetail,
    showStoreProfitDetail,
    showSeasonSalesItemDetail,
    showMuItemDetail,
    showAccInventoryDetail,
    showEndInventoryDetail,
    showTagSeasonInventoryDetail,
    showTagSeasonSalesDetail
  };

  // Construct AI panel state object
  const aiPanelState: AIPanelState = {
    openAISales,
    openAIProfit,
    openAIExpense,
    openAIDiscount,
    openAIStore,
    openAISeasonSales,
    openAIMU,
    openAIAccInventory,
    openAIEndInventory,
    openAIHeadcount,
    openAITagInventory
  };

  return {
    toggleState,
    setShowSalesDetail,
    setShowItemDetail,
    setShowProfitDetail,
    setShowProfitRateDetail,
    setShowItemProfitDetail,
    setShowExpenseDetail,
    setShowSalaryDetail,
    setShowDiscountDetail,
    setShowItemDiscountDetail,
    setShowStoreDetail,
    setShowStoreProfitDetail,
    setShowSeasonSalesItemDetail,
    setShowMuItemDetail,
    setShowAccInventoryDetail,
    setShowEndInventoryDetail,
    setShowTagSeasonInventoryDetail,
    setShowTagSeasonSalesDetail,
    toggleAllDetails,
    aiPanelState,
    setOpenAISales,
    setOpenAIProfit,
    setOpenAIExpense,
    setOpenAIDiscount,
    setOpenAIStore,
    setOpenAISeasonSales,
    setOpenAIMU,
    setOpenAIAccInventory,
    setOpenAIEndInventory,
    setOpenAIHeadcount,
    setOpenAITagInventory,
    salesAnalysisTab,
    profitAnalysisTab,
    expenseAnalysisTab,
    setSalesAnalysisTab,
    setProfitAnalysisTab,
    setExpenseAnalysisTab,
    editingKeyPerformance,
    editingKeyRisk,
    editingCeoStrategy,
    editingPLSummary,
    editingChannelInsights,
    setEditingKeyPerformance,
    setEditingKeyRisk,
    setEditingCeoStrategy,
    setEditingPLSummary,
    setEditingChannelInsights,
    sheetWidth,
    setSheetWidth,
    expandedItems,
    setExpandedItems,
    toggleActionItem,
    selectedChannel,
    setSelectedChannel,
    selectedSalesItem,
    setSelectedSalesItem,
    selectedInventoryItem,
    setSelectedInventoryItem,
    storeSearchTerm,
    setStoreSearchTerm,
    expandedChannel,
    setExpandedChannel
  };
};
