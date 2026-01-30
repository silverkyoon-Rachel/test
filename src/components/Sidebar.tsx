import { ChevronRight } from "lucide-react";

export function Sidebar() {
  const sections = [
    {
      title: "경영 목표 및 CEO 인사이트",
      items: [
        "핵심 전략",
        "조직별 목표 성과 및 사업계획 추진 현황",
        "경영진 주요 이슈 및 개선방안",
        "경영진 주의 이슈 및 중장기 전략 도출"
      ]
    },
    {
      title: "조직 개요",
      items: [
        "현황",
        "조직 변경 주요 사항",
        "매출액 및 영업 사항",
        "재정상태 주요 지표"
      ]
    },
    {
      title: "CEO 전략 회의",
      items: [
        "중장기 발전 방향 및 전략",
        "주요 이슈 및 개선방안",
        "현안 해결 방안 및 중장기 과제",
        "특수 분야 신규 사업 모델 기획 및 확정"
      ]
    }
  ];

  return (
    <div className="w-72 bg-white border-r border-gray-200 p-6 overflow-y-auto">
      {sections.map((section, idx) => (
        <div key={idx} className="mb-6">
          <h3 className="mb-3 text-gray-700">{section.title}</h3>
          <ul className="space-y-2">
            {section.items.map((item, itemIdx) => (
              <li key={itemIdx} className="flex items-start gap-2 text-sm text-gray-600">
                <ChevronRight size={16} className="mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
