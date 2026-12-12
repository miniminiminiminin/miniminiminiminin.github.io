// 새 글꼴은 맨 앞에 추가합니다. id는 보관함과 공유 링크에 쓰이므로 바꾸지 않습니다.
const fonts = [
  {
    id: "onmaru",
    name: "온마루 본문",
    type: "고딕",
    tags: ["본문", "책", "교과서", "깔끔한", "읽기", "교육", "산세리프", "Onmaru Text"],
    about:
      "작은 글씨에서도 복잡한 받침을 읽기 쉽게 획 사이를 다듬은 본문용 고딕입니다. 교과서와 긴 글에 어울립니다.",
    file: "fonts/onmaru/Onmaru-Fonts.zip",
    faces: [
      {
        name: "Regular",
        file: "fonts/onmaru/OnmaruText-Regular.ttf",
        web: "fonts/onmaru/OnmaruText-Regular.woff2",
      },
      {
        name: "Bold",
        file: "fonts/onmaru/OnmaruText-Bold.ttf",
        web: "fonts/onmaru/OnmaruText-Bold.woff2",
      },
    ],
    specimen: "fonts/onmaru/Onmaru-Specimen.pdf",
    license: { name: "SIL Open Font License 1.1", url: "fonts/onmaru/OFL.txt" },
  },
  {
    id: "banggeut",
    name: "방긋체",
    type: "손글씨",
    tags: ["방긋", "귀여운", "편지", "둥근", "포스터", "제목", "손글씨", "카드", "Banggeut"],
    about:
      "웃는 입꼬리처럼 획이 살짝 휘어지는 손글씨입니다. 짧은 인사말이나 카드에 따뜻한 표정을 더해 보세요.",
    file: "fonts/banggeut/Banggeut-Regular.ttf",
    faces: [{ name: "Regular", file: "fonts/banggeut/Banggeut-Regular.ttf" }],
  },
];
