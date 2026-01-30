import { BrandsByRegion, Region } from '../types';

// 지역별 브랜드 그룹
export const brandsByRegion: BrandsByRegion = {
  '국내': ['MLB', 'MLB KIDS', 'DISCOVERY', 'DUVETICA', 'SERGIO TACCHINI', 'SUPRA'],
  '중국': ['MLB CHINA', 'DISCOVERY CHINA'],
  '홍콩마카오': ['MLB HK', 'DISCOVERY HK'],
  '대만': ['MLB TW', 'DISCOVERY TW']
};

export const regions: Region[] = ['국내', '중국', '홍콩마카오', '대만'];

// 연월 옵션 생성 (2024년 1월 ~ 2026년 1월)
export const generateYearMonthOptions = () => {
  const options = [];
  for (let year = 2024; year <= 2026; year++) {
    const endMonth = year === 2026 ? 1 : 12;
    for (let month = 1; month <= endMonth; month++) {
      options.push({
        value: `${year}-${String(month).padStart(2, '0')}`,
        label: `${year}년 ${String(month).padStart(2, '0')}월`
      });
    }
  }
  return options;
};

export const yearMonthOptions = generateYearMonthOptions();

// 브랜드가 MLB 계열인지 확인하는 헬퍼 함수
export const isMLBBrand = (brand: string): boolean => {
  return brand === 'MLB' || brand === 'MLB HK' || brand === 'MLB TW' || brand === 'DISCOVERY HK' || brand === 'DISCOVERY TW';
};
