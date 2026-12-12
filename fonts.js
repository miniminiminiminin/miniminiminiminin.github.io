// 새 글꼴은 맨 앞에 추가합니다. id는 보관함과 공유 링크에 쓰이므로 바꾸지 않습니다.
const fonts = [
  {
    id: "danrak",
    name: "단락",
    type: "제목용",
    tags: ["DANRAK", "게임", "사이버펑크", "절단획", "모듈", "고딕", "SF", "타이틀", "HUD", "한글", "영문"],
    about:
      "사선으로 획을 나눈 Cut은 게임 타이틀에, 획을 이어 그린 Core는 메뉴와 자막에 어울립니다. 한글 11,172자를 담고, 시간이 바뀌어도 타이머가 흔들리지 않도록 숫자 폭을 맞췄습니다.",
    file: "fonts/danrak/DANRAK-1.1.zip",
    faces: [
      { name: "Cut", file: "fonts/danrak/DANRAK-Cut.ttf", web: "fonts/danrak/DANRAK-Cut.woff2" },
      { name: "Core", file: "fonts/danrak/DANRAK-Core.ttf", web: "fonts/danrak/DANRAK-Core.woff2" },
    ],
    preview: "fonts/danrak/preview.html",
    extras: [{ name: "두 서체 묶음 ZIP", file: "fonts/danrak/DANRAK-1.1.zip" }],
    license: { name: "개인·상업용 무료, 게임·앱 내장 허용 · 이용 조건", url: "fonts/danrak/LICENSE.txt" },
  },
  {
    id: "byeolbit16",
    name: "별빛 16",
    type: "픽셀",
    tags: ["별빛", "Byeolbit 16", "한글", "레트로", "게임", "도트", "비트맵", "Pixel", "Bitmap", "RPG"],
    about:
      "레트로 게임의 대화창과 메뉴를 위해 한 픽셀씩 그린 글꼴입니다. 한글 한 칸에 영문 두 글자가 딱 맞아요. 16·32·48px에서 획이 또렷합니다.",
    file: "fonts/byeolbit16/Byeolbit16.ttf",
    faces: [
      {
        name: "Regular",
        file: "fonts/byeolbit16/Byeolbit16.ttf",
        web: "fonts/byeolbit16/Byeolbit16.woff2",
      },
    ],
    preview: "fonts/byeolbit16/preview.html",
    extras: [{ name: "게임용 비트맵 ZIP", file: "fonts/byeolbit16/Byeolbit16-Bitmap.zip" }],
    pixelSize: 16,
  },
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
