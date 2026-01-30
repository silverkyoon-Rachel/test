import React from 'react';
import { Check } from 'lucide-react';
import { Region } from '../../types';

interface FilterBarProps {
  regions: Region[];
  selectedRegion: Region;
  onRegionChange: (region: Region) => void;
  brands: string[];
  selectedBrand: string;
  onBrandChange: (brand: string) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  regions,
  selectedRegion,
  onRegionChange,
  brands,
  selectedBrand,
  onBrandChange
}) => {
  return (
    <div className="mb-6">
      <div className="bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 rounded-xl shadow-lg p-6 border border-blue-100/50">
        <div className="space-y-4">
          {/* 지역 선택 */}
          <div className="flex items-center gap-3">
            <h3 className="text-sm font-semibold text-gray-700">지역</h3>
            {regions.map((region) => (
              <button
                key={region}
                onClick={() => onRegionChange(region)}
                className={`group relative px-5 py-2.5 rounded-lg font-semibold transition-all duration-300 ${
                  selectedRegion === region
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50 scale-105'
                    : 'bg-white text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:shadow-md border border-gray-200 hover:border-purple-300'
                }`}
              >
                <span className="flex items-center gap-2">
                  {selectedRegion === region && (
                    <Check className="w-4 h-4 animate-in zoom-in duration-200" />
                  )}
                  {region}
                </span>
                {selectedRegion === region && (
                  <div className="absolute inset-0 rounded-lg bg-white/20 animate-pulse"></div>
                )}
              </button>
            ))}
          </div>

          {/* 브랜드 선택 */}
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="text-sm font-semibold text-gray-700">브랜드</h3>
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => onBrandChange(brand)}
                className={`group relative px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  selectedBrand === brand
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/50 scale-105'
                    : 'bg-white text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:shadow-md border border-gray-200 hover:border-blue-300'
                }`}
              >
                <span className="flex items-center gap-2">
                  {selectedBrand === brand && (
                    <Check className="w-4 h-4 animate-in zoom-in duration-200" />
                  )}
                  {brand}
                </span>
                {selectedBrand === brand && (
                  <div className="absolute inset-0 rounded-xl bg-white/20 animate-pulse"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
