const media = (file: string) => import.meta.env.BASE_URL + 'media/' + file

export const images = {
  logo: media('brand-logo.png'),
  logoLight: media('brand-logo-light.png'),
  orbitalHero: media('iss-hero.webp'),
  space: media('space.jpg'),
  earth: media('earth.jpg'),
  river: media('river.png'),
  radar: media('radar.png'),
  marine: media('marine.png'),
  video: media('overview.mp4'),
  reel: media('aerospace-reel.mp4'),
  reelPoster: media('aerospace-reel.jpg'),
  videoPoster: media('hero.jpg'),
  earthMap: media('earth-map.jpg'),
}

export const company = {
  name: '레이다앤스페이스',
  reelHeadline: '관측의 범위를 넓히다.',
  headlines: { a: ['지상에서', '궤도까지.'], b: ['우주를 관측하는', '기술을 만듭니다.'], c: ['지구를 읽고', '우주를 보다.'] } as Record<string, string[]>,
  summary: '위성 시스템과 레이다 엔지니어링, 데이터 처리 소프트웨어로 지상과 우주의 관측 과제를 다룹니다.',
  about: '레이다앤스페이스는 2015년 위스페이스와 레이다솔루션의 합병으로 출범했습니다. 위성 관제와 우주환경 연구, 민간 레이다 시스템 분야의 경험을 바탕으로 관측 장비와 데이터 처리 소프트웨어를 개발합니다.',
  website: 'https://www.radarnspace.kr/',
  news: 'https://www.radarnspace.kr/forum',
  email: 'parksj@radarnspace.kr',
  phone: '042-341-1991',
  address: '대전광역시 유성구 관평동 한신에스메카 314호',
}

export const designs = [
  { id: 'a', name: 'Orbital', description: '검은 우주와 얇은 빛의 고리', image: images.earth },
  { id: 'b', name: 'Orbital Data', description: '입자 궤도로 탐색하는 대화형 지구', image: images.earth },
  { id: 'c', name: 'Earthrise', description: '지구의 곡률과 현장 사진을 따라가는 구성', image: images.earth },
] as const

export const businesses = [
  { id: 'satellite', name: '위성 시스템', en: 'Satellite Systems', text: '위성 개발 지원, 위성 관제 소프트웨어 및 지상국 시스템을 다룹니다.', image: images.space },
  { id: 'weather', name: '우주기상 및 우주감시', en: 'Space Weather', text: '태양풍과 전리층 관측, 우주기상 자료 처리 및 우주위험 대응에 필요한 기술을 연구합니다.', image: images.earth },
  { id: 'radar', name: '레이다 시스템', en: 'Radar Systems', text: '항공기 검출, 해양 관측, 선박 안전 등 목적에 맞는 레이다 시스템을 개발합니다.', image: images.radar },
  { id: 'water', name: '환경 및 수자원', en: 'Water & Environment', text: '하천 표면 유속 관측과 위성영상 처리를 활용해 물관리와 환경 관측을 지원합니다.', image: images.river },
  { id: 'sensor', name: '지능형 시스템', en: 'AI Sensor Networks', text: '건설 현장과 도시 환경에서 센서 데이터를 수집하고 분석하는 기술을 다룹니다.', image: null },
] as const

export const applications = {
  satellite: [
    { name: '초소형 위성 지상국', text: '큐브샛과 초소형 위성의 원격 명령, 궤도 예측 및 데이터 송수신을 지원합니다.' },
    { name: '위성 개발 자문 및 사업기획', text: '위성시스템·통신·항법·관제와 영상처리 소프트웨어 개발에 필요한 자문을 제공합니다.' },
    { name: 'SAR 검보정', text: '위성 영상레이다 데이터의 품질을 개선하기 위한 검보정 시스템을 다룹니다.' },
  ],
  weather: [
    { name: '우주전파재난 경보지수', text: '우주전파환경 변화가 위성, 항공, 항법, 전력 및 무선통신기기에 미치는 영향을 분석합니다.' },
    { name: '전리층 관측 시스템', text: 'VIPIR 송수신 시스템으로 전리층 사입사 관측을 지원합니다.' },
    { name: '태양풍과 태양전파 관측', text: '태양풍 예보 모델과 검증 시스템을 연구하고 태양전파 관측기 설계를 다룹니다.' },
  ],
  radar: [
    { name: '지표투과레이다', text: '전자파로 지하를 탐사하며, 차량 탑재형 3차원 레이다를 공항 활주로 검사에 활용하는 구성을 소개합니다.' },
    { name: '해양물체 충돌 방지 레이다', text: '소형 선박 주변 물체를 감지하고 접근 거리와 방향에 따라 경보를 제공합니다.' },
    { name: '우주감시 레이다 시뮬레이터', text: '안테나 배열과 신호를 모의해 배열 구성에 따른 신호 감도와 관측 성능을 평가합니다.' },
  ],
  water: [
    { name: '2차원 표면유속 레이다', text: 'RiverEye-P1501은 비접촉 방식으로 하천의 표면유속 분포를 관측합니다.' },
    { name: '도시침수 경보', text: '레이다 수위계와 IoT를 연계해 침수를 모니터링하고 딥러닝으로 위험을 분석합니다.' },
    { name: 'AI 기반 위성영상 처리', text: '위성영상을 활용해 수질을 감시하고 농경지 탐지, 댐 수위 추정, 하천 경관 분석을 수행합니다.' },
  ],
  sensor: [
    { name: '고위험 공사현장 안전관리', text: '근로자의 위치와 상태를 모니터링하고 가상 펜스로 지정한 위험구역의 진입을 알립니다.' },
    { name: '도시 통합환경 네트워크', text: '분산된 환경 센서에서 수집한 측정 정보를 중앙 상황실로 전송하고 분석 결과를 공유합니다.' },
  ],
}

