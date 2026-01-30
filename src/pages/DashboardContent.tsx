import React, { useRef, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, ComposedChart, Legend
} from 'recharts';
import {
  TrendingDown, TrendingUp, ChevronDown, ChevronRight, Sparkles,
  Calendar, Check, Edit2, Save, X, Download, Upload, Copy
} from 'lucide-react';
import { ResizableSheet } from '../components/ResizableSheet';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Textarea } from '../components/ui/textarea';
import { PeriodSelector } from '../components/common/PeriodSelector';
import { TabNavigation } from '../components/common/TabNavigation';

import { storeData } from '../constants/storeData';
import {
  channelYOY, salesItemYOY, inventoryItemYOY, months
} from '../constants/chartData';
import {
  aiSeasonSalesInsights, aiMUInsights, aiAccInventoryInsights,
  aiEndInventoryInsights, aiHeadcountInsights
} from '../constants/insights';

interface DashboardContentProps {
  filters: any;
  uiState: any;
  insightsData: any;
}

export const DashboardContent: React.FC<DashboardContentProps> = ({
  filters,
  uiState,
  insightsData
}) => {
  const chartScrollRef = useRef<HTMLDivElement>(null);

  // Scroll chart to right end on mount
  useEffect(() => {
    if (chartScrollRef.current) {
      chartScrollRef.current.scrollLeft = chartScrollRef.current.scrollWidth;
    }
  }, []);

  return (
    <>
      {/* MLB 브랜드 경영실적 (5개 카드 x 2줄) */}
      <div className="mb-4">
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <span className="text-3xl mr-3">⚾</span>
              {filters.selectedRegion}법인 {filters.selectedBrand.split(' ')[0]} 브랜드 경영실적
            </h2>
            <button
              onClick={uiState.toggleAllDetails}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors text-sm font-semibold"
            >
              <span>{uiState.toggleState.showSalesDetail ? '전체 접기' : '전체 펼치기'}</span>
              {uiState.toggleState.showSalesDetail ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* 첫 번째 줄 - 실판매출, 직접이익, 영업비, 영업이익, 손익요약 */}
          <div className="grid grid-cols-5 gap-4 mb-4">
            {/* 실판매출 카드 */}
            <div className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow min-h-[400px]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="text-2xl mr-2">📊</span>
                  <h3 className="text-sm font-semibold text-gray-600">실판매출</h3>
                </div>
                <ResizableSheet
                  open={uiState.aiPanelState.openAISales}
                  onOpenChange={uiState.setOpenAISales}
                  trigger={
                    <button className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-purple-600 hover:text-purple-800 hover:bg-purple-50 rounded transition-colors">
                      <Sparkles className="w-3 h-3" />
                      AI 분석
                    </button>
                  }
                  title="실판매출 AI 분석"
                  description="AI가 분석한 실판매출 인사이트와 권장사항입니다."
                >
                  <div className="space-y-4">
                    <TabNavigation
                      tabs={['채널별', '아이템별', '성별패턴']}
                      activeTab={uiState.salesAnalysisTab}
                      onTabChange={(tab) => uiState.setSalesAnalysisTab(tab as any)}
                    />

                    {/* AI Sales Analysis Content */}
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-800 mb-2">
                        {uiState.salesAnalysisTab} 매출 분석
                      </h4>
                      <p className="text-sm text-blue-700">
                        {uiState.salesAnalysisTab === '채널별' && '채널별 매출 구성 및 전년 대비 변화를 분석합니다.'}
                        {uiState.salesAnalysisTab === '아이템별' && '아이템별 매출 현황과 트렌드를 분석합니다.'}
                        {uiState.salesAnalysisTab === '성별패턴' && '성별에 따른 구매 패턴을 분석합니다.'}
                      </p>
                    </div>
                  </div>
                </ResizableSheet>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-gray-800">17,236K</div>
                    <div className="text-sm text-gray-500">HKD</div>
                  </div>
                  <PeriodSelector
                    value={filters.salesPeriod}
                    onChange={filters.setSalesPeriod}
                    color="blue"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-1 rounded text-xs font-semibold bg-red-100 text-red-600">
                  YOY 85%
                </span>
                <span className="text-xs text-gray-500">전년비 ▼2,992K</span>
              </div>

              {/* Channel breakdown */}
              <div className="border-t pt-3">
                <button
                  onClick={() => uiState.setShowSalesDetail(!uiState.toggleState.showSalesDetail)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center w-full justify-between"
                >
                  <span>국가/채널별 상세</span>
                  {uiState.toggleState.showSalesDetail ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              </div>

              {uiState.toggleState.showSalesDetail && (
                <div className="mt-3 pt-3 border-t">
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border-collapse">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="text-left py-2 px-3 font-semibold text-gray-700 border border-gray-200">국가</th>
                          <th className="text-center py-2 px-3 font-semibold text-gray-700 border border-gray-200">HK</th>
                          <th className="text-center py-2 px-3 font-semibold text-gray-700 border border-gray-200">MC</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-orange-50">
                          <td className="py-2 px-3 text-gray-800 font-semibold border border-gray-200">합계</td>
                          <td className="py-2 px-3 text-right font-semibold text-gray-900 border border-gray-200">
                            <div className="flex items-center justify-end gap-2">
                              <span>12,530</span>
                              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-red-100 text-red-600">83%</span>
                            </div>
                          </td>
                          <td className="py-2 px-3 text-right font-semibold text-gray-900 border border-gray-200">
                            <div className="flex items-center justify-end gap-2">
                              <span>4,706</span>
                              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-red-100 text-red-600">89%</span>
                            </div>
                          </td>
                        </tr>
                        <tr className="bg-white hover:bg-gray-50">
                          <td className="py-2 px-3 text-gray-700 border border-gray-200">오프라인</td>
                          <td className="py-2 px-3 text-right font-medium text-gray-900 border border-gray-200">
                            <div className="flex items-center justify-end gap-2">
                              <span>7,494</span>
                              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-red-100 text-red-600">71%</span>
                            </div>
                          </td>
                          <td className="py-2 px-3 text-right font-medium text-gray-900 border border-gray-200">
                            <div className="flex items-center justify-end gap-2">
                              <span>4,706</span>
                              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-red-100 text-red-600">89%</span>
                            </div>
                          </td>
                        </tr>
                        <tr className="bg-white hover:bg-gray-50">
                          <td className="py-2 px-3 text-gray-700 border border-gray-200">온라인</td>
                          <td className="py-2 px-3 text-right font-medium text-gray-900 border border-gray-200">
                            <div className="flex items-center justify-end gap-2">
                              <span>5,036</span>
                              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-green-100 text-green-600">118%</span>
                            </div>
                          </td>
                          <td className="py-2 px-3 text-right font-medium text-gray-400 border border-gray-200">-</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* 직접이익 카드 */}
            <div className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow min-h-[400px]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="text-2xl mr-2">💰</span>
                  <h3 className="text-sm font-semibold text-gray-600">직접이익</h3>
                </div>
                <ResizableSheet
                  open={uiState.aiPanelState.openAIProfit}
                  onOpenChange={uiState.setOpenAIProfit}
                  trigger={
                    <button className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-purple-600 hover:text-purple-800 hover:bg-purple-50 rounded transition-colors">
                      <Sparkles className="w-3 h-3" />
                      AI 분석
                    </button>
                  }
                  title="직접이익 AI 분석"
                  description="AI가 분석한 직접이익 인사이트입니다."
                >
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-2">직접이익 분석</h4>
                      <p className="text-sm text-green-700">
                        채널별, 아이템별 직접이익률 현황과 개선 방안을 제시합니다.
                      </p>
                    </div>
                  </div>
                </ResizableSheet>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-gray-800">2,963K</div>
                    <div className="text-sm text-gray-500">HKD (이익률 17.2%)</div>
                  </div>
                  <PeriodSelector
                    value={filters.profitPeriod}
                    onChange={filters.setProfitPeriod}
                    color="green"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-1 rounded text-xs font-semibold bg-red-100 text-red-600">
                  YOY 58%
                </span>
                <span className="text-xs text-gray-500">전년비 ▼2,182K</span>
              </div>

              {/* Profit detail toggle */}
              <div className="border-t pt-3">
                <button
                  onClick={() => uiState.setShowProfitDetail(!uiState.toggleState.showProfitDetail)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center w-full justify-between"
                >
                  <span>국가/채널별 상세</span>
                  {uiState.toggleState.showProfitDetail ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              </div>

              {uiState.toggleState.showProfitDetail && (
                <div className="mt-3 pt-3 border-t">
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border-collapse">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="text-left py-2 px-3 font-semibold text-gray-700 border border-gray-200">국가</th>
                          <th className="text-center py-2 px-3 font-semibold text-gray-700 border border-gray-200">HK</th>
                          <th className="text-center py-2 px-3 font-semibold text-gray-700 border border-gray-200">MC</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-orange-50">
                          <td className="py-2 px-3 text-gray-800 font-semibold border border-gray-200">합계</td>
                          <td className="py-2 px-3 text-right font-semibold text-gray-900 border border-gray-200">
                            <div className="flex items-center justify-end gap-2">
                              <span>2,294</span>
                              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-red-100 text-red-600">55%</span>
                            </div>
                          </td>
                          <td className="py-2 px-3 text-right font-semibold text-gray-900 border border-gray-200">
                            <div className="flex items-center justify-end gap-2">
                              <span>669</span>
                              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-red-100 text-red-600">70%</span>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* 영업비 카드 */}
            <div className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow min-h-[400px]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="text-2xl mr-2">📈</span>
                  <h3 className="text-sm font-semibold text-gray-600">영업비</h3>
                </div>
                <ResizableSheet
                  open={uiState.aiPanelState.openAIExpense}
                  onOpenChange={uiState.setOpenAIExpense}
                  trigger={
                    <button className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-purple-600 hover:text-purple-800 hover:bg-purple-50 rounded transition-colors">
                      <Sparkles className="w-3 h-3" />
                      AI 분석
                    </button>
                  }
                  title="영업비 AI 분석"
                  description="AI가 분석한 영업비 인사이트입니다."
                >
                  <div className="space-y-4">
                    <TabNavigation
                      tabs={['광고비', 'VMD/매장보수', '샘플비']}
                      activeTab={uiState.expenseAnalysisTab}
                      onTabChange={(tab) => uiState.setExpenseAnalysisTab(tab as any)}
                    />
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <h4 className="font-semibold text-orange-800 mb-2">
                        {uiState.expenseAnalysisTab} 분석
                      </h4>
                      <p className="text-sm text-orange-700">
                        영업비 항목별 상세 분석을 제공합니다.
                      </p>
                    </div>
                  </div>
                </ResizableSheet>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-gray-800">2,658K</div>
                    <div className="text-sm text-gray-500">HKD</div>
                  </div>
                  <PeriodSelector
                    value={filters.expensePeriod}
                    onChange={filters.setExpensePeriod}
                    color="orange"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-1 rounded text-xs font-semibold bg-red-100 text-red-600">
                  YOY 114%
                </span>
                <span className="text-xs text-gray-500">전년비 ▲324K</span>
              </div>

              <div className="border-t pt-3">
                <button
                  onClick={() => uiState.setShowExpenseDetail(!uiState.toggleState.showExpenseDetail)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center w-full justify-between"
                >
                  <span>비용 항목별 상세</span>
                  {uiState.toggleState.showExpenseDetail ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              </div>

              {uiState.toggleState.showExpenseDetail && (
                <div className="mt-3 pt-3 border-t space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">급여</span>
                    <span className="font-semibold">967K (36%)</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">마케팅비</span>
                    <span className="font-semibold">420K (16%)</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">지급수수료</span>
                    <span className="font-semibold">974K (37%)</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">기타</span>
                    <span className="font-semibold">297K (11%)</span>
                  </div>
                </div>
              )}
            </div>

            {/* 영업이익 카드 */}
            <div className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow min-h-[400px]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="text-2xl mr-2">🎯</span>
                  <h3 className="text-sm font-semibold text-gray-600">영업이익</h3>
                </div>
              </div>

              <div className="mb-3">
                <div className="text-3xl font-bold text-gray-800">17K</div>
                <div className="text-sm text-gray-500">HKD (이익률 0.07%)</div>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-600">
                  흑자전환
                </span>
                <span className="text-xs text-gray-500">전년 △2,070K</span>
              </div>

              <div className="border-t pt-3 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">직접이익</span>
                  <span className="font-semibold text-green-600">2,963K</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">영업비</span>
                  <span className="font-semibold text-red-600">△2,658K</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">공통비</span>
                  <span className="font-semibold text-red-600">△288K</span>
                </div>
                <div className="border-t pt-2 flex justify-between text-xs font-bold">
                  <span>영업이익</span>
                  <span className="text-blue-600">17K</span>
                </div>
              </div>
            </div>

            {/* 손익요약 카드 */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow min-h-[400px]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="text-2xl mr-2">📝</span>
                  <h3 className="text-sm font-semibold text-gray-600">손익요약</h3>
                </div>
                <button
                  onClick={() => uiState.setEditingPLSummary(!uiState.editingPLSummary)}
                  className="p-1.5 hover:bg-indigo-100 rounded transition-colors"
                  title={uiState.editingPLSummary ? "완료" : "수정"}
                >
                  {uiState.editingPLSummary ? (
                    <Save className="w-4 h-4 text-green-600" />
                  ) : (
                    <Edit2 className="w-4 h-4 text-indigo-600" />
                  )}
                </button>
              </div>

              {!uiState.editingPLSummary ? (
                <div className="text-xs text-gray-700 leading-relaxed whitespace-pre-line">
                  {insightsData.plSummaryText}
                </div>
              ) : (
                <Textarea
                  value={insightsData.plSummaryText}
                  onChange={(e) => insightsData.setPLSummaryText(e.target.value)}
                  className="text-xs min-h-[320px] resize-none"
                />
              )}
            </div>
          </div>

          {/* 두 번째 줄 - 시즌판매, M/U, ACC재고, 기말재고, 인원현황 */}
          <div className="grid grid-cols-5 gap-4">
            {/* 시즌판매율 카드 */}
            <div className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="text-2xl mr-2">📅</span>
                  <h3 className="text-sm font-semibold text-gray-600">25FW 판매율</h3>
                </div>
                <ResizableSheet
                  open={uiState.aiPanelState.openAISeasonSales}
                  onOpenChange={uiState.setOpenAISeasonSales}
                  trigger={
                    <button className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-purple-600 hover:text-purple-800 hover:bg-purple-50 rounded transition-colors">
                      <Sparkles className="w-3 h-3" />
                      AI 분석
                    </button>
                  }
                  title="시즌판매율 AI 분석"
                  description="AI가 분석한 시즌판매율 인사이트입니다."
                >
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-800 mb-2">시즌판매율 분석</h4>
                      <ul className="text-sm text-blue-700 space-y-2">
                        {aiSeasonSalesInsights.map((insight, idx) => (
                          <li key={idx}>• {insight}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ResizableSheet>
              </div>

              <div className="text-3xl font-bold text-gray-800 mb-1">7.9%</div>
              <div className="text-sm text-gray-500 mb-3">전년 9.7% → 당해 7.9%</div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded text-xs font-semibold bg-red-100 text-red-600">
                  ▼1.8%p
                </span>
              </div>
            </div>

            {/* M/U 카드 */}
            <div className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="text-2xl mr-2">💎</span>
                  <h3 className="text-sm font-semibold text-gray-600">25FW M/U</h3>
                </div>
                <ResizableSheet
                  open={uiState.aiPanelState.openAIMU}
                  onOpenChange={uiState.setOpenAIMU}
                  trigger={
                    <button className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-purple-600 hover:text-purple-800 hover:bg-purple-50 rounded transition-colors">
                      <Sparkles className="w-3 h-3" />
                      AI 분석
                    </button>
                  }
                  title="M/U AI 분석"
                  description="AI가 분석한 M/U 인사이트입니다."
                >
                  <div className="space-y-4">
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <h4 className="font-semibold text-purple-800 mb-2">M/U 분석</h4>
                      <ul className="text-sm text-purple-700 space-y-2">
                        {aiMUInsights.map((insight, idx) => (
                          <li key={idx}>• {insight}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ResizableSheet>
              </div>

              <div className="flex items-center gap-3 mb-2">
                <PeriodSelector
                  value={filters.muType as any}
                  onChange={(val) => filters.setMuType(val as any)}
                  color="purple"
                />
              </div>

              <div className="text-3xl font-bold text-gray-800 mb-1">
                {filters.muType === '발주' ? '5.15' : '5.27'}
              </div>
              <div className="text-sm text-gray-500 mb-3">
                전년 {filters.muType === '발주' ? '5.41' : '5.57'}
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded text-xs font-semibold bg-red-100 text-red-600">
                  ▼{filters.muType === '발주' ? '0.26' : '0.30'}
                </span>
              </div>
            </div>

            {/* ACC 재고주수 카드 */}
            <div className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="text-2xl mr-2">📦</span>
                  <h3 className="text-sm font-semibold text-gray-600">ACC 재고주수</h3>
                </div>
                <ResizableSheet
                  open={uiState.aiPanelState.openAIAccInventory}
                  onOpenChange={uiState.setOpenAIAccInventory}
                  trigger={
                    <button className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-purple-600 hover:text-purple-800 hover:bg-purple-50 rounded transition-colors">
                      <Sparkles className="w-3 h-3" />
                      AI 분석
                    </button>
                  }
                  title="ACC 재고주수 AI 분석"
                  description="AI가 분석한 재고주수 인사이트입니다."
                >
                  <div className="space-y-4">
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <h4 className="font-semibold text-orange-800 mb-2">재고주수 분석</h4>
                      <ul className="text-sm text-orange-700 space-y-2">
                        {aiAccInventoryInsights.map((insight, idx) => (
                          <li key={idx}>• {insight}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ResizableSheet>
              </div>

              <div className="text-3xl font-bold text-gray-800 mb-1">35.63주</div>
              <div className="text-sm text-gray-500 mb-3">전년 30.20주</div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded text-xs font-semibold bg-red-100 text-red-600">
                  ▲5.43주
                </span>
              </div>
            </div>

            {/* 기말재고 카드 */}
            <div className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="text-2xl mr-2">🏭</span>
                  <h3 className="text-sm font-semibold text-gray-600">기말재고</h3>
                </div>
                <ResizableSheet
                  open={uiState.aiPanelState.openAIEndInventory}
                  onOpenChange={uiState.setOpenAIEndInventory}
                  trigger={
                    <button className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-purple-600 hover:text-purple-800 hover:bg-purple-50 rounded transition-colors">
                      <Sparkles className="w-3 h-3" />
                      AI 분석
                    </button>
                  }
                  title="기말재고 AI 분석"
                  description="AI가 분석한 기말재고 인사이트입니다."
                >
                  <div className="space-y-4">
                    <div className="p-4 bg-teal-50 rounded-lg">
                      <h4 className="font-semibold text-teal-800 mb-2">기말재고 분석</h4>
                      <ul className="text-sm text-teal-700 space-y-2">
                        {aiEndInventoryInsights.map((insight, idx) => (
                          <li key={idx}>• {insight}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ResizableSheet>
              </div>

              <div className="text-3xl font-bold text-gray-800 mb-1">3,449.6억</div>
              <div className="text-sm text-gray-500 mb-3">전년 3,597.4억</div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-600">
                  ▼4%
                </span>
              </div>
            </div>

            {/* 인원현황 카드 */}
            <div className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="text-2xl mr-2">👥</span>
                  <h3 className="text-sm font-semibold text-gray-600">인원현황</h3>
                </div>
                <ResizableSheet
                  open={uiState.aiPanelState.openAIHeadcount}
                  onOpenChange={uiState.setOpenAIHeadcount}
                  trigger={
                    <button className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-purple-600 hover:text-purple-800 hover:bg-purple-50 rounded transition-colors">
                      <Sparkles className="w-3 h-3" />
                      AI 분석
                    </button>
                  }
                  title="인원현황 AI 분석"
                  description="AI가 분석한 인원현황 인사이트입니다."
                >
                  <div className="space-y-4">
                    <div className="p-4 bg-indigo-50 rounded-lg">
                      <h4 className="font-semibold text-indigo-800 mb-2">인원현황 분석</h4>
                      <ul className="text-sm text-indigo-700 space-y-2">
                        {aiHeadcountInsights.map((insight, idx) => (
                          <li key={idx}>• {insight}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ResizableSheet>
              </div>

              <div className="text-3xl font-bold text-gray-800 mb-1">133명</div>
              <div className="text-sm text-gray-500 mb-3">전년 127명</div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded text-xs font-semibold bg-blue-100 text-blue-600">
                  ▲6명
                </span>
              </div>

              <div className="border-t pt-3 mt-3 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">인당 인건비</span>
                  <span className="font-semibold">5.8백만원</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">인당 매출액</span>
                  <span className="font-semibold">183백만원</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 매장별 실적 테이블 */}
      <div className="mt-4 bg-white rounded-lg shadow-md p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <span className="text-xl mr-2">🏪</span>
            매장별 실적 현황
          </h3>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="매장 검색..."
              value={uiState.storeSearchTerm}
              onChange={(e) => uiState.setStoreSearchTerm(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto max-h-[400px]">
          <table className="w-full text-sm border-collapse">
            <thead className="sticky top-0 bg-gray-100">
              <tr>
                <th className="text-left py-2 px-3 font-semibold text-gray-700 border border-gray-200">매장명</th>
                <th className="text-right py-2 px-3 font-semibold text-gray-700 border border-gray-200">매출</th>
                <th className="text-right py-2 px-3 font-semibold text-gray-700 border border-gray-200">이익</th>
                <th className="text-right py-2 px-3 font-semibold text-gray-700 border border-gray-200">이익률</th>
                <th className="text-right py-2 px-3 font-semibold text-gray-700 border border-gray-200">YOY</th>
              </tr>
            </thead>
            <tbody>
              {storeData
                .filter(store =>
                  !uiState.storeSearchTerm ||
                  store.name.toLowerCase().includes(uiState.storeSearchTerm.toLowerCase())
                )
                .slice(0, 20)
                .map((store, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="py-2 px-3 border border-gray-200">{store.name}</td>
                    <td className="py-2 px-3 text-right border border-gray-200">{store.sales}</td>
                    <td className="py-2 px-3 text-right border border-gray-200">{store.profit}</td>
                    <td className="py-2 px-3 text-right border border-gray-200">
                      <span className={store.profitRate >= 0 ? 'text-green-600' : 'text-red-600'}>
                        {store.profitRate.toFixed(1)}%
                      </span>
                    </td>
                    <td className="py-2 px-3 text-right border border-gray-200">
                      <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                        store.yoy >= 100 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      }`}>
                        {store.yoy}%
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
