# 방긋 글꼴 모음

[공개 사이트](https://miniminiminiminin.github.io/) · GitHub Pages에서 빌드 없이 작동합니다. 아래 목록은 위에서부터 최신순입니다.

## 글꼴 추가

1. fonts 아래에 영문 소문자 이름으로 폴더를 만들고 배포할 파일과 이용 조건을 넣습니다.
2. fonts.js 맨 앞에 아래 형식으로 추가하세요. 한글 이름과 id는 다른 글꼴과 겹치지 않게 정합니다. id는 보관함과 공유 주소에 쓰이므로 나중에 바꾸지 마세요.

~~~js
{
  id: "spring",
  name: "봄체",
  type: "손글씨",
  tags: ["Spring", "편지", "카드"],
  about: "짧은 인사말에 어울리는 글꼴입니다.",
  file: "fonts/spring/Spring.ttf",
  faces: [
    { name: "Regular", file: "fonts/spring/Spring.ttf", web: "fonts/spring/Spring.woff2" }
  ],
  license: { name: "이용 조건", url: "fonts/spring/LICENSE.txt" }
},
~~~

- file은 기본 다운로드 파일입니다. 여러 굵기를 하나로 배포할 때 ZIP 경로를 쓰세요.
- faces에는 굵기별 설치 파일을 넣습니다. web을 생략하면 설치 파일이 미리보기에도 쓰입니다. 첫 번째 굵기가 기본입니다.
- specimen에 PDF 경로를 넣으면 상세 창에서 열 수 있습니다. 이용 조건을 명시할 수 없다면 license를 생략합니다.
- 분류, 검색, 보관함, 다운로드, 상세 창은 자동으로 생성됩니다. 글꼴별 주소는 사이트 뒤에 #font/spring처럼 붙입니다.

## 견본 추가

samples 폴더에 PNG, JPG 또는 WebP 파일을 넣고 samples.js 맨 앞에 한 줄을 추가합니다. font는 fonts.js에 등록한 이름과 같아야 합니다.

~~~js
{font:"온마루 본문",title:"봄날의 관찰 일기",src:"samples/spring.png"},
~~~

## 확인

저장소 루트에서 Node.js로 아래 명령을 실행하면 중복 이름, id, 잘못 연결된 견본, 누락된 파일을 검사합니다.

~~~sh
node check.mjs
python -m http.server 8000 --bind 127.0.0.1
~~~

로컬 주소 http://127.0.0.1:8000/ 에서 검색, 굵기 변경, 견본, 다운로드를 확인하세요. 입력 문장은 브라우저 안에서만 쓰이며 보관함과 보기 방식은 이 브라우저의 로컬 저장소에 남습니다.

온마루 본문은 Noto Sans KR의 파생 서체입니다. [온마루 본문 이용 조건](fonts/onmaru/OFL.txt)

견본 목록은 원본 비율을 유지하며 스크롤할 때마다 다음 24장을 불러옵니다. 목록용 이미지가 없으면 원본을 그대로 씁니다. 새 시안을 여러 장 등록했거나 같은 경로의 원본을 교체했다면 sharp가 설치된 환경에서 `node tools/thumbnails.cjs`를 실행하고 thumbs/의 새 파일과 thumbnails.js를 함께 반영하세요. 확대 보기와 이미지 저장에는 원본을 사용합니다.
