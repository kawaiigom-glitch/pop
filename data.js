const bandsData = [
  {
    id: 1,
    category: "브릿팝",
    title: "블러(Blur) - 90년대 브릿팝의 아이콘",
    summary: "데이먼 알반과 그레이엄 콕슨의 음악적 혁신, 90년대 브릿팝 정점에서 고릴라즈(Gorillaz)까지 이어진 아이콘",
    formed: "1988년",
    origin: "영국 런던 (London)",
    members: ["데이먼 알반 (보컬/키보드)", "그레이엄 콕슨 (기타)", "알렉스 제임스 (베이스)", "데이브 로운트리 (드럼)"],
    tags: ["브릿팝전쟁", "고릴라즈", "모던라이프", "쿨브리타니아"],
    content: "1988년 런던에서 결성된 브릿팝의 거두입니다. 영국 중산층의 일상과 문화를 위트 있게 풍자한 앨범 《Parklife》(1994)와 《The Great Escape》(1995)로 오아시스와 함께 전설적인 '브릿팝 전쟁'을 이끌었습니다. \n\n이후 미국 로파이·얼터너티브 록에 영향을 받은 셀프 타이틀 앨범 《Blur》(1997)의 'Song 2', 가스펠과 일렉트로닉을 접목한 《13》(1999)의 'Coffee & TV'처럼 끊임없이 음악적 스펙트럼을 확장했습니다. 프론트맨 데이먼 알반은 만화가 제이미 휴렛과 함께 전 세계적인 가상 밴드 **고릴라즈(Gorillaz)**를 결성해 힙합, 일렉트로니카를 아우르며 대성공을 거두기도 했습니다.\n\n추천 대표곡: 'Parklife', 'Song 2', 'Girls & Boys', 'Coffee & TV', 'The Universal'",
    imageUrl: "./images/blur.jpg",
    featuredTrack: {
      title: "Song 2",
      album: "Blur (1997)",
      youtubeVideoId: "SSbBvKaM6sk",
      youtubeUrl: "https://www.youtube.com/watch?v=SSbBvKaM6sk"
    },
    albums: [
      { title: "Parklife", year: "1994", cover: "./images/albums/blur_parklife.jpg" },
      { title: "The Great Escape", year: "1995", cover: "./images/albums/blur_the_great_escape.jpg" },
      { title: "13", year: "1999", cover: "./images/albums/blur_13.jpg" }
    ]
  },
  {
    id: 2,
    category: "브릿팝",
    title: "스웨이드(Suede) - 퇴폐미와 낭만의 글램 록",
    summary: "브릿팝의 신호탄을 쏘아 올린 브렛 앤더슨과 버나드 버틀러의 탐미적이고 드라마틱한 사운드",
    formed: "1989년",
    origin: "영국 런던 (London)",
    members: ["브렛 앤더슨 (보컬)", "버나드 버틀러 (기타)", "맷 오스만 (베이스)", "사이먼 길버트 (드럼)", "리처드 오크스 (기타)"],
    tags: ["글램록", "탐미주의", "퇴폐미", "런던청춘"],
    content: "1989년 결성되어 1993년 셀프 타이틀 데뷔 앨범으로 브릿팝 열풍의 문을 가장 먼저 열어젖힌 밴드입니다. 글램 록의 대부 데이비드 보위와 스미스(The Smiths)의 영향을 받아 퇴폐적이면서도 낭만적인 런던 청춘의 어두운 이면을 노래했습니다.\n\n보컬 브렛 앤더슨의 관능적이고 중성적인 가창과 천재 기타리스트 버나드 버틀러의 화려하고 날카로운 기타 플레이는 1집과 걸작 《Dog Man Star》(1994)에서 절정을 이뤘습니다. 이후 버틀러 탈퇴 후에도 리처드 오크스를 영입해 대중적인 팝 감각을 더한 《Coming Up》(1996)으로 거대한 상업적 성공을 거두었습니다.\n\n추천 대표곡: 'Animal Nitrate', 'So Young', 'Trash', 'Beautiful Ones', 'The Wild Ones'",
    imageUrl: "./images/suede.jpg",
    featuredTrack: {
      title: "Beautiful Ones",
      album: "Coming Up (1996)",
      youtubeVideoId: "xqovGKdgAXY",
      youtubeUrl: "https://www.youtube.com/watch?v=xqovGKdgAXY"
    },
    albums: [
      { title: "Suede", year: "1993", cover: "./images/albums/suede_suede.jpg" },
      { title: "Dog Man Star", year: "1994", cover: "./images/albums/suede_dog_man_star.jpg" },
      { title: "Coming Up", year: "1996", cover: "./images/albums/suede_coming_up.jpg" }
    ]
  },
  {
    id: 3,
    category: "브릿팝",
    title: "펄프(Pulp) - 평범한 청춘을 노래하는 이야기꾼",
    summary: "자비스 코커의 날카로운 풍자와 위트 있는 가사, 댄서블한 글램 디스코 록의 조화",
    formed: "1978년",
    origin: "영국 셰필드 (Sheffield)",
    members: ["자비스 코커 (보컬/기타)", "러셀 시니어 (기타/바이올린)", "캔디다 도일 (키보드)", "스티브 매키 (베이스)", "닉 뱅크스 (드럼)"],
    tags: ["디퍼런트클래스", "계급풍자", "블랙코미디", "셰필드사운드"],
    content: "1978년 셰필드에서 결성되어 무려 15년 가까운 기나긴 무명 시절을 견뎌낸 끝에 90년대 중반 브릿팝의 가장 우아하고 날카로운 이야기꾼으로 등극한 밴드입니다. \n\n프론트맨 자비스 코커는 영국의 계급 격차, 소외된 청춘의 연애와 성, 일상의 찌질함과 환희를 기가 막힌 관찰력과 블랙코미디로 풀어냈습니다. 1995년 명반 《Different Class》는 상류층 흉내를 내는 이들을 유쾌하게 조롱한 역사적 명곡 'Common People'과 서정적이면서도 댄서블한 'Disco 2000'을 연이어 히트시키며 머큐리 프라이즈를 거머쥐었습니다.\n\n추천 대표곡: 'Common People', 'Disco 2000', 'Babies', 'Sorted for E's & Wizz'",
    imageUrl: "./images/pulp.jpg",
    featuredTrack: {
      title: "Common People",
      album: "Different Class (1995)",
      youtubeVideoId: "yuTMWgOduFM",
      youtubeUrl: "https://www.youtube.com/watch?v=yuTMWgOduFM"
    },
    albums: [
      { title: "His 'n' Hers", year: "1994", cover: "./images/albums/pulp_his_n_hers.jpg" },
      { title: "Different Class", year: "1995", cover: "./images/albums/pulp_different_class.jpg" },
      { title: "This Is Hardcore", year: "1998", cover: "./images/albums/pulp_this_is_hardcore.jpg" }
    ]
  },
  {
    id: 6,
    category: "브릿팝",
    title: "더 버브(The Verve) - 사이키델릭과 오케스트럴 록의 웅장한 찬가",
    summary: "리처드 애쉬크로프트의 고독한 카리스마와 90년대 영국 음악을 상징하는 명곡 'Bitter Sweet Symphony'의 주인공",
    formed: "1990년",
    origin: "영국 그레이터 맨체스터 위건 (Wigan, Greater Manchester)",
    members: ["리처드 애쉬크로프트 (보컬/기타)", "닉 맥케이브 (기타)", "사이먼 존스 (베이스)", "피터 솔즈베리 (드럼)", "사이먼 통 (키보드/기타)"],
    tags: ["어반힘스", "비터스위트심포니", "스페이스록", "슈게이징사이키델릭"],
    content: "1990년 영국 위건에서 결성된 5인조 밴드로, 초기에는 몽환적인 스페이스 록과 슈게이징, 사이키델릭 사운드로 출발해 90년대 후반 브릿팝 역사상 가장 웅장하고 서정적인 정점에 도달한 전설적인 밴드입니다.\n\n기타리스트 닉 맥케이브의 환각적이고 광활한 사운드스케이프와 보컬 리처드 애쉬크로프트의 처절하면서도 시적인 영혼의 목소리는 데뷔작 《A Storm in Heaven》(1993)과 2집 《A Northern Soul》(1995)을 거치며 독보적인 음악성을 구축했습니다. \n\n이후 1997년 발표한 불후의 명반 《Urban Hymns》는 역사적인 현악 스트링 명곡 'Bitter Sweet Symphony'와 영국 차트 1위를 기록한 서정적인 록 발라드 'The Drugs Don't Work', 'Lucky Man' 등을 연달아 터뜨리며 오아시스의 뒤를 이어 브릿팝 전성기의 마지막 불꽃을 화려하게 장식했습니다.\n\n추천 대표곡: 'Bitter Sweet Symphony', 'The Drugs Don't Work', 'Lucky Man', 'Sonnet', 'History'",
    imageUrl: "./images/verve.jpg",
    featuredTrack: {
      title: "Bitter Sweet Symphony",
      album: "Urban Hymns (1997)",
      youtubeVideoId: "1lyu1KKwC74",
      youtubeUrl: "https://www.youtube.com/watch?v=1lyu1KKwC74"
    },
    albums: [
      { title: "A Storm in Heaven", year: "1993", cover: "./images/albums/verve_storm.jpg" },
      { title: "A Northern Soul", year: "1995", cover: "./images/albums/verve_northern_soul.jpg" },
      { title: "Urban Hymns", year: "1997", cover: "./images/albums/verve_urban_hymns.jpg" }
    ]
  },
  {
    id: 4,
    category: "매드체스터",
    title: "스톤 로지스(The Stone Roses) - 매드체스터 씬의 전설",
    summary: "사이키델릭 록과 댄스 비트를 융합해 매드체스터와 브릿팝의 토대를 닦은 전설, 그리고 존 스콰이어의 씨홀시즈(The Seahorses)",
    formed: "1983년",
    origin: "영국 맨체스터 (Manchester)",
    members: ["이언 브라운 (보컬)", "존 스콰이어 (기타)", "매니 (Gary Mounfield, 베이스)", "레니 (Alan Wren, 드럼)"],
    tags: ["매드체스터", "사이키델릭", "씨홀시즈", "오아시스의영웅"],
    content: "1983년 맨체스터에서 결성되어 1989년 발표한 전설적인 데뷔 앨범 《The Stone Roses》 한 장으로 영국 록 역사를 뒤흔든 밴드입니다. 60년대 사이키델릭 팝 멜로디와 80년대 후반 애시드 하우스의 댄서블한 그루브를 결합해 '매드체스터' 음악 혁명을 이끌었습니다. 오아시스를 비롯한 90년대 브릿팝 세대 전체가 스톤 로지스를 보고 밴드를 시작했다고 고백할 정도로 막대한 영향력을 남겼습니다.\n\n불후의 명연주를 남긴 기타리스트 존 스콰이어(John Squire)는 밴드 해체 전후로 새로운 밴드 **씨홀시즈(The Seahorses)**를 결성하여 데뷔 앨범 《Do It Yourself》(1997)와 대표곡 'Love Is the Law' 등으로 브릿팝 후기에도 빛나는 멜로디와 기타 사운드를 선보였습니다.\n\n추천 대표곡: 'I Wanna Be Adored', 'She Bangs the Drums', 'Fools Gold', 'Waterfall', 'Made of Stone' (씨홀시즈: 'Love Is the Law')",
    imageUrl: "./images/stone.jpg",
    featuredTrack: {
      title: "I Wanna Be Adored",
      album: "The Stone Roses (1989)",
      youtubeVideoId: "4D2qcbu26gs",
      youtubeUrl: "https://www.youtube.com/watch?v=4D2qcbu26gs"
    },
    albums: [
      { title: "The Stone Roses", year: "1989", cover: "./images/albums/stone_debut.jpg" },
      { title: "Second Coming", year: "1994", cover: "./images/albums/stone_second_coming.jpg" },
      { title: "The Seahorses - Do It Yourself", year: "1997", cover: "./images/albums/seahorses_diy.jpg" }
    ]
  },
  {
    id: 5,
    category: "매드체스터",
    title: "해피 먼데이스(Happy Mondays) - 레이브와 록의 경계를 허물다",
    summary: "팩토리 레코드와 하시엔다의 광기를 록과 애시드 하우스로 완성한 매드체스터 레이브의 상징",
    formed: "1980년",
    origin: "영국 샐포드 / 맨체스터 (Salford, Manchester)",
    members: ["숀 라이더 (보컬)", "베즈 (Bez, 댄서/퍼커션)", "게리 웰런 (드럼)", "폴 라이더 (베이스)", "마크 데이 (기타)"],
    tags: ["하시엔다", "팩토리레코드", "애시드하우스", "24시간파티피플"],
    content: "1980년 맨체스터의 노동자 동네 샐포드에서 결성된 해피 먼데이스는 전설적인 클럽 '하시엔다(Haçienda)'와 팩토리 레코드를 거점으로 록과 댄스 음악의 경계를 완전히 허물어버린 밴드입니다.\n\n프론트맨 숀 라이더의 읊조리는 듯한 나른하고 거친 보컬, 펑키한 베이스라인과 댄서블한 그루브, 그리고 무대 위에서 마라카스를 흔들며 춤추던 상징적인 멤버 '베즈(Bez)'의 존재감은 당시 영국의 레이브 문화 그 자체였습니다. 프로듀서 폴 오큰폴드가 리믹스한 명반 《Pills 'n' Thrills and Bellyaches》(1990)는 록 밴드가 클럽 댄스 플로어를 어떻게 점령할 수 있는지 증명한 걸작입니다.\n\n추천 대표곡: 'Step On', 'Kinky Afro', 'Loose Fit', '24 Hour Party People', 'Hallelujah'",
    imageUrl: "./images/happy.jpg",
    featuredTrack: {
      title: "Step On",
      album: "Pills 'n' Thrills and Bellyaches (1990)",
      youtubeVideoId: "mFBQ0PH5rM4",
      youtubeUrl: "https://youtu.be/mFBQ0PH5rM4?si=HLJ4r48mzxhxaija"
    },
    albums: [
      { title: "Bummed", year: "1988", cover: "./images/albums/happy_bummed.jpg" },
      { title: "Pills 'n' Thrills and Bellyaches", year: "1990", cover: "./images/albums/happy_pills.jpg" },
      { title: "...Yes Please!", year: "1992", cover: "./images/albums/happy_yes_please.jpg" }
    ]
  }
];
