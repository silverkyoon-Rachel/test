import React from 'react';
import { Edit2, Save, X } from 'lucide-react';
import { Textarea } from '../ui/textarea';
import { parseInsightItem } from '../../utils/formatters';

interface InsightCardProps {
  title: string;
  icon: string;
  data: string[];
  tempData: string[];
  isEditing: boolean;
  onStartEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onDataChange: (index: number, value: string) => void;
  gradientClass: string;
  editButtonHoverClass: string;
  bulletColor: string;
  bulletIcon?: string;
  showIndex?: boolean;
}

export const InsightCard: React.FC<InsightCardProps> = ({
  title,
  icon,
  data,
  tempData,
  isEditing,
  onStartEdit,
  onSave,
  onCancel,
  onDataChange,
  gradientClass,
  editButtonHoverClass,
  bulletColor,
  bulletIcon = '•',
  showIndex = false
}) => {
  return (
    <div className={`${gradientClass} rounded-lg p-4 shadow-md relative`}>
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-md font-bold text-gray-900 flex items-center">
          <span className="text-xl mr-2">{icon}</span>
          {title}
        </h4>
        {!isEditing ? (
          <button
            onClick={onStartEdit}
            className={`p-1.5 ${editButtonHoverClass} rounded transition-colors`}
            title="수정"
          >
            <Edit2 className="w-4 h-4" />
          </button>
        ) : (
          <div className="flex gap-1">
            <button
              onClick={onSave}
              className="p-1.5 hover:bg-green-100 rounded transition-colors"
              title="저장"
            >
              <Save className="w-4 h-4 text-green-600" />
            </button>
            <button
              onClick={onCancel}
              className="p-1.5 hover:bg-red-100 rounded transition-colors"
              title="취소"
            >
              <X className="w-4 h-4 text-red-600" />
            </button>
          </div>
        )}
      </div>

      {!isEditing ? (
        <div className="space-y-2 text-sm text-gray-700">
          {data.map((item, index) => {
            const { title: itemTitle, content } = parseInsightItem(item);
            return (
              <div key={index} className="flex items-start">
                <span className={`${bulletColor} font-bold mr-2`}>
                  {showIndex ? `${index + 1}.` : bulletIcon}
                </span>
                <span>
                  {content ? (
                    <>
                      <span className="font-semibold">{itemTitle}:</span> {content}
                    </>
                  ) : (
                    itemTitle
                  )}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-2">
          {tempData.map((item, index) => (
            <Textarea
              key={index}
              value={item}
              onChange={(e) => onDataChange(index, e.target.value)}
              className="text-sm min-h-[60px] resize-none"
              placeholder={`항목 ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
