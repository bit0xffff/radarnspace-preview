# 레이다앤스페이스 홈페이지 디자인 시안

RF 제품과 SAR 검보정 시스템을 소개하는 사내 검토용 정적 홈페이지입니다.

## 로컬 실행

Node.js 26에서 `npm ci` 후 `npm run dev`를 실행합니다. 배포용 빌드는 `npm run build`, 빌드 미리보기는 `npm run preview`입니다.

## 콘텐츠 편집

- [src/site-text.json](src/site-text.json)에서 메인 섹션 제목, 회사 소개, 대표 연락처, 사업 분야 요약, 협력 기관 목록을 관리합니다. GitHub에서 파일을 열고 연필 아이콘으로 편집한 뒤 `main`에 커밋하면 GitHub Pages에 자동 반영됩니다. 저장소 수정 권한이 필요합니다.
- 텍스트를 바꿀 때는 `"businessTitle": "주요 사업"`에서 오른쪽 따옴표 안의 값만 수정합니다. 협력 기관 로고는 [public/media/partners](public/media/partners)에 두고 목록에서 파일명과 대체 텍스트용 기관명을 수정합니다.
- 회사 연혁은 [src/site-text.json](src/site-text.json)의 `history`에서 연도별로 편집합니다. 초기 연혁의 출처는 `reference`에 있는 레이다앤스페이스 회사 소개 PDF의 첫 페이지입니다.
- 주요 사업의 소개 문구, 적용 분야, 이미지 대체 텍스트는 [src/site-text.json](src/site-text.json)의 `business`에서 관리합니다. 화면용 사진은 [public/media/business](public/media/business)에 있으며, `reference`의 회사소개 PDF에서 발췌한 이미지입니다.
- 주요 사업과 제품의 상단 배너는 [public/media/banners](public/media/banners)의 가로형 이미지를 사용합니다. 이 이미지는 분야를 설명하기 위해 생성했으며, 회사소개 PDF에서 발췌한 실제 장비 사진은 사업 카드와 상세 본문에 사용합니다.
- [src/productLibrary.ts](src/productLibrary.ts)에서 제품 모델, 제품군, 주요 사양을 관리합니다. 다운로드용 PDF는 모델명과 같은 파일명으로 [public/datasheets](public/datasheets)에 둡니다.
- 공개 가능한 이미지와 영상은 [public/media](public/media)에 둡니다. 배포 결과물에 포함됩니다.
- 원본 회사소개서와 비공개 자료는 `reference/` 또는 `private/`에 보관합니다. Git에는 `public/datasheets/`의 다운로드용 PDF를 포함합니다.

## GitHub Pages

저장소 이름은 `radarnspace-preview`입니다. GitHub 저장소의 Settings → Pages → Build and deployment → Source에서 GitHub Actions를 선택합니다. `main` 브랜치에 푸시하거나 Actions에서 워크플로를 직접 실행하면 `dist/`가 배포됩니다.

프로덕트 페이지 주소는 `/radarnspace-preview/#/products`입니다. 해시 뒤의 경로는 브라우저가 처리하므로 상세 화면 주소를 공유하거나 새로고침할 수 있습니다.

모든 화면에 검색 색인 방지 메타 태그가 적용됩니다. GitHub Pages URL에 접근할 수 있는 사람은 빌드에 포함된 자료를 열 수 있으므로 배포 자산은 공개 가능한 자료로 제한합니다.

## 콘텐츠 및 이미지 출처

- 제품 기능과 사업 연혁은 [기존 회사 홈페이지](https://www.radarnspace.kr/)와 로컬 회사소개서를 참조했습니다. 로고, 제품 이미지, 레이다 영상은 기존 회사 홈페이지의 공개 자산입니다.
- 협력 기관 로고는 [레이다앤스페이스 공식 회사 소개](https://www.radarnspace.kr/about-us)와 [KT SAT 관련 보도자료 이미지](https://v.daum.net/v/20190923150540841)에서 가져왔습니다.
- 우주 이미지와 지구 사진은 NASA의 [STS-134 지평선 사진](https://commons.wikimedia.org/wiki/File:STS-134_view_of_a_starry_sky_and_Earth%27s_horizon.jpg)과 [Apollo 17 지구 사진](https://commons.wikimedia.org/wiki/File:The_Earth_seen_from_Apollo_17.jpg)입니다.
- 3D 지구에는 [Three.js 예제 지구 텍스처](https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg)를 사용했습니다. 궤도와 스캔은 관측 개념을 설명하는 예시입니다.


- 헤더 로고와 파비콘은 프로젝트의 `icon/`에 제공된 회사 로고를 웹용으로 내보낸 자산입니다.
- A 시안 메인 사진은 [소유스 TMA-20에서 촬영한 국제우주정거장과 엔데버](https://commons.wikimedia.org/wiki/File:ISS_and_Endeavour_seen_from_the_Soyuz_TMA-20_spacecraft_23.jpg)입니다. 촬영은 NASA/ESA의 파올로 네스폴리입니다.
