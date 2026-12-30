export interface Service {
  number: string;
  title: string;
  description: string;
}

export const SERVICES: Service[] = [
  {
    number: "01",
    title: "로고 디자인",
    description: "브랜드의 특징이 한눈에 보이는 로고와 워드마크",
  },
  {
    number: "02",
    title: "브랜드 디자인",
    description: "로고에 어울리는 색, 글씨체, 명함, 패키지 등 기본 세트",
  },
  {
    number: "03",
    title: "포스터 · 인쇄물",
    description: "포스터, 리플릿, 캘린더 등 홍보용 그래픽 디자인",
  },
  {
    number: "04",
    title: "앱 기획 · 개발",
    description: "필요한 기능을 정리하고 화면 디자인부터 앱 제작까지",
  },
  {
    number: "05",
    title: "일러스트",
    description: "브랜드나 콘텐츠에 맞는 그림 작업",
  },
];