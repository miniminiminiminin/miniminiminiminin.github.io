// 새 글꼴은 맨 앞에 추가합니다. id는 보관함과 공유 링크에 쓰이므로 바꾸지 않습니다.
const fonts = [
  {"id": "gilmaru", "name": "길마루", "type": "고딕", "studio": "거리눈", "series": "갈림길", "number": "01", "roles": ["UI·자막", "제목·강조"], "uses": ["간판·안내판", "웹·앱 인터페이스", "영상 자막"], "tones": ["신뢰·정갈", "친근·경쾌"], "tags": ["Gilmaru", "거리눈", "갈림길", "간판·안내판", "웹·앱 인터페이스", "영상 자막", "UI·자막", "제목·강조", "신뢰·정갈", "친근·경쾌", "보행 안내", "둥근 고딕"], "moods": ["신뢰·정갈", "친근·경쾌"], "features": ["여덟 방향 화살표", "기본 고정폭 숫자", "둥근 획 끝"], "about": "낯선 길에서 지명과 거리를 한눈에 읽도록 그린 한영 고딕입니다. 가의 ㄱ은 길게 휘고, 고에서는 짧게 돌며, 각의 받침은 곧게 내립니다. 영문 소문자 l에는 휘는 꼬리를, 숫자 1에는 평평한 밑획을 두었습니다. 두 굵기의 글자 폭이 같아 방향이나 도착 시간을 강조해도 줄 길이가 유지됩니다. 화면에서는 18px 이상을 권합니다.", "file": "fonts/gilmaru/Gilmaru.zip", "faces": [{"name": "Regular", "file": "fonts/gilmaru/Gilmaru-Regular.ttf", "web": "fonts/gilmaru/Gilmaru-Regular.woff2"}, {"name": "Bold", "file": "fonts/gilmaru/Gilmaru-Bold.ttf", "web": "fonts/gilmaru/Gilmaru-Bold.woff2"}], "extras": [{"name": "두 굵기·웹폰트·CSS·라이선스 ZIP", "file": "fonts/gilmaru/Gilmaru.zip"}, {"name": "웹폰트 CSS", "file": "fonts/gilmaru/gilmaru.css"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/gilmaru/OFL.txt"}, "revision": "1.000"},
  {"id": "onkan-sans", "name": "온칸 Sans", "type": "고딕", "studio": "칸셈", "series": "합계선", "number": "01", "roles": ["UI·자막", "숫자·코드"], "uses": ["웹·앱 인터페이스", "표·견적서", "PPT·발표자료"], "tones": ["신뢰·정갈"], "tags": ["Onkan Sans", "온칸", "칸셈", "합계선", "웹·앱 인터페이스", "표·견적서", "PPT·발표자료", "UI·자막", "숫자·코드", "신뢰·정갈"], "moods": ["신뢰·정갈"], "features": ["굵기 간 글자 폭 유지", "기본 고정폭 숫자", "선택형 점 있는 0"], "about": "화면에서 한글과 금액을 함께 읽는 한영 고딕입니다. 1.300에서는 과·귀의 ㄱ과 워·웨의 짧은 획을 따로 설계했습니다. ㅆ과 ㅉ은 가운데 두 획을 이어 그리고, 겹받침 열한 개는 짝마다 폭과 높이를 다르게 배분했습니다. 세 굵기의 글자 폭은 서로 같습니다. 숫자 1은 받침을, 소문자 l은 꼬리를, 대문자 I는 위아래 가로획을 두었습니다. 주문번호는 OpenType zero를 켜면 0에 점이 찍힙니다.", "file": "fonts/onkan-sans/OnkanSans.zip", "faces": [{"name": "Regular", "file": "fonts/onkan-sans/OnkanSans-Regular.ttf", "web": "fonts/onkan-sans/OnkanSans-Regular.woff2"}, {"name": "Medium", "file": "fonts/onkan-sans/OnkanSans-Medium.ttf", "web": "fonts/onkan-sans/OnkanSans-Medium.woff2"}, {"name": "Bold", "file": "fonts/onkan-sans/OnkanSans-Bold.ttf", "web": "fonts/onkan-sans/OnkanSans-Bold.woff2"}], "extras": [{"name": "세 굵기·웹폰트·CSS·라이선스 ZIP", "file": "fonts/onkan-sans/OnkanSans.zip"}, {"name": "웹폰트 CSS", "file": "fonts/onkan-sans/onkan.css"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/onkan-sans/OFL.txt"}, "revision": "1.300"},
  {"id": "balkak-fade", "name": "말끝증발", "type": "디스플레이", "studio": "발칵", "series": "속마음", "number": "03", "roles": ["제목·강조"], "uses": ["영상 자막", "카드뉴스·웹툰", "썸네일"], "tones": ["감성·서정"], "tags": ["Balkak Fade", "발칵", "속마음", "영상 자막", "카드뉴스·웹툰", "썸네일", "제목·강조", "감성·서정"], "moods": ["감성·서정"], "features": ["가는 꼬리", "비스듬한 펜촉", "말끝 두 단계 ss01·ss02"], "about": "첫 획은 꾹 눌러 쓰고 ㄴ의 바닥과 ㅏ의 곁획은 가늘게 흘려보냅니다. 말끝만 골라 작게 내리고 싶을 때는 OpenType 스타일 세트 ss01(92%)과 ss02(80%)를 차례로 적용하세요. 기본 입력에서는 크기를 유지합니다.", "file": "fonts/balkak-fade/BalkakFade.zip", "faces": [{"name": "Regular", "file": "fonts/balkak-fade/BalkakFade-Regular.ttf", "web": "fonts/balkak-fade/BalkakFade-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/balkak-fade/BalkakFade.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/balkak-fade/OFL.txt"}},
  {"id": "balkak-smile", "name": "영업미소", "type": "디스플레이", "studio": "발칵", "series": "속마음", "number": "02", "roles": ["제목·강조"], "uses": ["영상 자막", "카드뉴스·웹툰", "썸네일"], "tones": ["친근·경쾌"], "tags": ["Balkak Smile", "발칵", "속마음", "영상 자막", "카드뉴스·웹툰", "썸네일", "제목·강조", "친근·경쾌"], "moods": ["친근·경쾌"], "features": ["치켜올린 끝획", "둥근 펜촉", "이악물음과 같은 글자 폭"], "about": "마감 1분 전에도 웃어야 하는 날. ㄴ과 ㄷ의 끝을 번쩍 들어 올리고 ㅂ의 아랫획도 입꼬리처럼 휘었습니다. 이악물음과 글자 폭이 같아 같은 자막에서 표정만 바꿀 수 있습니다.", "file": "fonts/balkak-smile/BalkakSmile.zip", "faces": [{"name": "Regular", "file": "fonts/balkak-smile/BalkakSmile-Regular.ttf", "web": "fonts/balkak-smile/BalkakSmile-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/balkak-smile/BalkakSmile.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/balkak-smile/OFL.txt"}},
  {"id": "balkak-clench", "name": "이악물음", "type": "디스플레이", "studio": "발칵", "series": "속마음", "number": "01", "roles": ["제목·강조"], "uses": ["영상 자막", "카드뉴스·웹툰", "썸네일"], "tones": ["강렬·역동"], "tags": ["Balkak Clench", "발칵", "속마음", "영상 자막", "카드뉴스·웹툰", "썸네일", "제목·강조", "강렬·역동"], "moods": ["강렬·역동"], "features": ["사선 절단", "단단한 가로획"], "about": "발칵 속마음 01. “간단한 수정 하나만 더요.”라고 들은 순간의 대답입니다. ㄹ과 ㅂ의 가로획 사이를 좁히고 ㅣ의 밑동을 비스듬히 잘랐습니다. 짧은 자막은 32px와 39px에서도 읽히도록 받침의 흰 공간을 넓혔습니다.", "file": "fonts/balkak-clench/BalkakClench.zip", "faces": [{"name": "Regular", "file": "fonts/balkak-clench/BalkakClench-Regular.ttf", "web": "fonts/balkak-clench/BalkakClench-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/balkak-clench/BalkakClench.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/balkak-clench/OFL.txt"}, "revision": "a241d9b80ebe"},
  {"id": "panic-yell", "name": "비명직전", "type": "디스플레이", "studio": "발칵", "series": "돌발자막", "number": "01", "roles": ["제목·강조"], "uses": ["썸네일", "영상 자막", "카드뉴스·웹툰"], "tones": ["강렬·역동"], "tags": ["Panic Yell", "발칵", "돌발자막", "영상 자막", "썸네일", "카드뉴스·웹툰", "제목·강조", "강렬·역동", "멘붕", "예능", "비명", "대체 글리프"], "moods": ["강렬·역동"], "features": ["꺾인 세로획", "반복 글자 교대"], "about": "발칵 스튜디오의 돌발자막 01. 길게 뻗은 획이 중간에서 덜컥 꺾입니다. “끄아아아악!!!”을 입력해 보세요. 문맥 대체(calt)를 지원하는 편집기에서는 반복되는 아, A, !의 높이와 기울기가 세 박자로 바뀝니다. 짧은 반응 자막에 48px 이상으로 권합니다.", "file": "fonts/panic-yell/PanicYell.zip", "faces": [{"name": "Regular", "file": "fonts/panic-yell/PanicYell-Regular.ttf", "web": "fonts/panic-yell/PanicYell-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/panic-yell/PanicYell.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/panic-yell/OFL.txt"}},
  {"id": "velvet-nocturne", "name": "밤비단", "type": "명조", "tags": ["Velvet Nocturne", "재즈", "공연", "앨범", "포스터", "브랜딩", "한글", "영문", "고급스러운", "우아한", "곡선", "OFL"], "moods": ["우아한", "고급스러운"], "features": ["굵기 대비", "들린 획 끝"], "about": "첫 곡은 자정에 시작합니다. ㅅ의 오른발과 영문 R의 다리가 휘어 오르고, 가느다란 가로획이 굵은 줄기 사이를 잇습니다. 재즈 음반과 공연 포스터에 48px 이상으로 써 보세요.", "file": "fonts/velvet-nocturne/VelvetNocturne.zip", "faces": [{"name": "Regular", "file": "fonts/velvet-nocturne/VelvetNocturne-Regular.ttf", "web": "fonts/velvet-nocturne/VelvetNocturne-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/velvet-nocturne/VelvetNocturne.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/velvet-nocturne/OFL.txt"}},
  {"id": "hangeul-geonchuk", "name": "한글 건축", "type": "제목용", "tags": ["HangeulGeonchuk", "현대미술", "디자인 전시", "실험적인", "지적인", "건축", "한글", "영문", "OFL"], "about": "자소가 독립된 건축 구조처럼 결합합니다. 실험적이고 지적인 인상의 현대미술·디자인 전시용 제목 글꼴입니다.", "file": "fonts/hangeul-geonchuk/HangeulGeonchuk.zip", "faces": [{"name": "Regular", "file": "fonts/hangeul-geonchuk/HangeulGeonchuk-Regular.ttf", "web": "fonts/hangeul-geonchuk/HangeulGeonchuk-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/hangeul-geonchuk/HangeulGeonchuk.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/hangeul-geonchuk/OFL.txt"}, "moods": ["실험적인", "지적인"], "features": ["건축 구조형 자소 결합", "안정된 음절 중심", "자소 인지성 유지"]},
  {"id": "manhwa-yukseong", "name": "만화육성", "type": "손글씨", "tags": ["ManhwaYukseong", "웹툰", "만화", "대사체", "손글씨", "생동감", "한글", "영문", "OFL"], "about": "손으로 그린 만화 대사체입니다. 자연스럽고 생동감 있는 웹툰·만화용 글꼴입니다.", "file": "fonts/manhwa-yukseong/ManhwaYukseong.zip", "faces": [{"name": "Regular", "file": "fonts/manhwa-yukseong/ManhwaYukseong-Regular.ttf", "web": "fonts/manhwa-yukseong/ManhwaYukseong-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/manhwa-yukseong/ManhwaYukseong.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/manhwa-yukseong/OFL.txt"}, "moods": ["자연스러운", "생동감 있는"], "features": ["손으로 그린 대사체", "안정된 음절 중심", "자소 인지성 유지"]},
  {"id": "banggeut-waterlight", "name": "방긋 물빛", "type": "제목용", "tags": ["BanggeutWaterlight", "물빛", "아련함", "투명함", "청량함", "몽환", "곡선", "한글", "영문", "OFL"], "about": "여름의 빛은 물결 위에 오래 머물렀다. 직선의 중심선을 완만한 비대칭 곡선으로 바꾸고 획 두께가 파동처럼 오르내리는 유기적 곡선 디스플레이 서체입니다.", "file": "fonts/banggeut-waterlight/BanggeutWaterlight.zip", "faces": [{"name": "Regular", "file": "fonts/banggeut-waterlight/BanggeutWaterlight-Regular.ttf", "web": "fonts/banggeut-waterlight/BanggeutWaterlight-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/banggeut-waterlight/BanggeutWaterlight.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/banggeut-waterlight/OFL.txt"}, "moods": ["아련한", "청량한"], "features": ["유기적 곡선", "파동 굵기"]},
  {"id": "banggeut-bingyeol", "revision": "a12d239d3337", "name": "방긋 빙열", "type": "디스플레이", "tags": ["빙열", "얼음", "유리", "균열", "면취", "각진", "서늘한", "높은 대비", "한글", "영문", "OFL"], "about": "얼음판의 압력 균열과 유리 면취에서 출발한 디스플레이 서체. 87도 예각 꺾임, 절제된 획 단절, 높은 굵기 대비와 팔각형 ㅇ·ㅎ을 담았습니다. 복잡한 받침도 고정된 음절 영역 안에 배치해 중심과 읽는 흐름을 지킵니다.", "file": "fonts/banggeut-bingyeol/BanggeutBingyeol.zip", "faces": [{"name": "Regular", "file": "fonts/banggeut-bingyeol/BanggeutBingyeol-Regular.ttf", "web": "fonts/banggeut-bingyeol/BanggeutBingyeol-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/banggeut-bingyeol/BanggeutBingyeol.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/banggeut-bingyeol/OFL.txt"}, "moods": ["서늘한", "단단한"], "features": ["87도 꺾임", "팔각형 자소", "높은 대비", "균열 획"]},
  {"id": "banggeut-deulsum", "name": "방긋 들숨", "type": "디스플레이", "tags": ["한글", "유기적", "둥근", "호흡", "한지", "먹", "넓은 속공간", "저대비"], "about": "숨을 들이쉴 때 흉곽이 팽창하는 곡률과 한지에 스미는 먹의 부드러움을 담은 글꼴. 바깥으로 부푸는 둥근 획과 넓은 속공간, 완만하게 가늘어지는 획 끝, 모음의 작은 숨틈이 특징입니다. 일정한 음절 중심과 기준선을 유지하며 복잡한 겹받침도 또렷하게 구성했습니다.", "file": "fonts/banggeut-deulsum/BanggeutDeulsum.zip", "faces": [{"name": "Regular", "file": "fonts/banggeut-deulsum/BanggeutDeulsum-Regular.ttf", "web": "fonts/banggeut-deulsum/BanggeutDeulsum-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/banggeut-deulsum/BanggeutDeulsum.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/banggeut-deulsum/OFL.txt"}, "moods": [], "features": []},
  {"id": "banggeut-jeogiap", "name": "방긋 저기압", "type": "장식용", "tags": ["저기압", "비", "빗방울", "젖은 천", "중력", "낮은 무게중심", "처지는 가로획", "둥근 획끝", "묵직한", "장식용", "한글", "영문", "OFL"], "about": "젖은 천이 중력에 처지는 곡선과 창문에 맺힌 빗방울을 담은 장식용 한글 글꼴. 작은 초성과 넓고 묵직한 받침, 아래로 갈수록 두꺼워지는 획, 좁은 어깨와 넓은 바닥의 ㅇ·ㅎ으로 낮고 안정된 무게중심을 만듭니다.", "file": "fonts/banggeut-jeogiap/BanggeutJeogiap.zip", "faces": [{"name": "Regular", "file": "fonts/banggeut-jeogiap/BanggeutJeogiap-Regular.ttf", "web": "fonts/banggeut-jeogiap/BanggeutJeogiap-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/banggeut-jeogiap/BanggeutJeogiap.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/banggeut-jeogiap/OFL.txt"}, "moods": [], "features": []},
  {"id": "banggeut-jeophim", "revision": "15e62195b46f", "name": "방긋 접힘", "type": "제목용", "tags": ["종이접기", "오르골", "기하학", "다각형", "각진", "경쾌한", "삼각 쐐기", "한글", "영문", "OFL"], "about": "종이를 접으면 작은 음악이 피어납니다. 육각형 ㅇ·ㅎ과 삼각 쐐기 모음, 꺾임 전후로 반전되는 획 굵기가 경쾌한 리듬을 만듭니다.", "file": "fonts/banggeut-jeophim/BanggeutJeophim.zip", "faces": [{"name": "Regular", "file": "fonts/banggeut-jeophim/BanggeutJeophim-Regular.ttf", "web": "fonts/banggeut-jeophim/BanggeutJeophim-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/banggeut-jeophim/BanggeutJeophim.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/banggeut-jeophim/OFL.txt"}, "moods": ["경쾌한", "정갈한"], "features": ["육각형 자소", "삼각 쐐기 모음", "직선 윤곽", "고정폭 숫자"]},
  {"id": "banggeut-jumul", "name": "방긋 주물", "type": "디스플레이", "tags": ["주철", "브루탈리즘", "콘크리트", "초고중량", "직각", "네모틀", "타이틀", "디스플레이"], "about": "주철의 수축과 브루탈리즘 콘크리트 이음새를 담은 초고중량 한글 글꼴. 직선 획 중앙의 미세한 오목함, 날카로운 직각과 철판 같은 블록, 좁고 열린 내부 슬릿이 단단한 인상을 만듭니다. 꽉 찬 네모틀과 촘촘한 자간을 유지하며 복잡한 받침의 속공간을 조절했습니다.", "file": "fonts/banggeut-jumul/BanggeutJumul.zip", "faces": [{"name": "Regular", "file": "fonts/banggeut-jumul/BanggeutJumul-Regular.ttf", "web": "fonts/banggeut-jumul/BanggeutJumul-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/banggeut-jumul/BanggeutJumul.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/banggeut-jumul/OFL.txt"}, "moods": [], "features": []},
  {"id": "banggeut-millap", "revision": "648cfd7c65d9", "name": "방긋 밀랍", "type": "장식체", "tags": ["밀랍", "블랙레터", "좁고 긴", "장평", "높은 대비", "응결", "둥근 획끝", "제목용", "한글", "영문", "OFL"], "about": "밀랍이 굳으며 맺히는 부풀음과 블랙레터의 수직 리듬을 결합한 좁고 긴 제목용 글꼴입니다. 잘록한 세로 기둥과 가는 직선 가로획이 높은 대비를 이루며, ㅅ·ㅈ·ㅊ의 둥글고 도톰한 끝과 각진 ㅇ이 개성을 더합니다. 겹자음과 복합 모음의 간격을 조절해 음절 중심과 자소 인지성을 유지했습니다.", "file": "fonts/banggeut-millap/BanggeutMillap.zip", "faces": [{"name": "Regular", "file": "fonts/banggeut-millap/BanggeutMillap-Regular.ttf", "web": "fonts/banggeut-millap/BanggeutMillap-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/banggeut-millap/BanggeutMillap.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/banggeut-millap/OFL.txt"}, "moods": [], "features": []},
  {"id": "banggeut-mongdol", "revision": "88a8868527f5", "name": "방긋 몽돌", "type": "고딕", "tags": ["몽돌", "젖은 모래", "발자국", "둥근 획끝", "두꺼운 단선", "낮은 무게중심", "잉크트랩", "한글", "영문", "OFL"], "about": "몽돌과 젖은 모래 위 발자국. 둥근 획끝과 납작한 타원, 넓은 받침이 낮고 포근한 중심을 만듭니다.", "file": "fonts/banggeut-mongdol/BanggeutMongdol.zip", "faces": [{"name": "Regular", "file": "fonts/banggeut-mongdol/BanggeutMongdol-Regular.ttf", "web": "fonts/banggeut-mongdol/BanggeutMongdol-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/banggeut-mongdol/BanggeutMongdol.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/banggeut-mongdol/OFL.txt"}, "moods": ["포근한", "묵직한"], "features": ["둥근 획끝", "넓은 받침", "납작한 타원"]},
  {"id": "naite", "name": "방긋 나이테", "type": "디스플레이", "tags": ["BanggeutNaite", "목판", "나뭇결", "나이테", "옹이", "비대칭", "사선 획끝", "불규칙 굵기", "탈네모틀", "한글", "영문", "OFL"], "about": "나뭇결의 옹이를 비켜가는 비대칭 휨과 목판 끌의 저항을 담은 제목용 글꼴. 사선으로 잘린 획끝, 불규칙한 굵기, 중심이 어긋난 ㅇ과 ㅎ의 안팎 윤곽이 나이테의 표정을 만듭니다. 가로·세로 기본 방향과 음절 중심을 유지하고 복잡한 받침의 내부 공간을 조절했습니다.", "file": "fonts/naite/BanggeutNaite.zip", "faces": [{"name": "Regular", "file": "fonts/naite/BanggeutNaite-Regular.ttf", "web": "fonts/naite/BanggeutNaite-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/naite/BanggeutNaite.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/naite/OFL.txt"}, "moods": ["자연스러운", "소박한", "단단한"], "features": ["사선 획끝", "비대칭 휨", "불규칙 굵기"]},
  {"id": "banggeut-yeokkeum", "name": "방긋 엮음", "type": "디스플레이", "tags": ["전통 매듭", "비단실", "S자 곡선", "장력", "우아한", "섬세한", "높은 세로 비례", "좌우 균형", "한글", "영문", "OFL"], "about": "한 올의 마음을 곱게 엮다. 매듭의 단단한 중심과 비단실의 유연한 끝을 담았습니다.", "file": "fonts/banggeut-yeokkeum/BanggeutYeokkeum.zip", "faces": [{"name": "Regular", "file": "fonts/banggeut-yeokkeum/BanggeutYeokkeum-Regular.ttf", "web": "fonts/banggeut-yeokkeum/BanggeutYeokkeum-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/banggeut-yeokkeum/BanggeutYeokkeum.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/banggeut-yeokkeum/OFL.txt"}, "moods": ["우아한", "섬세한"], "features": ["매듭 장력", "S자 곡선", "가느다란 교차부", "15% 가벼운 겹받침", "고정폭 숫자"]},
  {"id": "banggeut-yeongsa", "name": "방긋 영사", "type": "고딕", "tags": ["16mm", "필름", "감열지", "퇴색", "좁은 장평", "고딕", "아날로그", "미세 침식", "한글", "영문", "OFL"], "about": "흔들리는 장면에도 작은 빛은 남는다. 16mm 필름의 떨림과 감열지의 퇴색을 좁고 정직한 고딕 골격에 담았습니다.", "file": "fonts/banggeut-yeongsa/BanggeutYeongsa.zip", "faces": [{"name": "Regular", "file": "fonts/banggeut-yeongsa/BanggeutYeongsa-Regular.ttf", "web": "fonts/banggeut-yeongsa/BanggeutYeongsa-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/banggeut-yeongsa/BanggeutYeongsa.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/banggeut-yeongsa/OFL.txt"}, "moods": ["향수", "담백한"], "features": ["좁은 장평", "음절 단위 상하 진동", "수직 획 미세 침식", "고정폭 숫자"]},
  {"id": "geukjang1920", "revision": "b8327dd3b2ab", "name": "극장1920", "type": "제목", "tags": ["Geukjang1920", "아르데코", "1920년대", "극장", "공연", "웨딩", "초대장", "낭만적인", "화려한", "수직 강조", "계단형", "높은 대비", "한글", "영문", "OFL"], "about": "극장의 높은 기둥과 계단식 장식을 담은 아르데코 제목용 글꼴입니다. 굵은 세로획과 가는 가로획, 계단형 ㅇ과 획끝이 화려하고 낭만적인 분위기를 만듭니다. 복잡한 겹받침은 가볍게 다듬고 음절의 중심과 밑선을 맞춰 공연 포스터와 웨딩 초대장에 어울립니다.", "file": "fonts/geukjang1920/Geukjang1920.zip", "faces": [{"name": "Regular", "file": "fonts/geukjang1920/Geukjang1920-Regular.ttf", "web": "fonts/geukjang1920/Geukjang1920-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/geukjang1920/Geukjang1920.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/geukjang1920/OFL.txt"}, "moods": ["화려한", "낭만적인"], "features": ["수직 강조", "계단형 획끝", "높은 대비"]},
  {"id": "geumbak-hwalja", "revision": "81a50e637369", "name": "금박활자", "type": "명조", "tags": ["GeumbakHwalja", "금박", "고전 활자", "장식적 세리프", "명조", "상장", "초대장", "권위적", "화려한", "한글", "영문", "OFL"], "about": "고전 금속활자의 품격을 담은 장식적 세리프. 가는 가로획과 굵은 세로획, 쐐기형 획끝이 상장과 초대장에 화려하고 권위적인 인상을 더합니다. 겹받침과 복합모음의 공간을 확보하고 음절 중심과 기준선을 일정하게 맞췄습니다.", "file": "fonts/geumbak-hwalja/GeumbakHwalja.zip", "faces": [{"name": "Regular", "file": "fonts/geumbak-hwalja/GeumbakHwalja-Regular.ttf", "web": "fonts/geumbak-hwalja/GeumbakHwalja-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/geumbak-hwalja/GeumbakHwalja.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/geumbak-hwalja/OFL.txt"}, "moods": [], "features": []},
  {"id": "ginjangseon", "name": "긴장선", "type": "제목", "tags": ["Ginjangseon", "액션게임", "e스포츠", "긴박한", "공격적인", "곡선", "날카로운 획끝", "한글", "영문", "OFL"], "about": "활시위처럼 팽팽한 곡선이 날카로운 획끝으로 모입니다. 복잡한 받침에서도 음절 중심을 지키는 액션게임·e스포츠용 제목 글꼴입니다.", "file": "fonts/ginjangseon/Ginjangseon.zip", "faces": [{"name": "Regular", "file": "fonts/ginjangseon/Ginjangseon-Regular.ttf", "web": "fonts/ginjangseon/Ginjangseon-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/ginjangseon/Ginjangseon.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/ginjangseon/OFL.txt"}, "moods": ["긴박한", "역동적인"], "features": ["팽팽한 곡선", "날카로운 획끝", "안정된 음절 중심"]},
  {"id": "hpy-gyegi", "name": "HPY 계기", "type": "고딕", "tags": ["HPYGyegi", "금융", "대시보드", "표", "고정폭 숫자", "열린 속공간", "점 있는 0", "각진", "정갈한", "한글", "영문", "OFL"], "about": "계기판의 단단한 골격을 금융 화면으로 옮긴 한글 고딕입니다. 같은 폭의 숫자, 점이 있는 0, 위가 열린 4, 모서리를 깎은 속공간이 수치를 또렷하게 구분합니다. 복잡한 받침과 쌍자음도 일정한 음절 틀 안에 배치했습니다.", "file": "fonts/hpy-gyegi/HPYGyegi.zip", "faces": [{"name": "Regular", "file": "fonts/hpy-gyegi/HPYGyegi-Regular.ttf", "web": "fonts/hpy-gyegi/HPYGyegi-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/hpy-gyegi/HPYGyegi.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/hpy-gyegi/OFL.txt"}, "moods": [], "features": []},
  {"id": "hpy-gyeokja", "name": "HPY 격자", "type": "고딕", "tags": ["HPYGyeokja", "고정폭", "코딩", "터미널", "격자", "각진", "한글", "영문", "1:2 전각", "OFL"], "about": "각진 격자와 모서리를 깎은 ㅇ이 만드는 코딩·터미널용 고정폭 글꼴. 영문 한 칸과 한글 두 칸의 정렬을 유지하고, 한글 윤곽을 중심 기준으로 6% 줄여 여백을 확보했습니다. 복합모음과 겹받침은 별도 공간에 배치했습니다.", "file": "fonts/hpy-gyeokja/HpyGyeokja.zip", "faces": [{"name": "Regular", "file": "fonts/hpy-gyeokja/HpyGyeokja-Regular.ttf", "web": "fonts/hpy-gyeokja/HpyGyeokja-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/hpy-gyeokja/HpyGyeokja.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/hpy-gyeokja/OFL.txt"}, "moods": ["정갈한", "단단한"], "features": ["고정폭", "각진 획", "사선 숫자 0"]},
  {"id": "hpy-hwalpan", "revision": "ca362bb449f1", "name": "HPY 활판", "type": "명조", "tags": ["HPYHwalpan", "명조", "매거진", "편집", "헤드라인", "고대비", "미세 돌출", "고전적", "우아한", "한글", "영문", "OFL"], "about": "가느다란 가로획과 단단한 세로획의 1:3.2 대비, 짧게 돌출한 부리가 만드는 고전적인 우아함. 음절 중심과 받침의 여백을 다듬은 매거진·편집 헤드라인용 명조입니다.", "file": "fonts/hpy-hwalpan/HPYHwalpan.zip", "faces": [{"name": "Regular", "file": "fonts/hpy-hwalpan/HPYHwalpan-Regular.ttf", "web": "fonts/hpy-hwalpan/HPYHwalpan-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/hpy-hwalpan/HPYHwalpan.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/hpy-hwalpan/OFL.txt"}, "moods": ["고전적인", "우아한"], "features": ["높은 대비", "미세 돌출", "안정적인 기준선"]},
  {"id": "hpy-ijeong", "name": "HPY 이정", "type": "고딕", "tags": ["HPYIjeong", "고딕", "공공 안내", "표지판", "길찾기", "45도 절단", "넓은 간격", "기하학적", "한글", "영문", "OFL"], "about": "공공 안내와 표지판을 위한 기하학적 고딕입니다. 45도 절단으로 방향감을 만들고, 평행한 획 사이를 넓게 열어 멀리서도 자소를 구분하기 쉽게 설계했습니다. 겹받침과 복합 모음에서도 음절의 중심과 기준선을 일정하게 유지합니다.", "file": "fonts/hpy-ijeong/HPYIjeong.zip", "faces": [{"name": "Regular", "file": "fonts/hpy-ijeong/HPYIjeong-Regular.ttf", "web": "fonts/hpy-ijeong/HPYIjeong-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/hpy-ijeong/HPYIjeong.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/hpy-ijeong/OFL.txt"}, "moods": [], "features": []},
  {"id": "hpy-jamakseon", "name": "HPY 자막선", "type": "고딕", "tags": ["HPYJamakseon", "고딕", "영화", "OTT", "자막", "92% 장평", "잉크 트랩", "깊은 교차부 홈", "한글", "영문", "OFL"], "about": "영화·OTT 자막을 위한 92% 장평의 고딕입니다. 깊은 교차부 홈이 획의 뭉침을 덜고, 겹받침과 복합모음에 별도의 공간을 배분해 음절 중심과 기준선을 일정하게 유지합니다.", "file": "fonts/hpy-jamakseon/HPYJamakseon.zip", "faces": [{"name": "Regular", "file": "fonts/hpy-jamakseon/HPYJamakseon-Regular.ttf", "web": "fonts/hpy-jamakseon/HPYJamakseon-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/hpy-jamakseon/HPYJamakseon.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/hpy-jamakseon/OFL.txt"}, "moods": [], "features": []},
  {"id": "hpy-jedo", "name": "HPY 제도", "type": "고딕", "tags": ["HPYJedo", "비즈니스", "PPT", "보고서", "정갈한", "기하학", "미세 챔퍼", "균일한 획", "고정폭 숫자", "한글", "영문", "OFL"], "about": "미세하게 절삭한 모서리와 균일한 획, 각진 원형 자소가 만드는 정갈한 고딕입니다. 음절의 좌우 중심과 기준선을 정돈하고 겹받침·복모음의 여백을 확보해 비즈니스 PPT와 보고서에 명확한 인상을 더합니다. 숫자는 고정폭으로 설계했습니다.", "file": "fonts/hpy-jedo/HPYJedo.zip", "faces": [{"name": "Regular", "file": "fonts/hpy-jedo/HPYJedo-Regular.ttf", "web": "fonts/hpy-jedo/HPYJedo-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/hpy-jedo/HPYJedo.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/hpy-jedo/OFL.txt"}, "moods": ["정갈한", "신뢰감 있는"], "features": ["미세 챔퍼", "고정폭 숫자", "균일한 획"]},
  {"id": "hpy-maedeupgyeol", "name": "HPY 매듭결", "type": "명조", "tags": ["HPYMaedeupgyeol", "본문", "소설", "인문서", "방향성 획끝", "1:1.6 대비", "한글", "영문", "OFL"], "about": "소설과 인문서의 긴 문장을 위한 본문 서체. 방향성 있는 획 끝과 가로·세로 1:1.6의 굵기 대비를 담고, 겹받침과 복합모음의 여백을 조정해 음절 중심과 기준선을 안정적으로 유지합니다.", "file": "fonts/hpy-maedeupgyeol/HPYMaedeupgyeol.zip", "faces": [{"name": "Regular", "file": "fonts/hpy-maedeupgyeol/HPYMaedeupgyeol-Regular.ttf", "web": "fonts/hpy-maedeupgyeol/HPYMaedeupgyeol-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/hpy-maedeupgyeol/HPYMaedeupgyeol.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/hpy-maedeupgyeol/OFL.txt"}, "moods": ["차분한", "단정한"], "features": ["방향성 획끝", "1:1.6 대비", "본문용"]},
  {"id": "hpy-panhyeong", "name": "HPY 판형", "type": "고딕", "tags": ["HPY Panhyeong", "본문", "전문서", "교과서", "실무서", "자소 변별", "균일 농도", "기하학", "고정폭 숫자", "한글", "영문", "OFL"], "about": "전문서·교과서·실무서를 위한 기하학적 본문 고딕. 판을 접은 듯한 모서리와 네모꼴의 ㅇ, 분리한 ㅊ·ㅎ 머리획이 개성을 만듭니다. 일정한 획 농도, 겹받침의 여백, 고정된 음절 배치로 읽는 중심을 지킵니다. I·l·1과 O·0을 구별하고 숫자는 고정폭으로 설계했습니다.", "file": "fonts/hpy-panhyeong/HPY Panhyeong.zip", "faces": [{"name": "Regular", "file": "fonts/hpy-panhyeong/HPY Panhyeong-Regular.ttf", "web": "fonts/hpy-panhyeong/HPY Panhyeong-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/hpy-panhyeong/HPY Panhyeong.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/hpy-panhyeong/OFL.txt"}, "moods": ["정갈한", "차분한"], "features": ["자소 변별", "균일 농도", "고정폭 숫자"]},
  {"id": "hpy-songil", "name": "HPY 손길", "type": "고딕", "tags": ["HPYSongil", "모바일", "UI", "UX", "고딕", "라운드", "외곽 라운딩", "내곽 직선", "기하학", "친근한", "단정한", "고정폭 숫자", "한글", "영문", "OFL"], "about": "바깥 모서리는 둥글게, 안쪽 꺾임은 반듯하게 다듬은 모바일 UI·UX용 한글 고딕입니다. 넓고 낮은 받침, 정돈된 네모 속공간과 일정한 음절 기준선이 손길만의 다정한 인상을 만듭니다. 겹받침과 복합모음의 여백을 별도로 조정했습니다.", "file": "fonts/hpy-songil/HPYSongil.zip", "faces": [{"name": "Regular", "file": "fonts/hpy-songil/HPYSongil-Regular.ttf", "web": "fonts/hpy-songil/HPYSongil-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/hpy-songil/HPYSongil.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/hpy-songil/OFL.txt"}, "moods": [], "features": []},
  {"id": "hpy-sswaegi", "revision": "a18a026acb5f", "name": "HPY 쐐기", "type": "고딕", "tags": ["HPYSswaegi", "쐐기형 마감", "네모틀", "유튜브", "예능", "자막", "강한", "경쾌한", "한글", "영문", "OFL"], "about": "꽉 찬 네모틀에 쐐기처럼 벌어지는 획끝을 더한 유튜브·예능 자막용 글꼴. 각진 ㅇ과 단단한 직선이 강하고 경쾌한 인상을 만들며, 겹받침의 굵기와 공간을 따로 조절해 음절 중심과 기준선을 안정적으로 유지합니다.", "file": "fonts/hpy-sswaegi/HPYSswaegi.zip", "faces": [{"name": "Bold", "file": "fonts/hpy-sswaegi/HPYSswaegi-Bold.ttf", "web": "fonts/hpy-sswaegi/HPYSswaegi-Bold.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/hpy-sswaegi/HPYSswaegi.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/hpy-sswaegi/OFL.txt"}, "moods": [], "features": []},
  {"id": "clear-ice", "revision": "5b533c574b11", "name": "얇은얼음", "type": "명조", "tags": ["Clear Ice", "향수", "유리 공예", "서늘한", "섬세한", "높은 대비", "날카로운 획끝", "한글", "영문", "OFL"], "about": "작은 유리병에 맺힌 서리처럼 얇은 가로획이 단단한 기둥을 잇습니다. ㅅ과 ㅊ의 두 갈래는 안쪽에서 살짝 휘고, 숫자 0은 긴 타원입니다.", "file": "fonts/clear-ice/ClearIce.zip", "faces": [{"name": "Regular", "file": "fonts/clear-ice/ClearIce-Regular.ttf", "web": "fonts/clear-ice/ClearIce-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/clear-ice/ClearIce.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/clear-ice/OFL.txt"}, "moods": ["서늘한", "섬세한"], "features": ["높은 대비", "날카로운 획끝"]},
  {"id": "dial-turn", "name": "돌림판", "type": "고딕", "tags": ["Dial Turn", "오디오", "주파수", "경쾌한", "정갈한", "고정폭 숫자", "둥근 획끝", "한글", "영문", "OFL"], "about": "다이얼을 돌리면 주파수 끝자리만 바뀝니다. 1에서 9까지, 그리고 0도 같은 폭입니다. ㄷ의 아랫변을 짧게 접고 Hz를 낮춰 눈금 안에 넣었습니다.", "file": "fonts/dial-turn/DialTurn.zip", "faces": [{"name": "Regular", "file": "fonts/dial-turn/DialTurn-Regular.ttf", "web": "fonts/dial-turn/DialTurn-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/dial-turn/DialTurn.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/dial-turn/OFL.txt"}, "moods": ["경쾌한", "정갈한"], "features": ["고정폭 숫자", "둥근 획끝"]},
  {"id": "latch-code", "name": "빗장코드", "type": "고딕", "tags": ["Latch Code", "사물함", "인수증", "각진", "묵직한", "또렷한", "단단한", "한글", "영문", "OFL", "사선 숫자 0", "고정폭 숫자"], "about": "왼쪽으로 걸리는 ㄱ, 오른쪽에 턱이 난 ㄴ. 영수증의 0에는 사선을 넣고 Q는 꼬리를 바닥까지 내렸습니다. 사물함을 찾을 때 번호판과 종이를 번갈아 보세요.", "file": "fonts/latch-code/LatchCode.zip", "faces": [{"name": "Regular", "file": "fonts/latch-code/LatchCode-Regular.ttf", "web": "fonts/latch-code/LatchCode-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/latch-code/LatchCode.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/latch-code/OFL.txt"}, "moods": ["단단한", "또렷한"], "features": ["사선 숫자 0", "고정폭 숫자"]},
  {"id": "talk-turn", "name": "말차례", "type": "자막용", "tags": ["Talk Turn", "자막", "한글", "영문", "OFL", "대화", "유튜브", "인터뷰", "말풍선", "브이로그", "두줄", "담백한", "편안한", "낮은중심", "열린속공간", "대화선", "낮은 중심"], "about": "왼쪽에 짧은 대화선을 놓고 두 사람의 말을 한 줄씩 나눕니다. ㄴ과 ㅁ 아래쪽만 가볍게 굴려 줄의 바닥을 맞췄습니다. 물음표는 갈고리 아래에 네모에 가까운 점을 남깁니다.", "file": "fonts/talk-turn/TalkTurn.zip", "faces": [{"name": "Regular", "file": "fonts/talk-turn/TalkTurn-Regular.ttf", "web": "fonts/talk-turn/TalkTurn-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/talk-turn/TalkTurn.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/talk-turn/OFL.txt"}, "moods": ["편안한", "담백한"], "features": ["대화선", "낮은 중심"]},
  {"id": "star-split", "name": "갈림별", "type": "고딕", "tags": ["Star Split", "관측표", "별자리", "각진", "열린 속공간", "차분한", "선명한", "한글", "영문", "OFL"], "about": "북쪽 하늘에 두 점이 보입니다. ㅇ과 ㅎ은 오른쪽 아래를 조금 열었습니다. 시각을 찍는 두 마름모와 각도 위에 세운 짧은 빗금이 밤 기록을 나눕니다.", "file": "fonts/star-split/StarSplit.zip", "faces": [{"name": "Regular", "file": "fonts/star-split/StarSplit-Regular.ttf", "web": "fonts/star-split/StarSplit-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/star-split/StarSplit.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/star-split/OFL.txt"}, "moods": ["선명한", "차분한"], "features": ["각진", "열린 속공간"]},
  {"id": "name-beside", "name": "이름곁", "type": "자막용", "tags": ["Name Beside", "자막", "한글", "영문", "OFL", "인터뷰", "유튜브", "직함", "이름", "명패", "단정한", "전문적인", "좁은폭", "빗면", "지적인", "좁은 폭"], "about": "이름 아래에 긴 소속까지 담는 인터뷰 자막입니다. ㅁ과 ㄷ의 왼쪽 아래를 짧게 잘라 같은 쪽으로 줄을 맞추고, 영문은 꼿꼿한 작은 대문자로 높이를 나눴습니다.", "file": "fonts/name-beside/NameBeside.zip", "faces": [{"name": "Regular", "file": "fonts/name-beside/NameBeside-Regular.ttf", "web": "fonts/name-beside/NameBeside-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/name-beside/NameBeside.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/name-beside/OFL.txt"}, "moods": ["단정한", "지적인"], "features": ["좁은 폭", "빗면"]},
  {"id": "sori-snap", "name": "소리딱", "type": "자막용", "moods": ["경쾌한", "역동적인"], "features": ["둥근끝", "기울임"], "tags": ["Sori Snap", "자막", "한글", "영문", "OFL", "유튜브", "쇼츠", "효과음", "의성어", "의태어", "예능", "경쾌한", "역동적인", "두꺼운", "사선", "또렷한", "둥근끝", "기울임"], "about": "한 박자 늦게 튀어 오르는 쌍자음과 짧게 꺾이는 느낌표로 효과음을 찍습니다. 긴 소리 설명에는 기본 굵기를, 한두 음절의 외침에는 굵은 글씨를 써 보세요.", "file": "fonts/sori-snap/SoriSnap.zip", "faces": [{"name": "Regular", "file": "fonts/sori-snap/SoriSnap-Regular.ttf", "web": "fonts/sori-snap/SoriSnap-Regular.woff2"}, {"name": "Bold", "file": "fonts/sori-snap/SoriSnap-Bold.ttf", "web": "fonts/sori-snap/SoriSnap-Bold.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/sori-snap/SoriSnap.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/sori-snap/OFL.txt"}},
  {"id": "ledger-pair", "name": "나란장", "type": "명조", "moods": ["단정한", "차분한"], "features": ["세로획이굵은", "균형잡힌"], "tags": ["Ledger Pair", "장부", "정산", "표 숫자", "한글", "영문", "OFL", "단정한", "차분한", "세로획이굵은", "균형잡힌", "회계"], "about": "차변과 대변을 한 줄씩 맞춰 읽는 장부용 글씨입니다. 표 숫자 기능을 켜면 숫자와 통화 기호, 퍼센트가 같은 폭을 씁니다. 음수 앞의 빼기 부호는 하이픈보다 깁니다.", "file": "fonts/ledger-pair/LedgerPair.zip", "faces": [{"name": "Regular", "file": "fonts/ledger-pair/LedgerPair-Regular.ttf", "web": "fonts/ledger-pair/LedgerPair-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/ledger-pair/LedgerPair.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/ledger-pair/OFL.txt"}},
  {"id": "measure-cup", "name": "눈금컵", "type": "고딕", "moods": ["정밀한", "단정한"], "features": ["둥근소수점", "숫자"], "tags": ["Measure Cup", "실험", "계량", "단위", "한글", "영문", "OFL", "정밀한", "단정한", "둥근소수점", "숫자", "조리법"], "about": "0.05 mL와 0.5 mL 사이에는 숫자 한 자리의 차이가 있습니다. 소수점은 둥글게 찍고 쉼표는 아래로 길게 내렸습니다. ㅁ과 ㅂ의 밑변에는 컵 속 물처럼 얕은 곡선을 그렸습니다.", "file": "fonts/measure-cup/MeasureCup.zip", "faces": [{"name": "Regular", "file": "fonts/measure-cup/MeasureCup-Regular.ttf", "web": "fonts/measure-cup/MeasureCup-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/measure-cup/MeasureCup.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/measure-cup/OFL.txt"}},
  {"id": "last-stroke", "name": "작별붓", "type": "붓글씨", "moods": ["서정적인", "차분한"], "features": ["긴받침", "가는가로획"], "tags": ["Last Stroke", "속표지", "작별 인사", "기록", "한글", "영문", "OFL", "서정적인", "차분한", "긴받침", "가는가로획", "작별인사", "추모"], "about": "그리운 이름 아래 짧은 인사를 남깁니다. 가로획은 가늘게 열고 받침의 마지막 획을 길게 보냈습니다. 두 해를 잇는 긴 줄표 양옆에 여백이 있습니다.", "file": "fonts/last-stroke/LastStroke.zip", "faces": [{"name": "Regular", "file": "fonts/last-stroke/LastStroke-Regular.ttf", "web": "fonts/last-stroke/LastStroke-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/last-stroke/LastStroke.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/last-stroke/OFL.txt"}},
  {"id": "powder-pencil", "name": "눈밭연필", "type": "손글씨", "moods": ["귀여운", "포근한"], "features": ["쌍자음", "연필"], "tags": ["Powder Pencil", "동화", "대사", "겨울", "한글", "영문", "OFL", "귀여운", "포근한", "쌍자음", "연필", "그림일기"], "about": "발이 쏙 빠졌어. 네 발자국도 이렇게 깊어? 나란한 두 자음은 먼저 딛는 쪽과 뒤따르는 쪽의 높이가 다릅니다. 물음표는 잠시 쉬었다 점을 찍습니다.", "file": "fonts/powder-pencil/PowderPencil.zip", "faces": [{"name": "Regular", "file": "fonts/powder-pencil/PowderPencil-Regular.ttf", "web": "fonts/powder-pencil/PowderPencil-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/powder-pencil/PowderPencil.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/powder-pencil/OFL.txt"}},
  {"id": "door-note", "name": "맞이편지", "type": "손글씨", "moods": ["친근한", "담백한"], "features": ["볼펜", "손편지"], "tags": ["Door Note", "이웃", "택배", "안내 쪽지", "한글", "영문", "OFL", "친근한", "담백한", "볼펜", "손편지", "쪽지", "생활안내"], "about": "안녕하세요. 벨 누르지 말고 문 옆에 두세요. 고맙습니다! 서서 볼펜을 눌러 쓰듯 첫머리를 굵게, 그다음 획은 가볍게 뺐습니다.", "file": "fonts/door-note/DoorNote.zip", "faces": [{"name": "Regular", "file": "fonts/door-note/DoorNote-Regular.ttf", "web": "fonts/door-note/DoorNote-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/door-note/DoorNote.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/door-note/OFL.txt"}},
  {"id": "ladle-note", "name": "국자끝", "type": "손글씨", "moods": ["따뜻한", "친근한"], "features": ["들린획끝", "고정폭숫자"], "tags": ["Ladle Note", "부엌", "조리법", "가족 메모", "한글", "영문", "OFL", "따뜻한", "친근한", "들린획끝", "고정폭숫자"], "about": "한 술만 더 떠 줄까? ㄴ과 ㄷ이 국자처럼 끝에서 올라갑니다. 재료의 양을 나란히 적을 때는 폭을 맞춘 숫자와 반듯한 단위를 써 보세요.", "file": "fonts/ladle-note/LadleNote.zip", "faces": [{"name": "Regular", "file": "fonts/ladle-note/LadleNote-Regular.ttf", "web": "fonts/ladle-note/LadleNote-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/ladle-note/LadleNote.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/ladle-note/OFL.txt"}},
  {"id": "grass-tip", "name": "풀끝펜", "type": "손글씨", "moods": ["섬세한", "담백한"], "features": ["가는획", "연필"], "tags": ["Grass Tip", "식물", "관찰 일지", "채집", "한글", "영문", "OFL", "섬세한", "담백한", "가는획", "연필", "식물일지", "관찰기록"], "about": "5월 6일, 떡잎 사이에 작은 잎이 하나 더 났다. 연필을 살짝 들어 올리듯 획을 마쳤습니다. 날짜를 가르는 빗금 양옆에는 여백을 두었습니다.", "file": "fonts/grass-tip/GrassTip.zip", "faces": [{"name": "Regular", "file": "fonts/grass-tip/GrassTip-Regular.ttf", "web": "fonts/grass-tip/GrassTip-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/grass-tip/GrassTip.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/grass-tip/OFL.txt"}},
  {"id": "pop-panel", "revision": "c3661dd6d9f8", "name": "파열음", "type": "제목", "moods": ["발랄한", "강렬한"], "features": ["부푼곡선", "쌍자음"], "tags": ["Pop Panel", "효과음", "만화", "의성어", "한글", "영문", "OFL", "발랄한", "강렬한", "부푼곡선", "쌍자음", "웹툰"], "about": "혹시 풍선 터지는 소리 들었어요? ㅋㅋ, 팡! 앞의 자음은 작게 웅크리고 뒤의 자음은 부풀어 오릅니다. P와 9가 한껏 볼을 부풀리는 사이 느낌표는 작은 점을 찍습니다.", "file": "fonts/pop-panel/PopPanel.zip", "faces": [{"name": "Regular", "file": "fonts/pop-panel/PopPanel-Regular.ttf", "web": "fonts/pop-panel/PopPanel-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/pop-panel/PopPanel.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/pop-panel/OFL.txt"}},
  {"id": "live-call", "revision": "f668678289ab", "name": "중계석", "type": "제목", "moods": ["역동적인", "선명한"], "features": ["무거운초성", "고정폭숫자"], "tags": ["Live Call", "스포츠", "교체 알림", "생중계", "한글", "영문", "OFL", "역동적인", "선명한", "무거운초성", "고정폭숫자", "중계", "해설"], "about": "동점입니다! 다음 선수는 누구죠? 앞에 모인 첫 자음과 오른쪽으로 물러선 받침이 짧은 해설에 속도를 냅니다. 점수는 숫자가 바뀌어도 같은 자리를 지킵니다.", "file": "fonts/live-call/LiveCall.zip", "faces": [{"name": "Regular", "file": "fonts/live-call/LiveCall-Regular.ttf", "web": "fonts/live-call/LiveCall-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/live-call/LiveCall.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/live-call/OFL.txt"}},
  {"id": "toe-tap", "name": "첫발끝", "type": "손글씨", "moods": ["경쾌한", "섬세한"], "features": ["짧은받침", "가벼운획"], "tags": ["Toe Tap", "무용", "동작 카드", "구령", "한글", "영문", "OFL", "경쾌한", "섬세한", "짧은받침", "가벼운획", "동작"], "about": "하나, 둘, 살짝! 모음 끝은 가볍게 들어 올리고 받침은 발끝처럼 좁게 딛습니다. p와 y는 깊게 내려오고 구령을 세는 숫자는 같은 선에 발을 맞춥니다.", "file": "fonts/toe-tap/ToeTap.zip", "faces": [{"name": "Regular", "file": "fonts/toe-tap/ToeTap-Regular.ttf", "web": "fonts/toe-tap/ToeTap-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/toe-tap/ToeTap.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/toe-tap/OFL.txt"}},
  {"id": "tteollim-set", "name": "떨림판", "type": "제목", "moods": ["리드미컬한", "세련된"], "features": ["가는끝", "사선"], "tags": ["Tteollim Set", "재즈", "공연", "곡목표", "한글", "영문", "OFL", "리드미컬한", "세련된", "가는끝", "사선"], "about": "여덟 마디를 쉬고 다시 들어오는 순간. ㅅ과 ㅈ의 오른쪽 획은 소리가 잦아들듯 끝으로 갈수록 가늘어집니다. 길게 감기는 J와 일찍 멎는 7도 함께 읽어 보세요.", "file": "fonts/tteollim-set/TteollimSet.zip", "faces": [{"name": "Regular", "file": "fonts/tteollim-set/TteollimSet-Regular.ttf", "web": "fonts/tteollim-set/TteollimSet-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/tteollim-set/TteollimSet.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/tteollim-set/OFL.txt"}},
  {"id": "breath-mark", "name": "둥근숨", "type": "고딕", "moods": ["부드러운", "차분한"], "features": ["둥근모서리", "낮은받침"], "tags": ["Breath Mark", "악보", "노랫말", "합창", "한글", "영문", "OFL", "부드러운", "차분한", "둥근모서리", "낮은받침", "자막"], "about": "합창단이 함께 숨을 들이쉬는 순간을 닮은 둥근 글씨입니다. 첫 자음의 높이를 맞추고 받침은 아래로 내려앉혔습니다. 소절 번호의 너비를 통일하고 하이픈과 가사 연장선의 자리를 구분했습니다.", "file": "fonts/breath-mark/BreathMark.zip", "faces": [{"name": "Regular", "file": "fonts/breath-mark/BreathMark-Regular.ttf", "web": "fonts/breath-mark/BreathMark-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/breath-mark/BreathMark.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/breath-mark/OFL.txt"}},
  {"id": "wicklight", "name": "등잔심", "type": "명조", "moods": ["고전적인", "따뜻한"], "features": ["세로강조", "부리"], "tags": ["Wicklight", "책방", "낭독회", "야간", "한글", "영문", "OFL", "고전적인", "따뜻한", "세로강조", "부리", "낭독"], "about": "조용한 밤에 책 한 권을 비추는 등잔을 떠올렸습니다. ㅈ과 ㅊ의 윗획을 띄우고 세로획 아래에 먹을 모았습니다. 시간을 나타내는 콜론은 작은 불씨 모양입니다.", "file": "fonts/wicklight/Wicklight.zip", "faces": [{"name": "Regular", "file": "fonts/wicklight/Wicklight-Regular.ttf", "web": "fonts/wicklight/Wicklight-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/wicklight/Wicklight.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/wicklight/OFL.txt"}},
  {"id": "moraetop-inlet", "name": "모래톱", "type": "제목", "moods": ["시원한", "경쾌한"], "features": ["넓은폭", "납작한원"], "tags": ["Moraetop Inlet", "축제", "바다", "포스터", "한글", "영문", "OFL", "시원한", "경쾌한", "넓은폭", "납작한원"], "about": "썰물 뒤로 드러난 모래섬처럼 글자를 옆으로 넓게 펼쳤습니다. ㄷ과 ㅌ에는 물길을 내고 ㅇ은 납작하게 눕혔습니다. 영문 S는 가운데를 비우고 숫자 2의 끝을 길게 흘렸습니다.", "file": "fonts/moraetop-inlet/MoraetopInlet.zip", "faces": [{"name": "Regular", "file": "fonts/moraetop-inlet/MoraetopInlet-Regular.ttf", "web": "fonts/moraetop-inlet/MoraetopInlet-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/moraetop-inlet/MoraetopInlet.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/moraetop-inlet/OFL.txt"}},
  {"id": "shade-cloth", "name": "차광막", "type": "제목", "moods": ["친근한", "복고풍"], "features": ["휜가로획", "깊은곡선"], "tags": ["Shade Cloth", "시장", "간판", "가격표", "한글", "영문", "OFL", "친근한", "복고풍", "휜가로획", "깊은곡선"], "about": "한낮 과일 가게의 차양처럼 ㅗ와 ㅜ의 가로획이 가운데에서 살짝 내려옵니다. U의 깊은 밑단과 u의 얕은 밑단에 서로 다른 곡선을 그렸습니다.", "file": "fonts/shade-cloth/ShadeCloth.zip", "faces": [{"name": "Regular", "file": "fonts/shade-cloth/ShadeCloth-Regular.ttf", "web": "fonts/shade-cloth/ShadeCloth-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/shade-cloth/ShadeCloth.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/shade-cloth/OFL.txt"}},
  {"id": "sheet-echo", "revision": "504aafdb00e3", "name": "철판소리", "type": "제목", "moods": ["강렬한", "산업적인"], "features": ["각진획", "굵은획"], "tags": ["Sheet Echo", "공연", "포스터", "음반", "한글", "영문", "OFL", "강렬한", "산업적인", "각진획", "굵은획", "금속", "타이틀"], "about": "철판을 두드리는 순간을 굵고 각진 획에 담았습니다. ㅂ 안의 두 칸을 엇갈리게 열고 ㅅ이 바닥을 딛는 자리를 넓혔습니다.", "file": "fonts/sheet-echo/SheetEcho.zip", "faces": [{"name": "Regular", "file": "fonts/sheet-echo/SheetEcho-Regular.ttf", "web": "fonts/sheet-echo/SheetEcho-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/sheet-echo/SheetEcho.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/sheet-echo/OFL.txt"}},
  {"id": "soft-turn", "name": "첫물레", "type": "제목", "moods": ["포근한", "부드러운"], "features": ["둥근하단", "곡선"], "tags": ["Soft Turn", "도예", "공방", "낙관", "한글", "영문", "OFL", "포근한", "부드러운", "둥근하단", "곡선", "공예"], "about": "물레 위에서 손으로 다듬은 그릇의 테두리를 글자로 옮겼습니다. ㅇ은 아래가 넓고 받침은 접시 굽처럼 낮습니다. 영문 O와 달리 숫자 0은 양옆을 똑바로 세웠습니다.", "file": "fonts/soft-turn/SoftTurn.zip", "faces": [{"name": "Regular", "file": "fonts/soft-turn/SoftTurn-Regular.ttf", "web": "fonts/soft-turn/SoftTurn-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/soft-turn/SoftTurn.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/soft-turn/OFL.txt"}},
  {"id": "thread-end", "name": "실매듭", "type": "손글씨", "moods": ["섬세한", "정겨운"], "features": ["매듭", "바늘땀"], "tags": ["Thread End", "수선", "공예", "도안", "한글", "영문", "OFL", "섬세한", "정겨운", "매듭", "바늘땀", "자수", "수예"], "about": "천 안쪽에서 한 땀 되돌아오는 실의 모양을 ㄴ과 ㅌ에 넣었습니다. 실 번호를 찾을 때 구별하기 쉽도록 6과 9를 살짝 열어 놓았습니다.", "file": "fonts/thread-end/ThreadEnd.zip", "faces": [{"name": "Regular", "file": "fonts/thread-end/ThreadEnd-Regular.ttf", "web": "fonts/thread-end/ThreadEnd-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/thread-end/ThreadEnd.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/thread-end/OFL.txt"}},
  {"id": "facing-voices", "name": "양면활자", "type": "고딕", "moods": ["단정한", "지적인"], "features": ["굵기대비", "글줄"], "tags": ["Facing Voices", "대담집", "질문", "답변", "한글", "영문", "OFL", "단정한", "지적인", "굵기대비", "글줄", "대담", "인터뷰"], "about": "두 사람이 마주 앉아 대화하는 대담지용 글꼴입니다. 화자명은 짧고 단단한 Bold로, 긴 답변은 가로획을 내민 Regular로 조판할 수 있습니다.", "file": "fonts/facing-voices/FacingVoices.zip", "faces": [{"name": "Regular", "file": "fonts/facing-voices/FacingVoices-Regular.ttf", "web": "fonts/facing-voices/FacingVoices-Regular.woff2"}, {"name": "Bold", "file": "fonts/facing-voices/FacingVoices-Bold.ttf", "web": "fonts/facing-voices/FacingVoices-Bold.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/facing-voices/FacingVoices.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/facing-voices/OFL.txt"}},
  {"id": "margin-voice", "name": "덧말", "type": "명조", "moods": ["친근한", "정겨운"], "features": ["눌러쓴", "좁은폭"], "tags": ["Margin Voice", "각주", "주석", "윗첨자", "한글", "영문", "OFL", "친근한", "정겨운", "눌러쓴", "좁은폭", "여백메모"], "about": "책 가장자리에 눌러 쓴 메모를 떠올리며 그렸습니다. ㄹ의 가로획과 ㅔ의 기둥 사이를 열고 짧은 부리를 바깥으로 뺐습니다. 윗첨자 숫자와 괄호 안에 놓이는 본문 숫자의 높이를 달리했습니다.", "file": "fonts/margin-voice/MarginVoice.zip", "faces": [{"name": "Regular", "file": "fonts/margin-voice/MarginVoice-Regular.ttf", "web": "fonts/margin-voice/MarginVoice-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/margin-voice/MarginVoice.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/margin-voice/OFL.txt"}},
  {"id": "fold-register", "name": "접지선", "type": "제목", "moods": ["정밀한", "담백한"], "features": ["빗면", "꺾임"], "tags": ["Fold Register", "지도", "방향", "산책", "한글", "영문", "OFL", "정밀한", "담백한", "빗면", "꺾임", "길찾기"], "about": "접힌 종이처럼 모퉁이를 비스듬히 자른 지도용 글꼴입니다. ㄱ과 ㄴ은 돌아서는 안쪽을 열고, N과 W에는 방향이 바뀌는 자리에 짧은 평면을 남겼습니다.", "file": "fonts/fold-register/FoldRegister.zip", "faces": [{"name": "Regular", "file": "fonts/fold-register/FoldRegister-Regular.ttf", "web": "fonts/fold-register/FoldRegister-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/fold-register/FoldRegister.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/fold-register/OFL.txt"}},
  {"id": "rain-column", "name": "세로비", "type": "본문", "moods": ["서정적인", "고요한"], "features": ["긴세로획", "기운가로획"], "tags": ["Rain Column", "세로쓰기", "시집", "책등", "한글", "영문", "OFL", "서정적인", "고요한", "긴세로획", "기운가로획", "비"], "about": "빗물이 유리를 따라 흐르는 모양을 세로획에 담았습니다. 살짝 들린 가로획과 물방울이 맺힌 기둥이 한 줄로 이어집니다. 세로 조판에서 두 자리 숫자는 가로 묶음으로 설정해 보세요.", "file": "fonts/rain-column/RainColumn.zip", "faces": [{"name": "Regular", "file": "fonts/rain-column/RainColumn-Regular.ttf", "web": "fonts/rain-column/RainColumn-Regular.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/rain-column/RainColumn.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/rain-column/OFL.txt"}},
  {
    id: "read-press",
    name: "신문 본문체",
    type: "명조",
    "moods": ["객관적인", "단정한"], "features": ["짧은부리", "두꺼운가로획"], tags: ["Read Press", "읽는 글자", "본문", "한글", "영문", "OFL", "뉴스·시사", "20", "객관적인", "단정한", "짧은부리", "두꺼운가로획", "신문", "기사", "다단편집"],
    about: "두 단으로 나눈 기사와 짧은 지역 소식에 맞춘 글꼴입니다. 가로획을 도톰하게 하고 부리를 짧게 다듬었습니다. ㅣ가 든 글자의 오른쪽 여백을 줄이고, 인용부호와 수치 앞뒤에는 여유를 두었습니다.",
    file: "fonts/read-press/ReadPress.zip",
    faces: [
      { name: "Regular", file: "fonts/read-press/ReadPress-Regular.ttf", web: "fonts/read-press/ReadPress-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-press/ReadPress.zip" }, { name: "두 본문체의 A4 교정지 PDF", file: "samples/Reading-A4.pdf" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-press/OFL.txt" },
  },
  {
    id: "read-primer",
    name: "아동 독서체",
    type: "고딕",
    "moods": ["친근한", "밝은"], "features": ["열린자소", "또렷한받침"], tags: ["Read Primer", "읽는 글자", "본문", "한글", "영문", "OFL", "어린이 교재", "19", "친근한", "밝은", "열린자소", "또렷한받침", "어린이", "교재"],
    about: "쌍자음 사이를 벌리고 받침 위에 여백을 두었습니다. 낱자와 숫자를 동그라미 안에 넣은 학습용 기호 23자를 담았습니다.",
    file: "fonts/read-primer/ReadPrimer.zip",
    faces: [
      { name: "Regular", file: "fonts/read-primer/ReadPrimer-Regular.ttf", web: "fonts/read-primer/ReadPrimer-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-primer/ReadPrimer.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-primer/OFL.txt" },
  },
  {
    id: "read-clarity",
    name: "고대비 접근성체",
    type: "고딕",
    "moods": ["선명한", "힘찬"], "features": ["굵은획", "고대비"], tags: ["Read Clarity", "읽는 글자", "본문", "한글", "영문", "OFL", "저시력 사용자용 UI", "18", "선명한", "힘찬", "굵은획", "고대비", "저시력", "접근성"],
    about: "굵은 글줄에서도 ㅎ과 숫자 8의 속을 넓게 열었습니다. 0 가운데에는 타원형 점을 찍어 영문 O와 구별했습니다.",
    file: "fonts/read-clarity/ReadClarity.zip",
    faces: [
      { name: "Regular", file: "fonts/read-clarity/ReadClarity-Regular.ttf", web: "fonts/read-clarity/ReadClarity-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-clarity/ReadClarity.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-clarity/OFL.txt" },
  },
  {
    id: "read-light",
    name: "잉크 절약체",
    type: "고딕",
    "moods": ["담백한", "가벼운"], "features": ["가는획", "단순한접합"], tags: ["Read Light", "읽는 글자", "본문", "한글", "영문", "OFL", "대량 인쇄", "17", "담백한", "가벼운", "가는획", "단순한접합", "대량인쇄", "유인물"],
    about: "얇은 획으로 인쇄물의 여백을 살렸습니다. ㄹ 가운데 획과 ㅊ의 짧은 꼭지는 주변보다 도톰하게 그렸습니다.",
    file: "fonts/read-light/ReadLight.zip",
    faces: [
      { name: "Regular", file: "fonts/read-light/ReadLight-Regular.ttf", web: "fonts/read-light/ReadLight-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-light/ReadLight.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-light/OFL.txt" },
  },
  {
    "id": "cue-caption",
    "name": "화자막",
    "type": "고딕",
    "moods": ["담백한", "선명한"], "features": ["넓은속공간", "균일한획"], "tags": ["Cue Caption", "영상", "자막", "화자", "소리", "설명", "방송", "편집", "OFL", "담백한", "선명한", "넓은속공간", "균일한획", "유튜브", "대사"],
    "about": "대사와 소리 설명을 두 줄에 함께 쓰는 자막 서체입니다. 한글에는 넓은 속공간을 두고 숫자는 같은 폭으로 그렸습니다. 화자 구분용 꺾쇠와 대괄호, 음표와 말줄임표를 포함합니다.",
    "file": "fonts/cue-caption/CueCaption.zip",
    "faces": [
      {
        "name": "Regular",
        "file": "fonts/cue-caption/CueCaption-Regular.ttf",
        "web": "fonts/cue-caption/CueCaption-Regular.woff2"
      }
    ],
    "extras": [
      {
        "name": "설치용·웹폰트·라이선스 ZIP",
        "file": "fonts/cue-caption/CueCaption.zip"
      }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/cue-caption/OFL.txt"
    }
  },
  {
    id: "read-grid",
    name: "균등 비례체",
    type: "고딕",
    "moods": ["단정한", "정밀한"], "features": ["고정폭", "표"], tags: ["Read Grid", "읽는 글자", "본문", "한글", "영문", "OFL", "표·행정 문서", "16", "단정한", "정밀한", "고정폭", "표", "정렬", "행정문서"],
    about: "한글 한 칸과 영문·숫자 두 자리의 폭을 맞췄습니다. W의 중앙을 낮추고 I의 머리와 발은 넓혔습니다. 표에 넣을 수 있는 ☐와 ✓도 그렸습니다.",
    file: "fonts/read-grid/ReadGrid.zip",
    faces: [
      { name: "Regular", file: "fonts/read-grid/ReadGrid-Regular.ttf", web: "fonts/read-grid/ReadGrid-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-grid/ReadGrid.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-grid/OFL.txt" },
  },
  {"id": "homeward", "revision": "f2f215ea790f", "name": "저녁 안부", "type": "손글씨", "moods": ["서정적인", "따뜻한"], "features": ["필압", "기울임"], "tags": ["Homeward", "편지", "엽서", "붓글씨", "손편지", "OFL", "서정적인", "따뜻한", "필압", "기울임", "일기"], "about": "한 획 안에서 붓을 눌렀다가 가늘게 들어 올립니다. 비스듬히 흐르는 모음과 작게 감아 쓴 ㅇ을 편지 한 줄에 담았습니다.", "file": "fonts/homeward/Homeward.zip", "faces": [{"name": "Regular", "file": "fonts/homeward/Homeward.ttf", "web": "fonts/homeward/Homeward.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/homeward/Homeward.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/homeward/OFL.txt"}},
  {
    "id": "lot-price",
    "name": "묶음값",
    "type": "제목용",
    "moods": ["강렬한", "복고풍"], "features": ["가로강조", "역대비"], "tags": ["Lot Price", "도매", "가격표", "묶음", "단가", "원화", "역대비", "OFL", "강렬한", "복고풍", "가로강조", "고정폭숫자", "시장"],
    "about": "굵은 가로획과 가는 세로획을 조합했습니다. 숫자 폭을 통일하고 천 단위 쉼표는 기준선 아래로 길게 뺐습니다. 한 상자 가격과 낱개 가격을 비교하는 표에 맞췄습니다.",
    "file": "fonts/lot-price/LotPrice.zip",
    "faces": [
      {
        "name": "Regular",
        "file": "fonts/lot-price/LotPrice-Regular.ttf",
        "web": "fonts/lot-price/LotPrice-Regular.woff2"
      }
    ],
    "extras": [
      {
        "name": "설치용·웹폰트·라이선스 ZIP",
        "file": "fonts/lot-price/LotPrice.zip"
      }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/lot-price/OFL.txt"
    }
  },
  {
    id: "read-rhythm",
    name: "자연 비례체",
    type: "고딕",
    "moods": ["자연스러운", "편안한"], "features": ["비례폭", "글자별여백"], tags: ["Read Rhythm", "읽는 글자", "본문", "한글", "영문", "OFL", "개인 블로그", "15", "자연스러운", "편안한", "비례폭", "글자별여백", "블로그", "에세이"],
    about: "ㅣ 하나로 끝나는 글자와 그 아래 받침이 놓이는 글자의 폭을 달리했습니다. ㅘ·ㅙ·ㅚ도 각각 다른 너비로 그려 짧은 문장에 말의 리듬을 담았습니다.",
    file: "fonts/read-rhythm/ReadRhythm.zip",
    faces: [
      { name: "Regular", file: "fonts/read-rhythm/ReadRhythm-Regular.ttf", web: "fonts/read-rhythm/ReadRhythm-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-rhythm/ReadRhythm.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-rhythm/OFL.txt" },
  },
  {"id": "trailmark", "revision": "07cb25fce51f", "name": "산행 표식", "type": "장식용", "moods": ["힘찬", "거친"], "features": ["스텐실", "열린획"], "tags": ["Trailmark", "스텐실", "야외", "산악", "장비", "등산", "OFL", "힘찬", "거친", "열린획", "캠핑"], "about": "배낭과 천막에 찍는 스텐실을 떠올렸습니다. ㅁ과 ㅇ의 위아래에 틈을 남기고, 영문과 숫자도 닫힌 공간을 열어 두었습니다.", "file": "fonts/trailmark/Trailmark.zip", "faces": [{"name": "Regular", "file": "fonts/trailmark/Trailmark.ttf", "web": "fonts/trailmark/Trailmark.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/trailmark/Trailmark.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/trailmark/OFL.txt"}},
  {
    "id": "dim-note",
    "name": "치수선",
    "type": "고딕",
    "moods": ["정밀한", "간결한"], "features": ["가는획", "기울임"], "tags": ["Dim Note", "도면", "기계", "제도", "단위", "공차", "지름", "OFL", "정밀한", "간결한", "가는획", "기울임", "설계"],
    "about": "도면에서 치수와 부품명을 함께 쓰는 가는 오른기울임 글씨입니다. 지름 기호 ⌀는 원을 가로질러 밖으로 뻗고 숫자 0은 세로로 긴 타원입니다. ±, ×, °와 화살표를 포함합니다.",
    "file": "fonts/dim-note/DimNote.zip",
    "faces": [
      {
        "name": "Regular",
        "file": "fonts/dim-note/DimNote-Regular.ttf",
        "web": "fonts/dim-note/DimNote-Regular.woff2"
      }
    ],
    "extras": [
      {
        "name": "설치용·웹폰트·라이선스 ZIP",
        "file": "fonts/dim-note/DimNote.zip"
      }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/dim-note/OFL.txt"
    }
  },
  {
    id: "read-lift",
    name: "고중심 고딕",
    type: "고딕",
    "moods": ["경쾌한", "밝은"], "features": ["높은중심", "짧은획"], tags: ["Read Lift", "읽는 글자", "본문", "한글", "영문", "OFL", "교육 콘텐츠", "14", "경쾌한", "밝은", "높은중심", "짧은획", "교육", "학습지"],
    about: "가로획과 영문 e의 중심을 위로 올려 질문이 경쾌하게 읽히도록 했습니다. 쌍자음 사이를 벌리고 받침의 획을 보강했습니다.",
    file: "fonts/read-lift/ReadLift.zip",
    faces: [
      { name: "Regular", file: "fonts/read-lift/ReadLift-Regular.ttf", web: "fonts/read-lift/ReadLift-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-lift/ReadLift.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-lift/OFL.txt" },
  },
  {
    id: "read-ground",
    name: "저중심 고딕",
    type: "고딕",
    "moods": ["안정적인", "차분한"], "features": ["저중심", "넓은받침"], tags: ["Read Ground", "읽는 글자", "본문", "한글", "영문", "OFL", "공공 안내", "13", "안정적인", "차분한", "저중심", "넓은받침", "공공안내", "표지판"],
    about: "아래로 무게를 두고 ㄴ의 바닥을 단단하게 그렸습니다. 받침 ㄹ과 ㅂ은 안쪽 획을 덜어 긴 안내문에서도 글줄 아래가 지나치게 짙어지지 않도록 했습니다.",
    file: "fonts/read-ground/ReadGround.zip",
    faces: [
      { name: "Regular", file: "fonts/read-ground/ReadGround-Regular.ttf", web: "fonts/read-ground/ReadGround-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-ground/ReadGround.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-ground/OFL.txt" },
  },
  {"id": "keepsake", "revision": "98532b328585", "name": "제비 수놓기", "type": "장식용", "moods": ["정겨운", "섬세한"], "features": ["십자수", "바늘땀"], "tags": ["Keepsake", "자수", "십자수", "공예", "선물", "OFL", "정겨운", "섬세한", "바늘땀"], "about": "작은 십자 땀을 이어 한글과 영문을 수놓았습니다. 직선 길이에 따라 땀 수를 고르고 사선은 실이 겹치지 않게 간격을 조절했습니다.", "file": "fonts/keepsake/Keepsake.zip", "faces": [{"name": "Regular", "file": "fonts/keepsake/Keepsake.ttf", "web": "fonts/keepsake/Keepsake.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/keepsake/Keepsake.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/keepsake/OFL.txt"}},
  {
    "id": "park-deck",
    "name": "주차층",
    "type": "제목용",
    "moods": ["산업적인", "선명한"], "features": ["인라인", "속선"], "tags": ["Park Deck", "주차장", "층수", "구역", "안내", "벽면", "OFL", "산업적인", "선명한", "인라인", "속선"],
    "about": "획 안에 가느다란 빈 선을 넣은 대형 표기용 서체입니다. 획이 몰리는 작은 받침은 실선으로 전환합니다. 지하층 표시 B와 숫자 8은 왼쪽 윤곽으로 구별합니다.",
    "file": "fonts/park-deck/ParkDeck.zip",
    "faces": [
      {
        "name": "Regular",
        "file": "fonts/park-deck/ParkDeck-Regular.ttf",
        "web": "fonts/park-deck/ParkDeck-Regular.woff2"
      }
    ],
    "extras": [
      {
        "name": "설치용·웹폰트·라이선스 ZIP",
        "file": "fonts/park-deck/ParkDeck.zip"
      }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/park-deck/OFL.txt"
    }
  },
  {
    id: "read-air",
    name: "여백 본문체",
    type: "고딕",
    "moods": ["고요한", "시원한"], "features": ["얇은획", "넓은속공간"], tags: ["Read Air", "읽는 글자", "본문", "한글", "영문", "OFL", "명상·인문학", "12", "고요한", "시원한", "얇은획", "넓은속공간", "인문학", "명상"],
    about: "한글의 넓은 여백을 지키며 ㅇ의 양쪽을 받쳐 주고 겹받침이 모인 부분의 먹을 덜었습니다. 영문 e의 열린 부분도 넓어졌습니다.",
    file: "fonts/read-air/ReadAir.zip",
    faces: [
      { name: "Regular", file: "fonts/read-air/ReadAir-Regular.ttf", web: "fonts/read-air/ReadAir-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-air/ReadAir.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-air/OFL.txt" },
  },
  {"id": "bluehour", "revision": "eab6d5d3a7a2", "name": "새벽관", "type": "장식용", "moods": ["세련된", "고요한"], "features": ["네온", "둥근끝"], "tags": ["BlueHour", "재즈", "네온", "야간", "라인", "공연", "OFL", "세련된", "고요한", "둥근끝"], "about": "유리관 하나를 휘어 만든 네온사인처럼 ㄹ이 이어집니다. ㅂ의 가운데와 영문 E의 짧은 획은 살짝 띄워 불빛이 새어 나올 틈을 뒀습니다.", "file": "fonts/bluehour/BlueHour.zip", "faces": [{"name": "Regular", "file": "fonts/bluehour/BlueHour.ttf", "web": "fonts/bluehour/BlueHour.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/bluehour/BlueHour.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/bluehour/OFL.txt"}},
  {
    "id": "lap-time",
    "name": "랩타임",
    "type": "제목용",
    "moods": ["역동적인", "선명한"], "features": ["기울임", "고정폭숫자"], "tags": ["Lap Time", "육상", "수영", "기록", "순위", "스포츠", "OFL", "역동적인", "선명한", "기울임", "고정폭숫자", "기록판"],
    "about": "경기 기록판용 오른기울임 서체입니다. 숫자는 가로폭을 통일하고, 1과 7은 상단의 빗금 길이를 다르게 잡았습니다. 콜론과 소수점은 굵은 점으로 구분합니다.",
    "file": "fonts/lap-time/LapTime.zip",
    "faces": [
      {
        "name": "Regular",
        "file": "fonts/lap-time/LapTime-Regular.ttf",
        "web": "fonts/lap-time/LapTime-Regular.woff2"
      }
    ],
    "extras": [
      {
        "name": "설치용·웹폰트·라이선스 ZIP",
        "file": "fonts/lap-time/LapTime.zip"
      }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/lap-time/OFL.txt"
    }
  },
  {
    id: "read-compact",
    name: "고밀도 본문체",
    type: "고딕",
    "moods": ["간결한", "단정한"], "features": ["좁은폭", "겹받침"], tags: ["Read Compact", "읽는 글자", "본문", "한글", "영문", "OFL", "사전·법전", "11", "간결한", "단정한", "좁은폭", "겹받침", "원문자", "고밀도", "사전", "조문", "법전"],
    about: "좁은 단에 싣는 사전 풀이와 조문을 위한 글꼴입니다. 한글 한 칸을 0.905em으로 넓히고 단어 사이를 띄웠습니다. ①부터 ⑳까지 원문자를 담았습니다.",
    file: "fonts/read-compact/ReadCompact.zip",
    faces: [
      { name: "Regular", file: "fonts/read-compact/ReadCompact-Regular.ttf", web: "fonts/read-compact/ReadCompact-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-compact/ReadCompact.zip" }, { name: "두 본문체의 A4 교정지 PDF", file: "samples/Reading-A4.pdf" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-compact/OFL.txt" },
  },
  {"id": "bumper", "revision": "25957d0442eb", "name": "풍년 목판", "type": "제목용", "moods": ["복고풍", "정겨운"], "features": ["목판", "역대비"], "tags": ["Bumper", "간판", "시장", "목판", "포장", "레트로", "OFL", "복고풍", "정겨운", "역대비", "농산물"], "about": "시장 과일 상자의 상표처럼 가로획에 힘을 실었습니다. 칼이 닿는 모서리를 삐뚤게 깎고, ㅁ과 영문 A는 아래쪽이 넓게 벌어집니다.", "file": "fonts/bumper/Bumper.zip", "faces": [{"name": "Regular", "file": "fonts/bumper/Bumper.ttf", "web": "fonts/bumper/Bumper.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/bumper/Bumper.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/bumper/OFL.txt"}},
  {
    "id": "trace-line",
    "name": "따라선",
    "type": "학습용",
    "moods": ["친근한", "단정한"], "features": ["점선", "둥근끝"], "tags": ["Trace Line", "연습장", "한글", "수업", "따라쓰기", "점선", "OFL", "친근한", "단정한", "둥근끝", "어린이"],
    "about": "연필로 이어 쓸 수 있게 획을 짧은 선으로 나눴습니다. 곡선과 직선의 끝은 둥글고, 소문자 a와 g는 한 층입니다. 48px 이상에서 점선이 분명하게 보입니다.",
    "file": "fonts/trace-line/TraceLine.zip",
    "faces": [
      {
        "name": "Regular",
        "file": "fonts/trace-line/TraceLine-Regular.ttf",
        "web": "fonts/trace-line/TraceLine-Regular.woff2"
      }
    ],
    "extras": [
      {
        "name": "설치용·웹폰트·라이선스 ZIP",
        "file": "fonts/trace-line/TraceLine.zip"
      },
      { "name": "한글과 숫자 쓰기 A4 연습장 PDF", "file": "samples/Trace-A4.pdf" }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/trace-line/OFL.txt"
    }
  },
  {
    id: "read-semi-serif",
    name: "반명조 고딕",
    type: "고딕",
    "moods": ["지적인", "단정한"], "features": ["반명조", "짧은부리"], tags: ["Read Semi Serif", "읽는 글자", "본문", "한글", "영문", "OFL", "전문 출판", "10", "지적인", "단정한", "반명조", "짧은부리", "전문출판", "학술지"],
    about: "ㄱ과 ㅋ은 굽는 지점에서 끝으로 갈수록 가늘어집니다. 영문 n과 h에는 작은 받침선을 두어 도록의 한글 제목과 영문 표기가 이어지도록 했습니다.",
    file: "fonts/read-semi-serif/ReadSemiSerif.zip",
    faces: [
      { name: "Regular", file: "fonts/read-semi-serif/ReadSemiSerif-Regular.ttf", web: "fonts/read-semi-serif/ReadSemiSerif-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-semi-serif/ReadSemiSerif.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-semi-serif/OFL.txt" },
  },
  {"id": "harbor", "revision": "f2aeb745f93f", "name": "밤배 도트", "type": "픽셀", "moods": ["복고풍", "고요한"], "features": ["픽셀", "도트"], "tags": ["Harbor", "픽셀", "인디게임", "전광판", "도트", "OFL", "복고풍", "고요한", "시간표", "게임"], "about": "항구 불빛을 한 칸씩 켜듯 사선을 쌓았습니다. 배 시간표에 쓸 수 있게 숫자 폭을 통일하고 0에 빗금을 넣었습니다.", "file": "fonts/harbor/Harbor.zip", "faces": [{"name": "Regular", "file": "fonts/harbor/Harbor.ttf", "web": "fonts/harbor/Harbor.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/harbor/Harbor.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/harbor/OFL.txt"}},
  {
    "id": "crate-cut",
    "name": "상자판",
    "type": "제목용",
    "moods": ["산업적인", "힘찬"], "features": ["스텐실", "절개"], "tags": ["Crate Cut", "물류", "포장", "창고", "스텐실", "운송", "OFL", "산업적인", "힘찬", "절개"],
    "about": "상자 외부에 품목과 구역을 표시하는 스텐실 서체입니다. ㅁ과 ㅇ, 영문 O와 숫자 0의 윗변과 아랫변을 끊어 바탕이 보이도록 했습니다.",
    "file": "fonts/crate-cut/CrateCut.zip",
    "faces": [
      {
        "name": "Regular",
        "file": "fonts/crate-cut/CrateCut-Regular.ttf",
        "web": "fonts/crate-cut/CrateCut-Regular.woff2"
      }
    ],
    "extras": [
      {
        "name": "설치용·웹폰트·라이선스 ZIP",
        "file": "fonts/crate-cut/CrateCut.zip"
      }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/crate-cut/OFL.txt"
    }
  },
  {
    id: "read-even-serif",
    name: "저대비 명조",
    type: "명조",
    "moods": ["차분한", "담백한"], "features": ["저대비", "두꺼운가로획"], tags: ["Read Even Serif", "읽는 글자", "본문", "한글", "영문", "OFL", "디지털 본문", "09", "차분한", "담백한", "저대비", "두꺼운가로획", "디지털본문", "전자책"],
    about: "가는 가로획에도 힘이 남는 화면용 명조입니다. ㄹ의 세 가로획 간격을 맞추고 ㅌ의 중간 획은 짧은 부리로 맺었습니다.",
    file: "fonts/read-even-serif/ReadEvenSerif.zip",
    faces: [
      { name: "Regular", file: "fonts/read-even-serif/ReadEvenSerif-Regular.ttf", web: "fonts/read-even-serif/ReadEvenSerif-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-even-serif/ReadEvenSerif.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-even-serif/OFL.txt" },
  },
  {"id": "velodrome", "revision": "3932af981889", "name": "한 바퀴", "type": "제목용", "moods": ["역동적인", "경쾌한"], "features": ["기울임", "속도감"], "tags": ["Velodrome", "스포츠", "자전거", "경주", "기울임", "OFL", "역동적인", "경쾌한", "속도감"], "about": "트랙을 도는 자전거처럼 세로획을 앞으로 눕혔습니다. 가로획 뒤로 짧은 꼬리가 남고, ㅇ과 숫자 0은 긴 경기장을 닮았습니다.", "file": "fonts/velodrome/Velodrome.zip", "faces": [{"name": "Regular", "file": "fonts/velodrome/Velodrome.ttf", "web": "fonts/velodrome/Velodrome.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/velodrome/Velodrome.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/velodrome/OFL.txt"}},
  {
    "id": "stack-index",
    "name": "서가색인",
    "type": "고딕",
    "moods": ["지적인", "단정한"], "features": ["장체", "좁은폭"], "tags": ["Stack Index", "도서관", "청구기호", "분류번호", "책등", "색인", "OFL", "지적인", "단정한", "장체", "좁은폭"],
    "about": "책등의 좁은 폭을 쓰는 세로로 긴 글자입니다. 초성 ㄱ은 왼쪽 아래로 길게 휘며 받침 ㄱ은 각을 유지합니다. 청구기호의 1에는 받침선을 넣고 I에는 위아래 가로선을 넣었습니다.",
    "file": "fonts/stack-index/StackIndex.zip",
    "faces": [
      {
        "name": "Regular",
        "file": "fonts/stack-index/StackIndex-Regular.ttf",
        "web": "fonts/stack-index/StackIndex-Regular.woff2"
      }
    ],
    "extras": [
      {
        "name": "설치용·웹폰트·라이선스 ZIP",
        "file": "fonts/stack-index/StackIndex.zip"
      }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/stack-index/OFL.txt"
    }
  },
  {
    id: "read-essay",
    name: "현대 본문 명조",
    type: "명조",
    "moods": ["지적인", "세련된"], "features": ["짧은부리", "절제된곡선"], tags: ["Read Essay", "읽는 글자", "본문", "한글", "영문", "OFL", "에세이·칼럼", "08", "지적인", "세련된", "짧은부리", "절제된곡선", "에세이", "칼럼"],
    about: "에세이와 칼럼을 위한 본문체입니다. ㄴ은 짧은 부리로, ㅇ은 무게가 살짝 기운 곡선으로 마쳤습니다. 영문 e의 가로획과 g의 아랫부분에도 손의 방향을 남겼습니다.",
    file: "fonts/read-essay/ReadEssay.zip",
    faces: [
      { name: "Regular", file: "fonts/read-essay/ReadEssay-Regular.ttf", web: "fonts/read-essay/ReadEssay-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-essay/ReadEssay.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-essay/OFL.txt" },
  },
  {"id": "calyx", "revision": "af32517c77f5", "name": "꽃받침", "type": "명조", "moods": ["우아한", "섬세한"], "features": ["방점", "곡선"], "tags": ["Calyx", "식물", "도감", "꽃", "잡지", "세리프", "OFL", "우아한", "섬세한", "방점", "곡선", "초대장"], "about": "얇은 가로획 끝에 꽃봉오리 모양의 방점을 달았습니다. ㅅ과 ㅈ은 긴 곡선을 타고 내려오고, 영문 세로줄은 아래에서 작게 벌어집니다.", "file": "fonts/calyx/Calyx.zip", "faces": [{"name": "Regular", "file": "fonts/calyx/Calyx.ttf", "web": "fonts/calyx/Calyx.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/calyx/Calyx.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/calyx/OFL.txt"}},
  {
    "id": "mass-dot",
    "name": "계량점",
    "type": "픽셀",
    "moods": ["정밀한", "복고풍"], "features": ["점행렬", "도트"], "tags": ["Mass Dot", "저울", "계량", "단위", "LED", "수치", "OFL", "정밀한", "복고풍", "점행렬", "도트", "숫자", "계량기"],
    "about": "계량 표시창을 위한 점행렬 서체입니다. 소수점과 쉼표의 위치를 달리하고, 숫자와 영문을 동일한 칸에 배열했습니다. kg, g, mL를 한글 품목명과 나란히 쓸 수 있습니다.",
    "file": "fonts/mass-dot/MassDot.zip",
    "faces": [
      {
        "name": "Regular",
        "file": "fonts/mass-dot/MassDot-Regular.ttf",
        "web": "fonts/mass-dot/MassDot-Regular.woff2"
      }
    ],
    "extras": [
      {
        "name": "설치용·웹폰트·라이선스 ZIP",
        "file": "fonts/mass-dot/MassDot.zip"
      }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/mass-dot/OFL.txt"
    }
  },
  {
    id: "read-novel",
    name: "장문 독서 명조",
    type: "명조",
    "moods": ["차분한", "고전적인"], "features": ["부리", "획대비"], tags: ["Read Novel", "읽는 글자", "본문", "한글", "영문", "OFL", "소설·전자책", "07", "차분한", "고전적인", "부리", "획대비", "소설", "전자책", "장문", "독서"],
    about: "긴 대화문에서 따옴표가 첫 글자와 마지막 글자를 가볍게 감싸도록 했습니다. 말줄임표는 글줄 가운데에 놓고 ㄴ의 끝을 붓처럼 살짝 들어 올렸습니다.",
    file: "fonts/read-novel/ReadNovel.zip",
    faces: [
      { name: "Regular", file: "fonts/read-novel/ReadNovel-Regular.ttf", web: "fonts/read-novel/ReadNovel-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-novel/ReadNovel.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-novel/OFL.txt" },
  },
  {"id": "puddle", "revision": "3c3148f1214c", "name": "첨벙이", "type": "손글씨", "moods": ["귀여운", "발랄한"], "features": ["둥근획", "들린획끝"], "tags": ["Puddle", "그림책", "동요", "어린이", "그림일기", "OFL", "귀여운", "발랄한", "둥근획", "들린획끝", "동화"], "about": "빗물에 발을 구를 때처럼 글자의 발끝이 살짝 들립니다. 통통한 동그라미와 아래로 휘는 영문 소문자를 함께 그렸습니다.", "file": "fonts/puddle/Puddle.zip", "faces": [{"name": "Regular", "file": "fonts/puddle/Puddle.ttf", "web": "fonts/puddle/Puddle.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/puddle/Puddle.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/puddle/OFL.txt"}},
  {
    id: "read-micro",
    name: "미세 화면 고딕",
    type: "고딕",
    "moods": ["선명한", "간결한"], "features": ["짧은획", "단순한구조"], tags: ["Read Micro", "읽는 글자", "본문", "한글", "영문", "OFL", "스마트워치·소형 화면", "06", "선명한", "간결한", "짧은획", "단순한구조", "작은화면", "스마트워치"],
    about: "작은 화면에서 획이 모이는 ㄹ과 ㅎ에 여백을 남기고, 숫자 0 가운데에 짧은 막대를 세웠습니다. 시간과 거리가 섞인 운동 기록을 위한 글꼴입니다.",
    file: "fonts/read-micro/ReadMicro.zip",
    faces: [
      { name: "Regular", file: "fonts/read-micro/ReadMicro-Regular.ttf", web: "fonts/read-micro/ReadMicro-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-micro/ReadMicro.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-micro/OFL.txt" },
  },
  {
    "id": "seat-mark",
    "name": "좌석표",
    "type": "제목용",
    "moods": ["단정한", "복고풍"], "features": ["짧은받침", "넓은받침대"], "tags": ["Seat Mark", "입장권", "공연장", "좌석", "티켓", "번호", "OFL", "단정한", "복고풍", "짧은받침", "넓은받침대"],
    "about": "짧은 받침과 넓은 가로 받침대를 붙인 입장권용 서체입니다. B는 곧은 기둥, 8은 두 개의 고리, 0은 사선으로 구분합니다. 숫자는 모두 같은 폭입니다.",
    "file": "fonts/seat-mark/SeatMark.zip",
    "faces": [
      {
        "name": "Regular",
        "file": "fonts/seat-mark/SeatMark-Regular.ttf",
        "web": "fonts/seat-mark/SeatMark-Regular.woff2"
      }
    ],
    "extras": [
      {
        "name": "설치용·웹폰트·라이선스 ZIP",
        "file": "fonts/seat-mark/SeatMark.zip"
      }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/seat-mark/OFL.txt"
    }
  },
  {
    id: "read-open",
    name: "개방형 고딕",
    type: "고딕",
    "moods": ["시원한", "선명한"], "features": ["열린속공간", "넓은여백"], tags: ["Read Open", "읽는 글자", "본문", "한글", "영문", "OFL", "고령자용 UI", "05", "시원한", "선명한", "열린속공간", "넓은여백", "큰글씨", "안내"],
    about: "두 기둥이 있는 ㅐ와 ㅔ는 안쪽 간격을 넓혔습니다. ㅌ의 가운데 획은 짧게, 영문 e의 아래쪽은 더 열고 안내판용 ↔와 ↗를 더했습니다.",
    file: "fonts/read-open/ReadOpen.zip",
    faces: [
      { name: "Regular", file: "fonts/read-open/ReadOpen-Regular.ttf", web: "fonts/read-open/ReadOpen-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-open/ReadOpen.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-open/OFL.txt" },
  },
  {"id": "interlude", "revision": "3864e8a26767", "name": "막간 활자", "type": "제목용", "moods": ["고전적인", "세련된"], "features": ["좁은폭", "빗면"], "tags": ["Interlude", "영화", "티켓", "간판", "상영표", "OFL", "고전적인", "세련된", "좁은폭", "빗면", "입장권"], "about": "영화관 입장권에 찍힌 좁은 활자를 그렸습니다. 네모의 두 모서리를 비스듬히 잘라 내고, 영문 가로획은 허리보다 높게 올렸습니다.", "file": "fonts/interlude/Interlude.zip", "faces": [{"name": "Regular", "file": "fonts/interlude/Interlude.ttf", "web": "fonts/interlude/Interlude.woff2"}], "extras": [{"name": "설치용·웹폰트·라이선스 ZIP", "file": "fonts/interlude/Interlude.zip"}], "license": {"name": "SIL Open Font License 1.1", "url": "fonts/interlude/OFL.txt"}},
  {
    id: "read-precision",
    name: "정밀 고딕",
    type: "고딕",
    "moods": ["정밀한", "단정한"], "features": ["균일한획", "직선"], tags: ["Read Precision", "읽는 글자", "본문", "한글", "영문", "OFL", "기술 문서", "04", "정밀한", "단정한", "균일한획", "직선", "기술문서", "매뉴얼"],
    about: "네모에 가까운 ㅇ과 수평으로 맺는 ㅌ, 작은 네모로 마친 영문 i를 조합했습니다. 기술 문서의 수식에 필요한 ≤ ≥ ≠ √ ∞를 더했습니다.",
    file: "fonts/read-precision/ReadPrecision.zip",
    faces: [
      { name: "Regular", file: "fonts/read-precision/ReadPrecision-Regular.ttf", web: "fonts/read-precision/ReadPrecision-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-precision/ReadPrecision.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-precision/OFL.txt" },
  },
  {
    "id": "neo-mono",
    "name": "네오모노",
    "type": "고딕",
    "moods": ["정밀한", "간결한"], "features": ["고정폭", "격자"], "tags": ["Neo-Mono", "개발", "코딩", "등폭", "코드", "모노스페이스", "터미널", "OFL", "정밀한", "간결한", "고정폭", "격자"],
    "about": "한글 한 글자와 영문 두 글자가 같은 너비를 차지합니다. 격자에 맞춘 획은 끝을 둥글게 마감했습니다. 숫자 0에는 사선을 긋고, 대문자 I와 소문자 l은 발 모양을 달리했습니다.",
    "file": "fonts/neo-mono/NeoMono.zip",
    "faces": [
      {
        "name": "Regular",
        "file": "fonts/neo-mono/NeoMono-Regular.ttf",
        "web": "fonts/neo-mono/NeoMono-Regular.woff2"
      }
    ],
    "extras": [
      {
        "name": "네오모노 글꼴 묶음 ZIP",
        "file": "fonts/neo-mono/NeoMono.zip"
      }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/neo-mono/OFL.txt"
    }
  },
  {
    id: "read-soft",
    name: "소프트 고딕",
    type: "고딕",
    "moods": ["부드러운", "친근한"], "features": ["둥근모서리", "유연한접합"], tags: ["Read Soft", "읽는 글자", "본문", "한글", "영문", "OFL", "일상 서비스", "03", "부드러운", "친근한", "둥근모서리", "유연한접합", "생활서비스", "UI"],
    about: "둥근 ㅁ 안팎과 살짝 휘어진 ㅅ에서 부드러운 촉감이 느껴집니다. 수건을 꺼낼 때 읽는 한 줄 알림처럼 가벼운 문장에 어울립니다.",
    file: "fonts/read-soft/ReadSoft.zip",
    faces: [
      { name: "Regular", file: "fonts/read-soft/ReadSoft-Regular.ttf", web: "fonts/read-soft/ReadSoft-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-soft/ReadSoft.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-soft/OFL.txt" },
  },
  {
    "id": "medium-scale",
    "name": "미디엄스케일",
    "type": "고딕",
    "moods": ["단정한", "자연스러운"], "features": ["휘는획", "들린끝"], "tags": ["Medium Scale", "보고서", "공공문서", "표", "본문", "숫자", "OFL", "단정한", "자연스러운", "휘는획", "들린끝", "출판"],
    "about": "‘기록’의 첫 ㄱ은 안쪽으로 휘고 ‘한’의 받침 ㄴ은 오른쪽 끝에서 조금 올라갑니다. 한글의 평균 무게중심은 글자틀 아래에서 52%에 맞췄습니다. 숫자의 폭이 같아 연도별 실적을 나란히 비교하기 좋습니다.",
    "file": "fonts/medium-scale/MediumScale.zip",
    "faces": [
      {
        "name": "Regular",
        "file": "fonts/medium-scale/MediumScale-Regular.ttf",
        "web": "fonts/medium-scale/MediumScale-Regular.woff2"
      }
    ],
    "extras": [
      {
        "name": "미디엄스케일 글꼴 묶음 ZIP",
        "file": "fonts/medium-scale/MediumScale.zip"
      }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/medium-scale/OFL.txt"
    }
  },
  {
    id: "read-humanist",
    name: "휴머니스트 고딕",
    type: "고딕",
    "moods": ["따뜻한", "자연스러운"], "features": ["열린속공간", "획변화"], tags: ["Read Humanist", "읽는 글자", "본문", "한글", "영문", "OFL", "장문 콘텐츠", "02", "따뜻한", "자연스러운", "열린속공간", "획변화", "긴글", "장문", "독서"],
    about: "걸음을 옮기듯 가볍게 뻗는 ㅅ과 기울어진 영문 e가 글줄에 리듬을 줍니다. 겹받침 사이는 더 벌렸습니다.",
    file: "fonts/read-humanist/ReadHumanist.zip",
    faces: [
      { name: "Regular", file: "fonts/read-humanist/ReadHumanist-Regular.ttf", web: "fonts/read-humanist/ReadHumanist-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-humanist/ReadHumanist.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-humanist/OFL.txt" },
  },
  {
    "id": "planit",
    "name": "플래닛",
    "type": "고딕",
    "moods": ["부드러운", "밝은"], "features": ["기하학", "원형"], "tags": ["Planit", "스마트시티", "IoT", "안내", "교통", "원형", "디지털", "OFL", "부드러운", "밝은", "기하학", "공원"],
    "about": "‘공원’의 초성과 받침에 원을 담고 ㄹ의 꺾임은 한 줄로 이어 그렸습니다. 획이 만나는 곳을 가늘게 다듬고 영문 n과 u에는 반원형 아치를 넣었습니다.",
    "file": "fonts/planit/Planit.zip",
    "faces": [
      {
        "name": "Regular",
        "file": "fonts/planit/Planit-Regular.ttf",
        "web": "fonts/planit/Planit-Regular.woff2"
      }
    ],
    "extras": [
      {
        "name": "플래닛 글꼴 묶음 ZIP",
        "file": "fonts/planit/Planit.zip"
      }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/planit/OFL.txt"
    }
  },
  {
    "id": "yul-do",
    "name": "율도",
    "type": "고딕",
    "moods": ["단정한", "지적인"], "features": ["깎은끝", "휘는획"], "tags": ["Yul-Do", "뉴스", "신문", "기사", "본문", "속보", "사선", "OFL", "단정한", "지적인", "깎은끝", "휘는획", "편집", "책"],
    "about": "‘아침’의 세로획 끝을 오른쪽으로 깎고, ‘길’의 ㄱ은 아래로 갈수록 안쪽으로 휘게 그렸습니다. 제목에서 본문으로 크기가 바뀌어도 눈이 가로로 흐르도록 가로획을 살짝 올렸습니다.",
    "file": "fonts/yul-do/YulDo.zip",
    "faces": [
      {
        "name": "Regular",
        "file": "fonts/yul-do/YulDo-Regular.ttf",
        "web": "fonts/yul-do/YulDo-Regular.woff2"
      }
    ],
    "extras": [
      {
        "name": "율도 글꼴 묶음 ZIP",
        "file": "fonts/yul-do/YulDo.zip"
      }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/yul-do/OFL.txt"
    }
  },
  {
    "id": "reflex",
    "name": "리플렉스",
    "type": "고딕",
    "moods": ["미래적인", "정밀한"], "features": ["팔각형", "점있는숫자"], "tags": ["Reflex", "Variable", "가변", "반응형", "UI", "자폭", "굵기", "OFL", "미래적인", "정밀한", "팔각형", "점있는숫자", "기술"],
    "about": "팔각형 ㅇ과 O, 가운데 점이 있는 0을 그렸습니다. 굵기 300~700, 폭 86~110%에서 ㄱ의 모서리와 ㅅ·ㅈ의 안쪽 꺾임을 일정하게 유지합니다. HTML 견본에서 문장을 입력하고 두 축을 움직여 보세요.",
    "file": "fonts/reflex/Reflex.zip",
    "faces": [
      {
        "name": "Variable",
        "file": "fonts/reflex/Reflex-Variable.ttf",
        "web": "fonts/reflex/Reflex-Variable.woff2"
      }
    ],
    "extras": [
      {
        "name": "리플렉스 글꼴 묶음 ZIP",
        "file": "fonts/reflex/Reflex.zip"
      },
      {
        "name": "굵기와 폭을 바꿔 보는 HTML",
        "file": "fonts/reflex/Reflex.html"
      }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/reflex/OFL.txt"
    }
  },
  {
    id: "read-neutral",
    name: "중립 고딕",
    type: "고딕",
    "moods": ["담백한", "중립적인"], "features": ["균일한획", "안정된비례"], tags: ["Read Neutral", "읽는 글자", "본문", "한글", "영문", "OFL", "앱·웹 본문", "01", "담백한", "중립적인", "균일한획", "안정된비례", "앱", "웹", "UI"],
    about: "앱과 웹의 안내 문장에 쓰는 고딕입니다. ㄱ의 굽음과 ㅏ 앞 여백을 조정하고 소문자 a를 두 층으로 그려 한영이 섞인 정류장 이름도 또렷이 읽히도록 했습니다.",
    file: "fonts/read-neutral/ReadNeutral.zip",
    faces: [
      { name: "Regular", file: "fonts/read-neutral/ReadNeutral-Regular.ttf", web: "fonts/read-neutral/ReadNeutral-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/read-neutral/ReadNeutral.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/read-neutral/OFL.txt" },
  },
  {
    "id": "equilibrium",
    "name": "평형",
    "type": "고딕",
    "moods": ["담백한", "세련된"], "features": ["균형", "혼식"], "tags": ["Equilibrium", "브랜딩", "로고", "한영병기", "다국어", "네오그로테스크", "OFL", "담백한", "세련된", "균형", "혼식", "브랜드"],
    "about": "한글과 영문으로 한 이름을 나란히 쓸 때, ‘사이’의 ㅇ과 영문 O가 같은 중심선에 놓입니다. 넓은 네모꼴과 수직으로 꺾이는 ㄱ, 끝까지 굵기를 유지하는 가로획으로 중심을 잡았습니다.",
    "file": "fonts/equilibrium/Equilibrium.zip",
    "faces": [
      {
        "name": "Regular",
        "file": "fonts/equilibrium/Equilibrium-Regular.ttf",
        "web": "fonts/equilibrium/Equilibrium-Regular.woff2"
      }
    ],
    "extras": [
      {
        "name": "평형 글꼴 묶음 ZIP",
        "file": "fonts/equilibrium/Equilibrium.zip"
      }
    ],
    "license": {
      "name": "SIL Open Font License 1.1",
      "url": "fonts/equilibrium/OFL.txt"
    }
  },
  {
    id: "sigma",
    name: "시그마",
    type: "고딕",
    "moods": ["정밀한", "안정적인"], "features": ["숫자정렬", "고정폭숫자"], tags: ["Sigma", "핀테크", "데이터", "대시보드", "숫자", "고정폭 숫자", "금융", "UI", "OFL", "정밀한", "안정적인", "숫자정렬", "고정폭숫자", "가계부"],
    about:
      "잔액이 바뀌어도 소수점이 같은 자리에 머뭅니다. 두 굵기에서 숫자 열 자와 더하기·빼기 기호의 폭을 같게 맞췄습니다. 한글 ㅇ의 안쪽은 모서리를 둥글린 네모로 다듬고, 숫자 0에는 영문 O와 구별되는 짧은 사선을 넣었습니다. Noto Sans KR을 바탕으로 한글 폭을 약 5.4% 줄이고 숫자를 새로 그렸습니다.",
    file: "fonts/sigma/Sigma.zip",
    faces: [
      { name: "Regular", file: "fonts/sigma/Sigma-Regular.ttf", web: "fonts/sigma/Sigma-Regular.woff2" },
      { name: "Bold", file: "fonts/sigma/Sigma-Bold.ttf", web: "fonts/sigma/Sigma-Bold.woff2" },
    ],
    extras: [{ name: "시그마 글꼴 묶음 ZIP", file: "fonts/sigma/Sigma.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/sigma/OFL.txt" },
  },
  {
    id: "softframe",
    name: "소프트프레임",
    type: "고딕",
    "moods": ["부드러운", "편안한"], "features": ["둥근모서리", "직선"], tags: ["SoftFrame", "UI", "헬스케어", "건강", "산책", "라이프스타일", "둥근고딕", "앱", "한영", "OFL", "부드러운", "편안한", "둥근모서리", "직선", "모바일", "서비스"],
    about:
      "‘한 걸음’의 ㄴ과 ㄹ이 꺾이는 자리를 살짝 둥글렸습니다. 16pt에서 곧은 획 끝의 모서리 반경은 0.5pt입니다. 산책 기록과 하루의 안부를 한 화면에 담아 보세요. 영문과 숫자는 Nunito의 크기와 위치를 한글에 맞춰 조정했습니다.",
    file: "fonts/softframe/SoftFrame.zip",
    faces: [
      { name: "Regular", file: "fonts/softframe/SoftFrame.ttf", web: "fonts/softframe/SoftFrame.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/softframe/SoftFrame.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/softframe/OFL.txt" },
  },
  {
    id: "aether",
    name: "에테르 고딕",
    type: "고딕",
    "moods": ["미래적인", "시원한"], "features": ["열린획", "가는틈"], tags: ["Aether", "UI", "가상현실", "헤드셋", "VR", "AR", "오버레이", "한영", "OFL", "미래적인", "시원한", "열린획", "가는틈", "우주", "과학"],
    about:
      "‘궤도’의 ㅔ와 ㅗ에서 가로획과 세로획 사이에 작은 틈을 냈습니다. ㅇ은 바깥 크기를 그대로 두고 기본 획으로 그린 원형보다 안쪽 면적을 약 15% 넓혔습니다. 반투명 화면 위에 띄우는 짧은 안내에 어울립니다. 영문과 숫자는 Space Grotesk의 크기와 위치를 한글에 맞춰 조정했습니다.",
    file: "fonts/aether/Aether.zip",
    faces: [
      { name: "Regular", file: "fonts/aether/Aether.ttf", web: "fonts/aether/Aether.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/aether/Aether.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/aether/OFL.txt" },
  },
  {
    id: "dotless",
    name: "도트리스",
    type: "고딕",
    "moods": ["간결한", "담백한"], "features": ["연결획", "단순한구조"], tags: ["Dotless", "UI", "스마트워치", "마이크로텍스트", "시계", "운동", "한영", "OFL", "간결한", "담백한", "연결획", "단순한구조", "일상"],
    about:
      "‘오후’의 ㅇ과 ㅎ을 단순하게 다듬고 ㅎ의 꼭지를 가로획에 이었습니다. 글자 폭을 줄여 작은 시계 화면에 걸음 수와 시각을 나란히 담을 수 있습니다. 영문과 숫자는 Atkinson Hyperlegible의 크기와 위치를 한글에 맞춰 조정했습니다.",
    file: "fonts/dotless/Dotless.zip",
    faces: [
      { name: "Regular", file: "fonts/dotless/Dotless.ttf", web: "fonts/dotless/Dotless.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/dotless/Dotless.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/dotless/OFL.txt" },
  },
  {
    id: "steelcore",
    name: "스틸코어",
    type: "고딕",
    "moods": ["산업적인", "강렬한"], "features": ["굵은획", "팔각형"], tags: ["SteelCore", "UI", "산업", "제조", "엔지니어링", "명판", "브랜딩", "한영", "OFL", "산업적인", "강렬한", "굵은획", "팔각형", "설비"],
    about:
      "‘정밀 압연’의 굵은 가로세로획과 모서리를 깎은 팔각형 ㅇ이 특징입니다. 설비 명판이나 제조사 로고에서 한글과 영문 모델 번호를 이어 써 보세요. 영문과 숫자는 Chakra Petch의 크기와 위치를 한글에 맞춰 조정했습니다.",
    file: "fonts/steelcore/SteelCore.zip",
    faces: [
      { name: "Regular", file: "fonts/steelcore/SteelCore.ttf", web: "fonts/steelcore/SteelCore.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/steelcore/SteelCore.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/steelcore/OFL.txt" },
  },
  {
    id: "centric",
    name: "센트릭",
    type: "고딕",
    "moods": ["단정한", "선명한"], "features": ["균등여백", "정렬"], tags: ["Centric", "UI", "쇼핑몰", "가격", "결제", "전자상거래", "카탈로그", "한영", "OFL", "단정한", "선명한", "균등여백", "정렬", "상품명", "쇼핑"],
    about:
      "ㄹ의 두 칸과 ㅂ의 위아래 여백을 각각 같은 높이로 나눴습니다. 상품명과 원화 가격, 할인 금액이 함께 놓이는 주문 내역을 떠올리며 그렸습니다. 영문과 숫자는 Inter의 크기와 위치를 한글에 맞춰 조정했습니다.",
    file: "fonts/centric/Centric.zip",
    faces: [
      { name: "Regular", file: "fonts/centric/Centric.ttf", web: "fonts/centric/Centric.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/centric/Centric.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/centric/OFL.txt" },
  },
  {
    id: "nouvelle",
    name: "누벨",
    type: "고딕",
    "moods": ["세련된", "시원한"], "features": ["넓은폭", "저대비"], tags: ["Nouvelle", "UI", "미술관", "전시", "아카이브", "예술", "가는고딕", "한영", "OFL", "세련된", "시원한", "넓은폭", "저대비", "포스터"],
    about:
      "넓은 글자 폭에 가로획과 세로획의 굵기를 거의 같게 맞췄습니다. 전시 제목부터 작은 영문 작가명까지 차분한 리듬으로 이어집니다. 영문과 숫자는 Raleway의 크기와 위치를 한글에 맞춰 조정했습니다.",
    file: "fonts/nouvelle/Nouvelle.zip",
    faces: [
      { name: "Regular", file: "fonts/nouvelle/Nouvelle.ttf", web: "fonts/nouvelle/Nouvelle.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/nouvelle/Nouvelle.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/nouvelle/OFL.txt" },
  },
  {
    id: "hexa-lattice",
    name: "육각 격자체",
    type: "제목용",
    "moods": ["미래적인", "정밀한"], "features": ["육각형", "기하학"], tags: ["Hexa Lattice", "육각형", "결정", "과학", "소재공학", "재료공학", "그래핀", "한글", "영문", "OFL", "미래적인", "정밀한", "기하학", "기술"],
    about:
      "‘원자’의 ㅇ은 양옆이 뾰족하고 ‘아’의 ㅇ은 위아래가 뾰족합니다. 자리에 따라 육각형을 돌려 글자 안의 여백을 살렸습니다. 영문 O와 숫자 0에도 같은 각도를 쓰고 0에는 작은 점을 찍었습니다. 과학 잡지 표지와 재료공학 발표 제목에 어울립니다.",
    file: "fonts/hexa-lattice/HexaLattice-Regular.ttf",
    faces: [
      { name: "Regular", file: "fonts/hexa-lattice/HexaLattice-Regular.ttf", web: "fonts/hexa-lattice/HexaLattice-Regular.woff2" },
    ],
    extras: [{ name: "설치용·웹폰트·라이선스 ZIP", file: "fonts/hexa-lattice/HexaLattice.zip" }],
    license: { name: "SIL Open Font License 1.1", url: "fonts/hexa-lattice/OFL.txt" },
  },
  {
    id: "padonal",
    name: "파도날",
    type: "제목용",
    "moods": ["역동적인", "강렬한"], "features": ["굴곡", "파도"], tags: ["Padonal", "파도", "바다", "여름", "포스터", "앨범", "표지", "물결", "한글", "영문", "역동적인", "강렬한", "굴곡", "공연", "음악"],
    about:
      "‘파’의 두 기둥은 허리가 잘록하고, ‘도’의 가로획은 파도처럼 끝에서 솟아오릅니다. 한글 ㅇ과 영문 O 안에는 비스듬한 잎 모양이 남습니다. 포스터나 앨범 표지에 48px 이상으로 크게 써 보세요.",
    file: "fonts/padonal/Padonal.ttf",
    faces: [
      { name: "Regular", file: "fonts/padonal/Padonal.ttf", web: "fonts/padonal/Padonal.woff2" },
    ],
    extras: [{ name: "물결 효과를 넣는 견본 HTML", file: "fonts/padonal/Padonal.html" }],
    license: { name: "개인과 기업 모두 상업적 용도를 포함해 자유롭게 사용할 수 있습니다. 폰트 파일 자체의 재배포만 자제해 주세요.", url: "fonts/padonal/LICENSE.txt" },
  },
  {
    id: "yeoul-letter-flow",
    name: "여울편지 이음",
    type: "손글씨",
    "moods": ["서정적인", "따뜻한"], "features": ["이음선", "흘림"], tags: ["Yeoul Letter Flow", "여울편지", "필기체", "흘림체", "편지", "청첩장", "결혼식", "초대장", "연결체", "영문", "서정적인", "따뜻한", "이음선", "흘림", "손편지"],
    about:
      "‘우리’의 ㅜ 끝에서 가는 선이 올라와 다음 글자의 ㄹ에 닿습니다. 겹받침 뒤에서는 펜을 들어 글자의 경계를 남겼습니다. 청첩장에 나란히 적는 한글 이름과 영문 이름을 같은 펜으로 그렸습니다. OpenType을 지원하는 앱에서 기본 자간으로 써 보세요.",
    file: "fonts/yeoul-letter-flow/YeoulLetterFlow-Regular.ttf",
    faces: [
      { name: "Regular", file: "fonts/yeoul-letter-flow/YeoulLetterFlow-Regular.ttf", web: "fonts/yeoul-letter-flow/YeoulLetterFlow-Regular.woff2" },
    ],
    license: { name: "상업적 이용 가능 · 폰트 파일 자체의 재배포만 자제해 주세요", url: "fonts/yeoul-letter-flow/LICENSE.txt" },
  },
  {
    id: "cheolgak02",
    revision: "94788893a46c",
    name: "철각 02",
    type: "고딕",
    "moods": ["산업적인", "힘찬"], "features": ["모서리절삭", "각진획"], tags: ["철각", "Cheolgak", "산업", "군용", "장비", "명판", "안내판", "표지판", "등폭 숫자", "한영", "제목용", "산업적인", "힘찬", "모서리절삭", "각진획", "번호", "표지"],
    about:
      "철판 모서리를 깎듯 ㅇ의 오른쪽 위와 왼쪽 아래에 빗면을 냈습니다. 장비 번호를 한눈에 읽을 수 있도록 숫자 폭을 맞추고 0에 사선을 그었습니다. 큰 표지에는 Bold를, 작은 명판에는 Regular를 써 보세요.",
    file: "fonts/cheolgak02/Cheolgak02.zip",
    faces: [
      { name: "Bold", file: "fonts/cheolgak02/Cheolgak02-Bold.ttf", web: "fonts/cheolgak02/Cheolgak02-Bold.woff2" },
      { name: "Regular", file: "fonts/cheolgak02/Cheolgak02-Regular.ttf", web: "fonts/cheolgak02/Cheolgak02-Regular.woff2" },
    ],
    extras: [{ name: "두 굵기 묶음 ZIP", file: "fonts/cheolgak02/Cheolgak02.zip" }],
    license: { name: "개인과 기업 모두 상업적 용도를 포함해 자유롭게 사용할 수 있습니다. 폰트 파일 자체의 재배포만 자제해 주세요.", url: "fonts/cheolgak02/LICENSE.txt" },
  },
  {
    id: "yeoun",
    name: "여운 디스플레이",
    type: "제목용",
    "moods": ["우아한", "고요한"], "features": ["가는가로획", "타원"], tags: ["여운", "Yeoun Display", "명조", "부리", "세리프", "로고", "브랜드", "향수", "패키지", "가는 획", "한글", "영문", "우아한", "고요한", "가는가로획", "타원", "공예"],
    about:
      "가는 가로획 끝을 살짝 들어 올리고, ㅇ은 곁에 오는 모음과 받침에 맞춰 폭과 높이를 다듬었습니다. 한글과 영문을 함께 쓰는 로고나 향수 라벨에 어울립니다. 글자 사이를 조금 띄워 보세요.",
    file: "fonts/yeoun/YeounDisplay-Regular.otf",
    faces: [
      { name: "Regular", file: "fonts/yeoun/YeounDisplay-Regular.otf", web: "fonts/yeoun/YeounDisplay-Regular.woff2" },
    ],
    license: { name: "개인과 기업 모두 상업적 용도를 포함해 자유롭게 사용할 수 있습니다. 폰트 파일 자체의 재배포만 자제해 주세요.", url: "fonts/yeoun/LICENSE.txt" },
  },
  {
    id: "pyeonsim",
    name: "편심",
    type: "제목용",
    "moods": ["실험적인", "강렬한"], "features": ["비대칭", "두꺼운하단"], tags: ["Pyeonsim", "전시", "현대미술", "포스터", "비대칭", "실험", "한글", "영문", "실험적인", "강렬한", "두꺼운하단"],
    about:
      "ㅇ의 속을 오른쪽 위로 밀고 세로획은 아래로 갈수록 넓게 그렸습니다. 전시 포스터처럼 제목을 크게 놓으면 글자마다 무게가 다른 쪽으로 기우는 모습이 드러납니다.",
    file: "fonts/pyeonsim/Pyeonsim.ttf",
    faces: [
      { name: "Regular", file: "fonts/pyeonsim/Pyeonsim.ttf", web: "fonts/pyeonsim/Pyeonsim.woff2" },
    ],
    extras: [{ name: "Regular OTF", file: "fonts/pyeonsim/Pyeonsim.otf" }],
  },
  {
    id: "onmaru-beonjim",
    name: "온마루 번짐",
    type: "붓글씨",
    "moods": ["정겨운", "강렬한"], "features": ["번짐", "먹물"], tags: ["온마루", "붓", "먹", "한식당", "간판", "서예", "한글", "캘리그래피", "Onmaru Beonjim", "정겨운", "강렬한", "번짐", "먹물", "음식점"],
    about:
      "붓을 꾹 누른 자리에 먹이 번지고, 붓을 들어 올린 자리에는 종이의 흰 결이 남습니다. 한식당의 간판이나 큰 제목에 어울립니다. 컬러 글꼴을 지원하는 앱에서 먹의 농담까지 볼 수 있습니다.",
    file: "fonts/onmaru-beonjim/Onmaru-Beonjim.ttf",
    faces: [
      { name: "Regular", file: "fonts/onmaru-beonjim/Onmaru-Beonjim.ttf", previewFamily: "Onmaru-Beonjim" },
    ],
    darkInk: true,
    license: { name: "상업적 이용 가능 · 폰트 파일 자체의 재배포만 자제해 주세요", url: "fonts/onmaru-beonjim/LICENSE.txt" },
  },
  {
    id: "onmaru-galpil",
    name: "온마루 갈필",
    type: "붓글씨",
    "moods": ["거친", "힘찬"], "features": ["갈필", "붓결"], tags: ["온마루", "붓", "마른 붓", "갈필", "간판", "포스터", "메뉴판", "서예", "캘리그래피", "Onmaru Galpil", "거친", "힘찬", "붓결", "전통"],
    about:
      "먹이 마른 붓을 한 번에 긋듯, 획 끝이 가느다란 여러 갈래로 갈라집니다. 글자색을 자유롭게 바꿀 수 있어 짙은 바탕의 간판과 포스터에도 잘 어울립니다.",
    file: "fonts/onmaru-galpil/Onmaru-Galpil.ttf",
    faces: [
      { name: "Regular", file: "fonts/onmaru-galpil/Onmaru-Galpil.ttf", previewFamily: "Onmaru-Galpil" },
    ],
    license: { name: "상업적 이용 가능 · 폰트 파일 자체의 재배포만 자제해 주세요", url: "fonts/onmaru-galpil/LICENSE.txt" },
  },
  {
    id: "danrak",
    name: "단락",
    type: "제목용",
    "moods": ["미래적인", "역동적인"], "features": ["사선", "절개"], tags: ["DANRAK", "게임", "사이버펑크", "절단획", "모듈", "고딕", "SF", "타이틀", "HUD", "한글", "영문", "미래적인", "역동적인", "사선", "절개"],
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
    revision: "d87de5c6ee4a",
    name: "별빛 16",
    type: "픽셀",
    "moods": ["귀여운", "복고풍"], "features": ["픽셀", "16비트"], tags: ["별빛", "Byeolbit 16", "한글", "레트로", "게임", "도트", "비트맵", "Pixel", "Bitmap", "RPG", "귀여운", "복고풍", "픽셀", "16비트", "대화창"],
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
    "moods": ["편안한", "담백한"], "features": ["자소간격", "또렷한받침"], tags: ["본문", "책", "교과서", "깔끔한", "읽기", "교육", "산세리프", "Onmaru Text", "편안한", "담백한", "자소간격", "또렷한받침", "과학", "장문", "독서"],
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
    "moods": ["귀여운", "친근한"], "features": ["둥근획", "손글씨"], tags: ["방긋", "귀여운", "편지", "둥근", "포스터", "제목", "손글씨", "카드", "Banggeut", "친근한", "둥근획", "인사말"],
    about:
      "웃는 입꼬리처럼 획이 살짝 휘어지는 손글씨입니다. 짧은 인사말이나 카드에 따뜻한 표정을 더해 보세요.",
    file: "fonts/banggeut/Banggeut-Regular.ttf",
    faces: [{ name: "Regular", file: "fonts/banggeut/Banggeut-Regular.ttf", web: "fonts/banggeut/Banggeut-Regular.woff2" }],
  },
];
