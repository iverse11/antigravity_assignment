const RESTAURANTS = [
  {
    id: 1,
    name: "이공김밥",
    category: "한식",
    minPrice: 3500,
    maxPrice: 6500,
    menu: "참치폭탄김밥",
    walkingTime: "안암역에서 도보 6분",
    description: "고대 이공계 학생들의 든든한 동반자! 참치 한 캔이 통째로 들어간 듯한 가성비 끝판왕 김밥집.",
    rating: 4.7,
    reviews: [
      { author: "고대생A", rating: 5, comment: "참치김밥 두께가 팔뚝만 해요! 라면이랑 같이 먹으면 극락입니다." },
      { author: "호랑이23", rating: 4.5, comment: "대기줄이 좀 길지만 이만한 가성비는 안암에 없습니다." }
    ]
  },
  {
    id: 2,
    name: "용초수",
    category: "중식",
    minPrice: 8000,
    maxPrice: 16000,
    menu: "꿔바로우 & 토마토계란볶음면",
    walkingTime: "안암역에서 도보 2분",
    description: "중국 현지 느낌이 물씬 나는 퓨전 중식 맛집. 새콤달콤 꿔바로우와 호불호 없는 토마토계란볶음면 추천!",
    rating: 4.6,
    reviews: [
      { author: "꿔바로우덕후", rating: 5, comment: "토마토계란볶음면은 무조건 시키세요. 꿔바로우 튀김옷도 정말 쫀득합니다." },
      { author: "KU_Comsci", rating: 4, comment: "가끔 생각나는 맛. 향신료가 강하지 않아서 누구나 맛있게 먹을 수 있어요." }
    ]
  },
  {
    id: 3,
    name: "영철버거",
    category: "양식",
    minPrice: 4500,
    maxPrice: 8500,
    menu: "스트리트 버거",
    walkingTime: "안암역에서 도보 3분",
    description: "고려대 역사와 함께한 추억의 수제 버거. 얇게 썬 고기와 특제 소스의 중독성 있는 맛.",
    rating: 4.5,
    reviews: [
      { author: "고대역사", rating: 5, comment: "고대생이라면 영철버거를 모를 수 없죠. 눈물 젖은 가성비 버거!" },
      { author: "AnamRider", rating: 4, comment: "추억 보정이 아니라 진짜 소스가 맛있고 양도 넉넉합니다." }
    ]
  },
  {
    id: 4,
    name: "비나레스토랑",
    category: "아시안/기타",
    minPrice: 10000,
    maxPrice: 18000,
    menu: "치킨 마크니 커리 & 갈릭 난",
    walkingTime: "안암역에서 도보 3분",
    description: "인도/네팔 현지인 셰프가 요리하는 안암 최고의 커리 전문점. 쫀득한 난이 무한 흡입되는 곳.",
    rating: 4.8,
    reviews: [
      { author: "CurryLover", rating: 5, comment: "인도 커리는 무조건 비나입니다. 허니난이랑 치킨 마크니 조합은 진리." },
      { author: "정경대생", rating: 4.6, comment: "커리 맛이 깊고 사장님이 엄청 친절하십니다. 점심때 가면 최고!" }
    ]
  },
  {
    id: 5,
    name: "미소초밥",
    category: "일식",
    minPrice: 11000,
    maxPrice: 22000,
    menu: "특선초밥 (12pcs)",
    walkingTime: "안암역에서 도보 3분",
    description: "안암에서 부담 없는 가격으로 신선한 초밥을 즐길 수 있는 맛집. 미니 우동/모밀 기본 제공.",
    rating: 4.4,
    reviews: [
      { author: "SushiKing", rating: 4.5, comment: "네타가 길고 밥 양도 적당해요. 점심 특선 세트가 특히 가성비 좋습니다." },
      { author: "자연계열", rating: 4, comment: "부담 없이 초밥 먹고 싶을 때 가는 곳. 생선이 싱싱해요." }
    ]
  },
  {
    id: 6,
    name: "등촌샤브칼국수 고대점",
    category: "한식",
    minPrice: 11000,
    maxPrice: 16000,
    menu: "버섯칼국수 세트 (샤브+칼국수+볶음밥)",
    walkingTime: "안암역에서 도보 3분",
    description: "미나리 가득한 매콤한 국물에 소고기 샤브샤브, 칼국수, 그리고 마무리는 예술적인 계란 볶음밥까지!",
    rating: 4.7,
    reviews: [
      { author: "볶음밥중독", rating: 5, comment: "마지막 계란볶음밥은 단연 우주 최강입니다. 미나리 향이 끝내줘요." },
      { author: "KU_Tiger", rating: 4.5, comment: "해장에 이만한 게 없습니다. 국물이 아주 깊고 매콤합니다." }
    ]
  },
  {
    id: 7,
    name: "킨토토 고대점",
    category: "일식",
    minPrice: 9500,
    maxPrice: 14500,
    menu: "타마고 마제소바",
    walkingTime: "안암역에서 도보 2분",
    description: "일본 나고야식 비빔라멘 전문점. 노른자를 터뜨려 먹는 고소하고 짭조름한 마제소바와 바삭한 돈카츠.",
    rating: 4.5,
    reviews: [
      { author: "마제마제", rating: 5, comment: "다 먹고 서비스 밥(오이메시) 비벼 먹는 맛이 일품입니다." },
      { author: "디자인학도", rating: 4, comment: "매장 인테리어가 깔끔하고 맛도 훌륭합니다. 혼밥 테이블도 잘 되어 있어요." }
    ]
  },
  {
    id: 8,
    name: "어흥식당",
    category: "양식",
    minPrice: 8900,
    maxPrice: 14900,
    menu: "매콤 치즈 함박 스테이크",
    walkingTime: "안암역에서 도보 4분",
    description: "1만원 이하로 든든한 소고기 스테이크와 함박을 즐길 수 있는 곳. 뜨거운 돌판 위에서 지글지글 제공됩니다.",
    rating: 4.6,
    reviews: [
      { author: "고기대장", rating: 5, comment: "이 가격에 이 퀄리티 소고기 함박이라니 말도 안 됩니다. 소스도 맛있음." },
      { author: "AnamChef", rating: 4.2, comment: "가성비 좋게 고기 썰고 싶을 때 가기 딱 좋습니다. 돌판 화력이 세니 조심하세요." }
    ]
  },
  {
    id: 9,
    name: "일월의제면소",
    category: "일식",
    minPrice: 8000,
    maxPrice: 13000,
    menu: "붓카케 튀김 우동",
    walkingTime: "안암역에서 도보 5분",
    description: "자가제면하여 쫄깃하고 탄력 넘치는 우동 면발을 자랑하는 곳. 바삭한 모듬 튀김과 쯔유 소스의 조화.",
    rating: 4.5,
    reviews: [
      { author: "우동러버", rating: 5, comment: "면발의 쫄깃함이 미쳤습니다. 붓카케 우동 강추!" },
      { author: "면치기달인", rating: 4, comment: "간장 소스가 슴슴하면서도 감칠맛 납니다. 튀김이 완전 바삭해요." }
    ]
  },
  {
    id: 10,
    name: "카페 브레송",
    category: "카페",
    minPrice: 3500,
    maxPrice: 9000,
    menu: "초코 바나나 와플 & 아메리카노",
    walkingTime: "안암역에서 도보 3분",
    description: "고대생들의 오래된 참살이길 디저트 아지트. 갓 구운 와플과 크림 가득한 크레페가 일품.",
    rating: 4.7,
    reviews: [
      { author: "WaffleQueen", rating: 5, comment: "와플 겉바속촉 제대로예요. 크림 양이 어마어마해서 당 충전 제대로 됩니다." },
      { author: "시험기간", rating: 4.5, comment: "음료 가성비도 좋고 자리도 아늑해서 수다 떨기 최적입니다." }
    ]
  },
  {
    id: 11,
    name: "형제집",
    category: "한식",
    minPrice: 8000,
    maxPrice: 12000,
    menu: "고추장 불고기 정식",
    walkingTime: "안암역에서 도보 4분",
    description: "불맛 가득 입힌 매콤 달콤한 석쇠 불고기 정식. 쌈채소와 찌개까지 제공되어 가성비 최고.",
    rating: 4.4,
    reviews: [
      { author: "쌈밥러버", rating: 4.5, comment: "불향이 솔솔 나서 밥 한 공기 뚝딱입니다. 고기 양도 많아요." },
      { author: "백반파", rating: 4, comment: "안암의 대표적인 밥집 중 하나. 든든한 고기 백반을 원하신다면 가세요." }
    ]
  },
  {
    id: 12,
    name: "삼원 스페셜티 커피",
    category: "카페",
    minPrice: 4000,
    maxPrice: 7500,
    menu: "스페셜티 드립 커피 & 크루아상",
    walkingTime: "안암역에서 도보 3분",
    description: "커피 애호가 고대생들이 모이는 핸드드립 전문점. 조용하고 차분한 모던 빈티지 카페.",
    rating: 4.8,
    reviews: [
      { author: "BaristaKU", rating: 5, comment: "원두 라인업이 좋고 로스팅을 직접 하셔서 커피 맛이 매우 깔끔합니다." },
      { author: "조용한공간", rating: 4.6, comment: "공부하거나 책 읽기 완벽한 분위기. 잔잔한 재즈 음악이 나와요." }
    ]
  },
  {
    id: 13,
    name: "금쪽삼겹 고대본점",
    category: "한식",
    minPrice: 9500,
    maxPrice: 13000,
    menu: "직화 삼겹살 정식 (찌개 포함)",
    walkingTime: "안암역에서 도보 4분",
    description: "혼자 삼겹살 구워 먹기 힘들 때! 직화로 구워 나온 삼겹살과 찌개를 1인 쟁반으로 깔끔하게 식사하는 곳.",
    rating: 4.6,
    reviews: [
      { author: "혼밥족", rating: 5, comment: "고기 굽기 귀찮은데 다 구워져 나와서 너무 편하고, 찌개랑 밥도 맛있어요!" },
      { author: "미대생", rating: 4.5, comment: "고기가 두툼하고 겉바속촉입니다. 옷에 고기 냄새 안 배어서 좋아요." }
    ]
  },
  {
    id: 14,
    name: "동네친구",
    category: "한식",
    minPrice: 4000,
    maxPrice: 9000,
    menu: "수제 국물떡볶이 & 수제 모듬 튀김",
    walkingTime: "안암역에서 도보 4분",
    description: "매콤달달한 옛날 학교 앞 맛의 국물 떡볶이와 수제 모둠 튀김 전문점. 김말이가 직접 만든 수제라 바삭함이 다릅니다.",
    rating: 4.3,
    reviews: [
      { author: "분식덕후", rating: 4.5, comment: "여기 김말이 튀김은 전국 최고예요! 떡볶이 국물에 찍어먹으면 천국." },
      { author: "쿠쿠", rating: 4, comment: "가성비 좋게 분식 털기 좋은 곳. 떡볶이가 적당히 매워요." }
    ]
  },
  {
    id: 15,
    name: "운치 (Wnch)",
    category: "양식",
    minPrice: 14000,
    maxPrice: 26000,
    menu: "쉬림프 바질 페스토 파스타",
    walkingTime: "고려대역에서 도보 11분",
    description: "안암에서 데이트하거나 특별한 기념일에 가기 좋은 감성 다이닝. 성북천 산책길 근처 조용한 분위기 속 파스타와 뇨끼 맛집.",
    rating: 4.7,
    reviews: [
      { author: "DateCourse", rating: 5, comment: "인테리어가 정말 예뻐서 고대 주변 소개팅/데이트 1티어 장소입니다. 바질파스타 완전 맛있어요." },
      { author: "뇨끼요정", rating: 4.6, comment: "뇨끼 겉바속쫀 대박이에요. 화이트 와인이랑 같이 먹으면 너무 좋습니다." }
    ]
  },
  {
    id: 16,
    name: "소문난 의정부부대찌개 고대점",
    category: "한식",
    minPrice: 8000,
    maxPrice: 12000,
    menu: "의정부 부대찌개",
    walkingTime: "고려대역에서 도보 2분",
    description: "고대 정문 앞 학생들의 영원한 소울푸드. 밥과 라면사리가 계속 무한 리필되어 배부르게 먹을 수 있는 전통 가성비 강자.",
    rating: 4.8,
    reviews: [
      { author: "고대정문러", rating: 5, comment: "정문 맛집 탑클래스입니다. 라면사리랑 밥 무한리필이라 든든함 그 자체." },
      { author: "BIYALover", rating: 4, comment: "비야랑 또 다른 시원하고 깊은 의정부식 육수 맛! 가성비 압권입니다." }
    ]
  },
  {
    id: 17,
    name: "일곱평",
    category: "양식",
    minPrice: 12000,
    maxPrice: 18000,
    menu: "매콤명란 크림파스타",
    walkingTime: "고려대역에서 도보 4분",
    description: "고대 정문 앞 한옥 분위기 속에서 즐기는 아늑한 파스타 맛집. 시그니처 명란크림 파스타 추천!",
    rating: 4.6,
    reviews: [
      { author: "파스타러버", rating: 5, comment: "한옥 분위기가 고즈넉하고 너무 좋아요. 파스타 소스도 완전 진하고 맛있음!" },
      { author: "정문카공족", rating: 4, comment: "파스타 데이트 코스로 강추. 정성이 듬뿍 느껴지는 맛입니다." }
    ]
  },
  {
    id: 18,
    name: "고래돈까스",
    category: "일식",
    minPrice: 8500,
    maxPrice: 10000,
    menu: "돈까스 세트 (돈까스+잔치국수+덮밥)",
    walkingTime: "고려대역에서 도보 3분",
    description: "돈까스를 주문하면 잔치국수와 카레덮밥까지 함께 내어주는 고대 정문 최고의 가성비 수제 돈까스 맛집.",
    rating: 4.7,
    reviews: [
      { author: "배고픈호랑이", rating: 5, comment: "이 가격에 돈까스, 국수, 카레밥까지 전부 맛볼 수 있어서 정문 앞 최고 인기입니다!" },
      { author: "먹보", rating: 4.5, comment: "고기도 두툼하고 잔치국수 국물도 끝내줍니다. 양이 정말 푸짐해요." }
    ]
  },
  {
    id: 19,
    name: "뚝닭",
    category: "한식",
    minPrice: 7500,
    maxPrice: 9500,
    menu: "데리야끼 치킨라이스",
    walkingTime: "고려대역에서 도보 2분",
    description: "정문 건너편 뜨끈한 뚝배기에 담겨 나오는 맛있는 닭고기 덮밥 전문점. 짭조름달콤한 데리야끼 치킨라이스 추천.",
    rating: 4.5,
    reviews: [
      { author: "뚝닭러", rating: 5, comment: "학기 중에 혼밥하기 제일 좋은 곳. 뜨거운 뚝배기 닭밥 한술 뜨면 속이 든든해요." },
      { author: "호돌이", rating: 4, comment: "매콤한 맛도 맛있어요! 양념이 고기에 잘 배어있고 밥 비벼 먹기 좋습니다." }
    ]
  },
  {
    id: 20,
    name: "비야부대찌개 (BIYA)",
    category: "한식",
    minPrice: 8000,
    maxPrice: 11000,
    menu: "부대찌개",
    walkingTime: "고려대역에서 도보 4분",
    description: "고대 법대 후문 및 고려대역 인근 학생들의 영원한 소울푸드 부대찌개. 서비스로 나오는 달콤짭짤 해시브라운 감튀가 별미.",
    rating: 4.7,
    reviews: [
      { author: "법대학사", rating: 5, comment: "부대찌개 끓는 동안 나오는 갓 튀긴 감자튀김에 케첩 찍어 먹으면 예술입니다." },
      { author: "부찌사랑", rating: 4.5, comment: "가성비 좋고 국물이 묵직해서 밥 비벼 먹기 정말 좋습니다." }
    ]
  },
  {
    id: 21,
    name: "이세돈가스",
    category: "일식",
    minPrice: 9000,
    maxPrice: 12500,
    menu: "히레가스 정식",
    walkingTime: "고려대역에서 도보 3분",
    description: "촉촉하고 입에서 살살 녹는 안심 돈까스 단일 메뉴 전문점. 진하게 우려낸 한우 미역국과 돈까스의 조화가 특별한 곳.",
    rating: 4.6,
    reviews: [
      { author: "안심덕후", rating: 5, comment: "돈까스 고기가 튀김옷 속에서 육즙 가득 안심답게 입에서 스르륵 풀려요. 같이 주는 미역국 꿀맛." },
      { author: "고대생K", rating: 4.2, comment: "한우 미역국 리필 필수입니다. 돈까스 소스가 정말 잘 어울려요." }
    ]
  },
  {
    id: 22,
    name: "고른햇살",
    category: "한식",
    minPrice: 3500,
    maxPrice: 6500,
    menu: "참치김밥 & 치즈라볶이",
    walkingTime: "안암역에서 도보 4분",
    description: "고대생이라면 모르는 사람이 없는 전국구 분식 명소. 참기름 듬뿍 묻힌 흑미 밥 속에 가득 찬 참치김밥은 감탄을 자아냅니다.",
    rating: 4.9,
    reviews: [
      { author: "햇살덕후", rating: 5, comment: "이 참치김밥은 김밥이 아니라 꽉 찬 참치덩어리입니다! 가성비 전국 1티어 분식집." },
      { author: "KU_Foodie", rating: 4.8, comment: "토핑이 정말 아낌없이 들어가요. 라볶이 국물에 참치김밥을 적셔 먹는 맛은 환상입니다." }
    ]
  },
  {
    id: 23,
    name: "메이크미해피",
    category: "카페",
    minPrice: 4500,
    maxPrice: 8000,
    menu: "레몬딜케이크 & 아인슈페너",
    walkingTime: "안암역에서 도보 6분",
    description: "참살이길 골목에 숨겨진 힙하고 아기자기한 감성 카페. 수제 레몬커드로 맛을 낸 레몬딜케이크가 유명.",
    rating: 4.6,
    reviews: [
      { author: "인스타중독", rating: 5, comment: "레몬딜케이크는 상큼함의 극치입니다! 인테리어가 비비드하고 조명 맛집이에요." },
      { author: "디저트왕", rating: 4.2, comment: "커피 크림이 부드럽고 묵직해요. 케이크 시트도 되게 촉촉합니다." }
    ]
  },
  {
    id: 24,
    name: "카페대즐링",
    category: "카페",
    minPrice: 4500,
    maxPrice: 7500,
    menu: "애플크럼블 & 바닐라 아이스크림",
    walkingTime: "고려대역에서 도보 5분",
    description: "고려대 정문 근처 따뜻하고 빈티지한 우드 톤 카페. 갓 구운 바삭달콤 애플크럼블과 진한 라떼 맛집.",
    rating: 4.7,
    reviews: [
      { author: "크럼블러", rating: 5, comment: "따끈따끈한 크럼블 위에 차가운 아이스크림의 조화는 진리입니다. 조용해서 생각 정리하기 좋은 카페." },
      { author: "정경대학생", rating: 4.6, comment: "동네 아지트 같은 따스한 분위. 디저트 퀄리티가 정말 다 훌륭해요." }
    ]
  },
  {
    id: 25,
    name: "써니사이드 커피",
    category: "카페",
    minPrice: 3800,
    maxPrice: 6500,
    menu: "버터 크림 라떼",
    walkingTime: "안암역에서 도보 3분",
    description: "정경대 후문 앞 로스팅 스튜디오 겸 카페. 풍성하고 쫀득한 단맛의 수제 버터 크림 라떼가 시그니처.",
    rating: 4.6,
    reviews: [
      { author: "커피홀릭", rating: 5, comment: "버터크림 맛이 정말 고급스럽고 깊어요. 원두 로스팅을 직접 하셔서 기본 아메리카노 맛도 훌륭합니다." },
      { author: "공대생", rating: 4.2, comment: "테이크아웃 하기도 좋고 크림 라떼 한잔 마시면 피로가 싹 가십니다." }
    ]
  },
  {
    id: 26,
    name: "하이헤이헬로우",
    category: "카페",
    minPrice: 3500,
    maxPrice: 7000,
    menu: "플랫 화이트",
    walkingTime: "고려대역에서 도보 3분",
    description: "고대 정문 사거리 쾌적하고 세련된 분위기의 넓은 모던 카페. 집중하기 좋은 환경으로 카공족들에게 사랑받는 장소.",
    rating: 4.5,
    reviews: [
      { author: "카공족", rating: 5, comment: "의자 아래 콘센트도 많고 조용히 작업하거나 팀플 준비하기 안성맞춤인 정문 최고의 스터디 공간." },
      { author: "KU_Comsci", rating: 4, comment: "커피 맛도 깔끔하고 넓어서 답답한 느낌이 안 드는 게 큰 장점입니다." }
    ]
  },
  {
    id: 27,
    name: "끄트머리집 안암점",
    category: "한식",
    minPrice: 9500,
    maxPrice: 28000,
    menu: "돼지김치구이",
    walkingTime: "안암역에서 도보 4분",
    description: "철판 돼지김치구이 단일 메뉴로 승부하는 곳. 무조건 깻잎에 마요네즈와 함께 쌈 싸 먹고 볶음밥으로 마무리하세요.",
    rating: 4.6,
    reviews: [
      { author: "김치구이맛", rating: 5, comment: "돼지김치구이에 마요네즈랑 콘옥수수 깻잎쌈 싸먹으면 기절합니다. 마지막에 볶음밥은 필수!" },
      { author: "고대밥약", rating: 4.5, comment: "가성비 좋고 양이 정말 푸짐합니다. 술안주로도 밥 반찬으로도 최고." }
    ]
  },
  {
    id: 28,
    name: "호랑이초밥 고대점",
    category: "일식",
    minPrice: 11000,
    maxPrice: 22000,
    menu: "호랑이 특모듬초밥 (12pcs)",
    walkingTime: "안암역에서 도보 4분",
    description: "안암역 참살이길의 대표적인 밥약 성지. 깔끔하고 알찬 구성의 초밥 세트 주문 시 우동/모밀이 서비스로 제공되는 곳.",
    rating: 4.5,
    reviews: [
      { author: "초밥호랑이", rating: 5, comment: "네타도 신선하고 묵직한 호랑이 세트 구성이 알찹니다. 우동/모밀 서비스도 주셔서 늘 배부릅니다." },
      { author: "새내기인기", rating: 4, comment: "선배들이 새내기들 밥 사줄 때 데리고 가는 단골 초밥집이에요. 호불호가 없어요." }
    ]
  },
  {
    id: 29,
    name: "또정초밥",
    category: "일식",
    minPrice: 15000,
    maxPrice: 32000,
    menu: "또정 오마카세 판초밥 (12p)",
    walkingTime: "고려대역에서 도보 7분",
    description: "고대 앞 전설적인 예약제 스시 오마카세 '우정초밥'의 3호점. 셀프 서비스 시스템을 결합해 웨이팅 없이 명품 판초밥을 맛보는 곳.",
    rating: 4.7,
    reviews: [
      { author: "스강신청성공", rating: 5, comment: "우정초밥 퀄리티를 예약 없이 판초밥으로 즐길 수 있어서 감격입니다. 숙성 네타 풍미가 장난 아니에요." },
      { author: "고려대주민", rating: 4.8, comment: "가성비와 퀄리티를 모두 잡은 고대 앞 스시의 자랑입니다. 재방문의사 200%." }
    ]
  },
  {
    id: 30,
    name: "백소정 고려대점",
    category: "일식",
    minPrice: 9500,
    maxPrice: 15000,
    menu: "돈카츠 & 마제소바",
    walkingTime: "안암역에서 도보 3분",
    description: "바삭하고 두툼한 돈카츠와 고소하고 매콤달콤한 마제소바 전문점. 참살이길의 항시 웨이팅이 있는 대세 맛집.",
    rating: 4.6,
    reviews: [
      { author: "돈카츠러버", rating: 5, comment: "돈카츠 튀김 옷이 엄청 바삭하고 고기가 꽉 차서 씹는 맛이 최고예요. 마제소바 양념도 면발에 착착 감깁니다." },
      { author: "일식조아", rating: 4.3, comment: "언제나 사람 많은 덴 이유가 있어요. 세트 시키면 치즈 떡 튀김도 줘서 귀여워요." }
    ]
  },
  {
    id: 31,
    name: "무르무르 드 구스토",
    category: "양식",
    minPrice: 15000,
    maxPrice: 26000,
    menu: "트러플 크림 뇨끼 & 파스타",
    walkingTime: "안암역에서 도보 1분",
    description: "안암역 3번 출구 바로 앞 건물 4층에 위치한 고급스러운 이탈리안 다이닝. 분위기가 훌륭해 소개팅 및 모임 장소로 사랑받는 곳.",
    rating: 4.7,
    reviews: [
      { author: "소개팅성공", rating: 5, comment: "안암에서 분위기가 제일 좋은 정통 이탈리안 레스토랑이에요. 트러플 뇨끼 소스가 진짜 풍부하고 꾸덕해요!" },
      { author: "분위기티어", rating: 4.5, comment: "파스타 플레이팅도 예쁘고 와인과 함께 마시기 좋은 차분한 인테리어입니다." }
    ]
  },
  {
    id: 32,
    name: "야마토텐동",
    category: "일식",
    minPrice: 10000,
    maxPrice: 16000,
    menu: "에비텐동 (새우튀김 덮밥)",
    walkingTime: "안암역에서 도보 5분",
    description: "참살이길 골목길에 숨은 정통 일본식 튀김덮밥 텐동 전문점. 바삭함이 오래가는 튀김옷과 감칠맛 넘치는 비법 타레 소스의 만남.",
    rating: 4.6,
    reviews: [
      { author: "튀김귀신", rating: 5, comment: "온센타마고(반숙란) 톡 터뜨려 타레소스 비빈 밥에 갓 튀겨낸 새우와 김 튀김 얹어 먹으면 예술입니다." },
      { author: "안암맛집투어", rating: 4.5, comment: "주문 즉시 튀겨주셔서 진짜 바삭하고 맛있어요. 맥주 한잔 곁들이기 최적입니다." }
    ]
  },
  {
    id: 33,
    name: "헤이피 (heypie)",
    category: "카페",
    minPrice: 4500,
    maxPrice: 7500,
    menu: "수제 조각케이크 & 라떼",
    walkingTime: "안암역에서 도보 4분",
    description: "알록달록하고 아기자기한 비주얼의 커스텀 조각케이크 전문 카페. 당 충전이 필수인 시험기간 고대생들의 힐링 아지트.",
    rating: 4.5,
    reviews: [
      { author: "달콤이", rating: 5, comment: "케이크 크림이 전혀 느끼하지 않고 정말 부드러워요! 비주얼도 소장각이고 맛도 최고." },
      { author: "고대새내기", rating: 4.3, comment: "카페 인테리어가 캐릭터 소품들로 예쁘게 꾸며져 있어서 인생샷 남기기 좋습니다." }
    ]
  },
  {
    id: 34,
    name: "키라쿠",
    category: "카페",
    minPrice: 4000,
    maxPrice: 6500,
    menu: "수제 스콘 & 밀크티",
    walkingTime: "안암역에서 도보 5분",
    description: "골목 안쪽 2층 다락방 감성의 따뜻하고 고즈넉한 수제 디저트 카페. 갓 구워낸 겉바속촉 수제 스콘 스팟.",
    rating: 4.7,
    reviews: [
      { author: "스콘마니아", rating: 5, comment: "버터향 가득 솔솔 나는 따뜻한 잼 스콘에 차가운 밀크티 마시면 행복해집니다. 아늑한 분위기에요." },
      { author: "공부하는학생", rating: 4.6, comment: "카페가 아주 조용하고 평화로워서 시험기간에 잔잔히 와서 작업하기 너무 좋네요." }
    ]
  }
];

// Global variable for web browser environment
window.RESTAURANTS = RESTAURANTS;
