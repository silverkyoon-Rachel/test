import { LucideIcon } from "lucide-react";
import { Card } from "./ui/card";

interface MetricItem {
  label: string;
  value: string;
  change?: string;
  isPositive?: boolean;
}

interface MetricCardProps {
  icon: LucideIcon;
  iconColor: string;
  title: string;
  mainValue: string;
  subtitle?: string;
  badge?: string;
  items?: MetricItem[];
  className?: string;
}

export function MetricCard({
  icon: Icon,
  iconColor,
  title,
  mainValue,
  subtitle,
  badge,
  items,
  className = ""
}: MetricCardProps) {
  return (
    <Card className={`p-4 ${className}`}>
      <div className="flex items-center gap-2 mb-3">
        <div className={`p-1.5 rounded ${iconColor}`}>
          <Icon size={16} className="text-white" />
        </div>
        <span className="text-sm text-gray-600">{title}</span>
        {badge && (
          <span className="ml-auto text-xs bg-blue-600 text-white px-2 py-0.5 rounded">
            {badge}
          </span>
        )}
      </div>
      
      <div className="mb-2">
        <div className="text-blue-600">{mainValue}</div>
        {subtitle && (
          <div className="text-sm text-gray-500 mt-1">{subtitle}</div>
        )}
      </div>

      {items && items.length > 0 && (
        <div className="space-y-1 pt-2 border-t border-gray-100">
          {items.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center text-sm">
              <span className="text-gray-600">{item.label}</span>
              <div className="flex items-center gap-2">
                <span className="text-gray-900">{item.value}</span>
                {item.change && (
                  <span className={item.isPositive ? "text-red-600" : "text-blue-600"}>
                    {item.change}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