export const productGroups = [
  { id: 'water', name: '하천 관측 장비', en: 'Water Monitoring' },
  { id: 'radar', name: '감시·해양 레이다', en: 'Surveillance & Marine Radar' },
] as const

export const products = [
  { group: 'water', name: '하천레이다', en: 'RiverEye-P1501', image: images.river, type: '비접촉 표면 유속 관측', details: ['UHF 대역 FMCW', '2차원 표면 유속 관측', '태양전지 기반 무인 운용'] },
  { group: 'radar', name: '항공기 검출 레이다', en: 'ASRS-P1401', image: images.radar, type: '위성 레이저 거리 측정 시설 지원', details: ['SLR 시설 주변 항공기 진입 감시', 'X 대역 Pulse Doppler'] },
  { group: 'radar', name: '해양레이다', en: 'Seazonde', image: images.marine, type: '해양 관측', details: ['해류 및 해일 관측', '한국 연안 환경에 맞춘 구조'] },
]

export const projects = [
  { year: '2022–2023', name: '고위험 공사현장 스마트 안전관리시스템 서비스 사업화' },
  { year: '2022', name: '우주기상 예경보체계 자료표출 설계 지원' },
  { year: '2021–2022', name: '댐 구축 안전관리시스템' },
  { year: '2020–2022', name: '지표투과탐사레이다(GPR) 기술 고도화 및 국산화 개발' },
  { year: '2020–2022', name: '비접촉식 유속계를 이용한 하천 유량조사 기술 개발' },
  { year: '2018–2020', name: '우주전파재난 산업피해 예측 및 대응체계 개발' },
  { year: '2017', name: '전리층 레이다(VIPIR) 송신시스템 구축사업 수주' },
  { year: '2017', name: '태양풍 예측기술 및 모델분석 연구 사업 수주' },
  { year: '2015', name: 'GK-2A 우주기상자료처리시스템 개발 사업 수주' },
  { year: '2015', name: '전리층 레이다(VIPIR) 수신시스템 구축' },
]







export const history = [
  { name: '2012', text: '위스페이스와 레이다솔루션 설립' },
  { name: '2015', text: '두 회사 합병 및 레이다앤스페이스 출범' },
  { name: '2018', text: '하천레이다 생산 공장 등록' },
]

export const software = [
  { name: '위성 관제 소프트웨어', text: '위성 원격 명령, 궤도 예측과 데이터 송수신을 지원하는 지상국 소프트웨어입니다.' },
  ...applications.water.slice(1),
  ...applications.sensor,
]

export const research = [
  applications.satellite[2],
  applications.weather[2],
  applications.radar[2],
]


export const orbitalStory = [
  { id: 'orbit', label: 'Satellite Systems', title: '궤도에서 내려다보다.', text: '위성 관제와 지상국 시스템으로 궤도에서 수집한 데이터를 지상에 연결합니다.', image: images.space, position: 'center 56%', framing: 'wide' },
  { id: 'radar', label: 'Radar Engineering', title: '현장의 신호를 포착하다.', text: '관측 대상과 환경에 맞춰 레이다 시스템을 설계합니다.', image: images.radar, position: 'center', framing: 'equipment' },
  { id: 'river', label: 'Water Observation', title: '물의 흐름을 읽다.', text: '하천에 설치된 레이다로 수면에 닿지 않고 표면 유속을 관측합니다.', image: images.river, position: 'center', framing: 'field' },
] as const
