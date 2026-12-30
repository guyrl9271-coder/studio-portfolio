export type ProjectCategory =
  | "로고 · 브랜딩"
  | "포스터 · 그래픽"
  | "앱 기획 · 개발"
  | "일러스트";

export type ProjectNature = "개인 작업" | "콘셉트" | "외주 작업";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
  nature: ProjectNature;
  summary: string;
  description: string;
  image?: string;
  imageAlt: string;
  deliverables: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: "sample-brand-identity",
    title: "샘플 브랜드 디자인",
    category: "로고 · 브랜딩",
    year: "2026",
    nature: "콘셉트",
    summary: "깔끔한 글씨체와 여백을 중심으로 만든 로고 및 브랜드 콘셉트입니다.",
    description: "실제 작업 사진으로 교체하기 전 표시되는 예시 항목입니다.",
    imageAlt: "샘플 브랜드 디자인 이미지",
    deliverables: ["로고", "컬러 가이드"],
  },
  {
    slug: "editorial-poster-series",
    title: "연간 포스터 캘린더",
    category: "포스터 · 그래픽",
    year: "2026",
    nature: "개인 작업",
    summary: "한 장으로 한 해 일정을 한눈에 볼 수 있는 포스터형 달력입니다.",
    description: "실제 인쇄물 사진으로 교체해 사용하세요.",
    imageAlt: "연간 포스터 캘린더 이미지",
    deliverables: ["포스터", "달력 레이아웃"],
  },
  {
    slug: "digital-product-app",
    title: "모바일 일정 관리 앱",
    category: "앱 기획 · 개발",
    year: "2026",
    nature: "개인 작업",
    summary: "근무표나 일정을 쉽게 정리할 수 있도록 만든 앱입니다.",
    description: "실제 앱 화면 이미지로 교체해 사용하세요.",
    imageAlt: "모바일 일정 관리 앱 이미지",
    deliverables: ["앱 기획", "화면 디자인", "개발"],
  },
  {
    slug: "visual-illustration-study",
    title: "일러스트 작업 모음",
    category: "일러스트",
    year: "2026",
    nature: "개인 작업",
    summary: "단순한 형태와 색감으로 그린 일러스트 작업입니다.",
    description: "실제 일러스트 이미지로 교체해 사용하세요.",
    imageAlt: "일러스트 작업 모음 이미지",
    deliverables: ["일러스트"],
  },
];