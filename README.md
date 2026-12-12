# 방긋 글꼴 모음

GitHub Pages에서 바로 실행됩니다. 별도 빌드가 필요 없습니다.

## 견본 추가

1. samples 폴더에 PNG, JPG 또는 WebP 파일을 넣습니다.
2. samples.js의 배열 안에 다음과 같은 한 줄을 넣습니다. 맨 앞에 넣으면 첫 번째로 표시됩니다.

~~~js
{font:"온마루 본문",title:"봄날의 관찰 일기",src:"samples/spring.png"},
~~~

font에는 온마루 본문 또는 방긋체를 정확히 적습니다. 순서, 개수, 필터, 확대 보기와 저장 링크는 목록을 따릅니다.
새 서체를 추가하는 경우 index.html의 서체 목록과 선택 메뉴, CSS 폰트 선언, app.js의 preview 함수도 함께 변경합니다.

온마루 본문은 Noto Sans KR을 수정한 파생 서체입니다. 배포 조건은 fonts/onmaru/OFL.txt에서 확인하세요.
