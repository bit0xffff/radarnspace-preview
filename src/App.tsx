import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { applications, businesses, company, history, images } from './content'
import { datasheet, library, productFamilies, productImage } from './productLibrary'
import './CompanySite.css'

const LegacyPreview = lazy(() => import('./LegacyPreview'))
const menu = [
  { id: 'about', label: '회사소개', title: 'Company Overview' },
  { id: 'business', label: '주요사업', title: 'Our Business' },
  { id: 'products', label: '제품', title: 'Products' },
  { id: 'contact', label: '연락처', title: 'Contact' },
  { id: 'join', label: 'Join Us', title: 'Join Us' },
] as const
const companyPages = [
  { id: 'about', label: '회사 개요', title: 'Company Overview' },
  { id: 'about/greeting', label: '대표인사말', title: 'CEO Message' },
  { id: 'about/organization', label: '조직도', title: 'Organization' },
] as const

const productContact = 'sales@radarnspace.kr'
const productPath = '#/products'
const modelPath = (model: string) => productPath + '/' + model
const officialAbout = company.website + 'about-us'
const officialContact = company.website + 'contact'
const officialMedia = import.meta.env.BASE_URL + 'media/'
const contactPages = [
  { id: 'contact', label: '문의 안내', title: 'Contact' },
  { id: 'contact/directions', label: '오시는 길', title: 'Directions' },
] as const
const menuLinks = {
  about: companyPages.map(page => ({ href: '#/' + page.id, label: page.label })),
  business: [
    { href: '#/business', label: '사업 분야 전체' },
    ...businesses.map(item => ({ href: '#/business?field=' + item.id, label: item.name })),
  ],
  products: [
    { href: productPath, label: '전체 제품' },
    ...productFamilies.map(group => ({ href: productPath + '?family=' + group.id, label: group.label })),
  ],
  contact: contactPages.map(page => ({ href: '#/' + page.id, label: page.label })),
  join: [{ href: '#/join', label: '채용 안내' }, { href: company.news, label: '공식 채용 공지 ↗' }],
}
const systemsPath = productPath + '?family=System'
const featuredFamilies = productFamilies.slice(0, 4)
const featureCards = library.filter(product => product.featured)
const reflector = library.find(product => product.family === 'System')!

function Search({ query = '', family = '' }: { query?: string; family?: string }) {
  const [value, setValue] = useState(query)
  return <form className="rns-search" role="search" onSubmit={event => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (value.trim()) params.set('q', value.trim())
    if (family) params.set('family', family)
    window.location.hash = productPath + (params.size ? '?' + params : '')
  }}>
    <label className="sr-only" htmlFor="rns-product-query">제품 검색</label>
    <input id="rns-product-query" type="search" value={value} onChange={event => setValue(event.target.value)}
      placeholder="모델명, 주파수 또는 제품군" />
    <button type="submit">검색</button>
  </form>
}

function DatasheetLink({ model }: { model: string }) {
  return <a className="rns-button" href={datasheet(model)} aria-label={model + ' datasheet PDF'} download>Datasheet ↗</a>
}

function CategoryCards() {
  return <section className="rns-section" aria-labelledby="rns-categories">
    <div className="rns-wrap">
      <h2 id="rns-categories">Product Categories</h2>
      <div className="rns-grid">
        {featuredFamilies.map(family => <a className="rns-card" key={family.id} href={productPath + '?family=' + family.id}>
          <h3>{family.name}</h3><p>{family.description}</p>
          <strong>{library.filter(product => product.family === family.id).length} Products →</strong>
        </a>)}
      </div>
    </div>
  </section>
}

function DatasheetTable({ products, filtered = false }: { products: typeof library; filtered?: boolean }) {
  return <section className="rns-section rns-gray" aria-labelledby="rns-library">
    <div className="rns-wrap">
      <h2 id="rns-library">{filtered ? '데이터시트 자료실' : 'Datasheet Library'}</h2>
      {filtered && <p className="rns-count" role="status">제품 {products.length}개</p>}
      {products.length ? <div className="rns-table-wrap" tabIndex={0} role="region" aria-label="Datasheets">
        <table>
          <thead><tr><th scope="col">{filtered ? '제품군' : 'Category'}</th><th scope="col">{filtered ? '모델명' : 'Model'}</th><th scope="col">{filtered ? '주요 사양' : 'Key Specifications'}</th><th scope="col">{filtered ? '다운로드' : 'Download'}</th></tr></thead>
          <tbody>{products.map(product => <tr key={product.model}>
            <td>{product.family}</td><th scope="row"><a className="rns-model-link" href={modelPath(product.model)}>{product.model}</a></th><td>{product.specs?.join(' · ') ?? 'See datasheet'}</td>
            <td><DatasheetLink model={product.model} /></td>
          </tr>)}</tbody>
        </table>
      </div> : <p className="rns-empty">검색 조건에 맞는 제품이 없습니다. <a href={productPath}>전체 제품 보기</a></p>}
    </div>
  </section>
}

function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const player = video.current
    if (!player) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      if (preference.matches) player.pause()
      else void player.play().catch(() => {})
    }
    sync()
    preference.addEventListener('change', sync)
    return () => preference.removeEventListener('change', sync)
  }, [])

  return <>
    <video ref={video} className="rns-hero-bg rns-korea-video" src={officialMedia + 'korea-orbit.webm'}
      poster={officialMedia + 'korea-orbit.jpg'} loop muted playsInline preload="none" aria-hidden="true"
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <button type="button" className="rns-video-toggle" aria-label={playing ? '메인 영상 일시정지' : '메인 영상 재생'}
      onClick={() => {
        const player = video.current
        if (!player) return
        if (player.paused) void player.play().catch(() => {})
        else player.pause()
      }}>{playing ? '영상 일시정지' : '영상 재생'}</button>
  </>
}

function Banner({ image, video, title, label, children }: { image?: string; video?: boolean; title: ReactNode; label?: string; children?: ReactNode }) {
  return <section className={video ? 'rns-hero rns-home-hero' : 'rns-hero'}>
    {video ? <HeroVideo /> : image && <img className="rns-hero-bg" src={image} alt="" fetchPriority="high" />}
    <div className="rns-wrap rns-hero-layout"><div className="rns-hero-copy">
      {label && <p className="rns-hero-label">{label}</p>}
      <h1>{title}</h1>
      {children}
    </div></div>
  </section>
}

function Home() {
  return <div className="rns-home">
    <Banner video title={<>지상에서 궤도까지,<br />관측의 범위를 넓히다</>} label={company.name}>
      <p>{company.summary}</p>
      <button type="button" className="rns-home-scroll" onClick={() => {
        const intro = document.getElementById('home-company')
        intro?.focus({ preventScroll: true })
        intro?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
      }}>회사와 사업 보기 <span aria-hidden="true">↓</span></button>
    </Banner>
    <section id="home-company" className="rns-home-section rns-home-company" tabIndex={-1}>
      <div className="rns-wrap rns-home-intro">
        <div>
          <h2>우주 기술과 레이다 엔지니어링</h2>
          <p>{company.about}</p>
          <a className="rns-button" href="#/about">회사 개요와 연혁 →</a>
        </div>
        <img className="rns-content-photo" src={images.river} alt="하천에 설치된 표면유속 관측 장비" loading="lazy" />
      </div>
    </section>
    <section className="rns-home-section rns-home-business">
      <div className="rns-wrap">
        <h2>주요사업</h2>
        <div className="rns-grid rns-business-grid">
          {businesses.map(item => <a className="rns-card" key={item.id} href={'#/business?field=' + item.id}>
            <h3>{item.name}</h3><p>{item.text}</p><span aria-hidden="true">↗</span>
          </a>)}
        </div>
      </div>
    </section>
    <section className="rns-home-section rns-home-links">
      <div className="rns-wrap rns-home-notice">
        <h2>회사 소식</h2>
        <a className="rns-button" href={company.news}>공식 공지 보기 ↗</a>
      </div>
    </section>
    <section className="rns-home-section rns-home-partners">
      <div className="rns-wrap">
        <h2>협력 기관 및 주요 사업</h2>
        <div className="rns-partnership-grid">
          <article className="rns-card"><h3>한국전자통신연구원 (ETRI)</h3>
            <p>창업 기업 승인 및 1실 1기업 맞춤형 기술기업 선정</p><a href={officialAbout}>회사 연혁 ↗</a>
          </article>
          <article className="rns-card"><h3>KT SAT</h3>
            <p>위성관제시스템 개발 지원 및 위성관제 표준 플랫폼 개발</p><a href={officialAbout}>사업 실적 ↗</a>
          </article>
          <article className="rns-card"><h3>국립전파연구원</h3>
            <p>2016년 국립전파연구원장 표창 수상</p><a href={officialAbout}>수상 이력 ↗</a>
          </article>
          <article className="rns-card"><h3>천리안위성 2A호 (GK-2A)</h3>
            <p>우주기상 자료처리시스템 및 모의자료 생성 소프트웨어 개발</p><a href={company.website + 'space-business'}>우주사업 실적 ↗</a>
          </article>
        </div>
      </div>
    </section>
  </div>
}

function ProductOverview() {
  return <>
    <Banner image={images.radar} title={<>RF Products &amp; Space<br />Engineering Library</>}>
      <p>RF modules, synthesizers, antennas, filters and SAR calibration systems from Radar &amp; Space.</p>
      <Search />
    </Banner>
    <CategoryCards />
    <section className="rns-section rns-gray">
      <div className="rns-wrap">
        <h2>Featured Products</h2>
        <div className="rns-grid">
          {featureCards.map(product => <article className="rns-card rns-product-card" key={product.model}>
            <span className="rns-tag">{product.family}</span>
            {product.image && <img src={productImage(product.model)} alt={product.model} loading="lazy" />}
            <h3><a className="rns-model-link" href={modelPath(product.model)}>{product.model}</a></h3>
            <ul>{product.specs?.map(spec => <li key={spec}>{spec}</li>)}</ul>
            <DatasheetLink model={product.model} />
          </article>)}
        </div>
      </div>
    </section>
    <section className="rns-section">
      <div className="rns-wrap rns-system">
        <img src={productImage(reflector.model)} alt="RNS-CR28-C49 corner reflector" loading="lazy" />
        <div><h2>SAR Calibration Systems</h2><p className="rns-system-intro">Trihedral corner reflector for satellite SAR calibration.</p>
          <dl className="rns-description">
            <div><dt>Model</dt><dd><a className="rns-model-link" href={modelPath(reflector.model)}>{reflector.model}</a></dd></div>
            <div><dt>Type</dt><dd>{reflector.specs?.[0]}</dd></div>
            <div><dt>RCS</dt><dd>{reflector.specs?.[1]}</dd></div>
            <div><dt>Validation</dt><dd>49.43 dBsm measured by Sentinel-1A SAR</dd></div>
          </dl>
          <DatasheetLink model={reflector.model} />
        </div>
      </div>
    </section>
  </>
}

function Products({ params, overview }: { params: URLSearchParams; overview: boolean }) {
  const query = params.get('q') ?? ''
  const family = productFamilies.find(item => item.id === params.get('family'))?.id ?? ''
  const normalize = (value: string) => value.toLowerCase().replace(/\s+/g, '').replace(/[–—]/g, '-')
  const products = library.filter(product => {
    const category = productFamilies.find(item => item.id === product.family)
    const searchable = normalize([product.model, product.family, category?.label, category?.name, category?.description, ...product.specs ?? []].join(' '))
    return (!family || product.family === family) && query.trim().split(/\s+/).every(term => searchable.includes(normalize(term)))
  })
  return <>
    <div className="rns-wrap rns-lookup">
      {!overview && <Search query={query} family={family} />}
      <nav className="rns-filters" aria-label="제품군">
        {[{ id: '', label: '전체 제품' }, ...productFamilies].map(item => {
          const next = new URLSearchParams()
          if (query) next.set('q', query)
          if (item.id) next.set('family', item.id)
          return <a key={item.id} href={productPath + (next.size ? '?' + next : '')}
            aria-current={item.id === family ? 'true' : undefined}>{item.label}</a>
        })}
      </nav>
    </div>
    <DatasheetTable products={products} filtered />
  </>
}

function ProductDetail({ product }: { product: typeof library[number] }) {
  const family = productFamilies.find(item => item.id === product.family)
  const familyPath = productPath + '?family=' + product.family
  const contact = 'mailto:' + productContact + '?subject=' + encodeURIComponent(product.model + ' 제품 문의')
  return <>
    <nav className="rns-product-crumbs" aria-label="현재 위치"><div className="rns-wrap">
      <a href="#/">홈</a><span aria-hidden="true">/</span>
      <a href={productPath}>제품</a><span aria-hidden="true">/</span>
      <a href={familyPath}>{family?.label}</a><span aria-hidden="true">/</span>
      <span aria-current="page">{product.model}</span>
    </div></nav>
    <section className="rns-product-hero">
      <div className="rns-wrap rns-product-hero-layout">
        <div>
          <p className="rns-product-family">{family?.label}</p>
          <h1>{product.model}</h1>
          <p>{family?.name}{product.specs?.[0] && ' · ' + product.specs[0]}</p>
          <div className="rns-product-actions">
            <DatasheetLink model={product.model} />
            <a className="rns-button" href={contact}>제품 문의</a>
          </div>
        </div>
        <div className="rns-product-visual">
          {product.image && <img src={productImage(product.model)} alt={product.model + ' 제품 사진'} fetchPriority="high" />}
          <h2>핵심 사양</h2>
          {product.specs?.length ? <ul>{product.specs.map(spec => <li key={spec}>{spec}</li>)}</ul>
            : <p>상세 사양은 데이터시트에서 확인할 수 있습니다.</p>}
        </div>
      </div>
    </section>
    <div className="rns-wrap rns-product-detail">
      <div className="rns-product-sections">
        <section className="rns-card">
          <h2>제품 개요</h2>
          <p>{product.overview ?? '동작 조건과 측정 자료는 모델별 데이터시트에서 확인할 수 있습니다.'}</p>
        </section>
        {product.features && <section className="rns-card">
          <h2>주요 특징</h2>
          <dl className="rns-feature-grid">{product.features.map(feature => <div key={feature.title}><dt>{feature.title}</dt><dd>{feature.text}</dd></div>)}</dl>
        </section>}
        <section className="rns-card">
          <h2>상세 자료</h2>
          <p>전기적 특성, 시험 조건과 외형 치수는 제품 데이터시트를 참고해 주세요.</p>
          <DatasheetLink model={product.model} />
        </section>
      </div>
      <aside className="rns-card rns-product-summary">
        <h2>제품 요약</h2>
        <dl className="rns-description">
          <div><dt>모델명</dt><dd>{product.model}</dd></div>
          <div><dt>제품군</dt><dd><a href={familyPath}>{family?.label}</a></dd></div>
        </dl>
        <a className="rns-button" href={contact}>제품 문의</a>
      </aside>
    </div>
  </>
}

function CompanyContent({ page, field }: { page: string; field: string | null }) {
  const visibleBusinesses = businesses.filter(item => !field || item.id === field)
  return <div className="rns-wrap rns-company-content">
    {(page === 'about' || page.startsWith('about/')) && <nav className="rns-filters rns-company-links" aria-label="회사소개 메뉴">
      {companyPages.map(item => <a key={item.id} href={'#/' + item.id} aria-current={page === item.id ? 'page' : undefined}>{item.label}</a>)}
    </nav>}
    {page === 'about' && <>
      <h2>{company.name}</h2>
      <p>위스페이스와 레이다솔루션은 2012년 각각 우주사업과 민간 레이다 시스템 엔지니어링 분야에서 출발했습니다. 두 회사는 2015년 합병해 레이다앤스페이스를 출범시키고 위성, 우주환경 관측, 레이다 개발 경험을 한데 모았습니다.</p>
      <p><a className="rns-source" href={officialAbout}>공식 회사소개 ↗</a></p>
      <h2>연혁</h2><dl className="rns-description">
        {history.map(item => <div key={item.name}><dt>{item.name}</dt><dd>{item.text}</dd></div>)}
      </dl>
    </>}
    {page === 'about/greeting' && <div className="rns-greeting">
      <img className="rns-content-photo" src={officialMedia + 'company-official.png'} alt="안테나 앞에서 촬영한 레이다앤스페이스 공식 회사소개 사진" />
      <div>
        <h2>레이다앤스페이스를 찾아주셔서 감사합니다.</h2>
        <p>레이다앤스페이스는 우주사업과 민간 레이다 엔지니어링 분야에서 쌓아온 경험을 바탕으로, 지상과 우주의 관측에 필요한 기술을 개발하고 있습니다.</p>
        <p>현장마다 다른 관측 조건과 요구를 살피고, 장비 설계부터 데이터 처리까지 고객에게 필요한 솔루션을 제안하겠습니다.</p>
        <p><a className="rns-source" href={officialAbout}>공식 회사소개를 바탕으로 작성 · 사진 출처 ↗</a></p>
      </div>
    </div>}
    {page === 'about/organization' && <p>공식 조직도는 자료 확인 후 게시할 예정입니다.</p>}
    {page === 'business' && (field ? visibleBusinesses.map(business => <section key={business.id}>
      <p className="rns-system-intro">{business.text}</p>
      <dl className="rns-description">{applications[business.id].map(item => <div key={item.name}><dt>{item.name}</dt><dd>{item.text}</dd></div>)}</dl>
      <a className="rns-button" href="#/business">사업 분야 전체 보기</a>
    </section>) : <div className="rns-grid">
      {businesses.map(business => <a className="rns-card" key={business.id} href={'#/business?field=' + business.id}>
        <span className="rns-tag">{business.en}</span><h3>{business.name}</h3><p>{business.text}</p>
      </a>)}
    </div>)}
    {page === 'contact' && <dl className="rns-description">
      <div><dt>대표 전화</dt><dd><a href={'tel:' + company.phone}>{company.phone}</a></dd></div>
      <div><dt>대표 이메일</dt><dd><a href={'mailto:' + company.email}>{company.email}</a></dd></div>
      <div><dt>제품 문의</dt><dd><a href={'mailto:' + productContact}>{productContact}</a></dd></div>
      <div><dt>팩스</dt><dd>042-380-1993</dd></div>
      <div><dt>주소</dt><dd>{company.address} · <a href="#/contact/directions">오시는 길</a></dd></div>
    </dl>}
    {page === 'contact/directions' && <>
      <h2>방문 주소</h2><p>{company.address}</p>
      <a className="rns-button" href={officialContact}>공식 위치 안내 ↗</a>
    </>}
    {page === 'join' && <>
      <h2>채용 안내</h2>
      <p>채용 관련 공지는 공식 홈페이지 게시판에서 확인해 주세요.</p>
      <a className="rns-button" href={company.news}>공식 공지 게시판 ↗</a>
    </>}
  </div>
}

function Footer({ corporate }: { corporate: boolean }) {
  const email = corporate ? company.email : productContact
  return <footer className="rns-footer" lang="en">
    <div className="rns-wrap">
      <div className="rns-footer-grid">
        <section>
          <h2>Radar &amp; Space Co., Ltd.</h2>
          <p lang={corporate ? 'ko' : 'en'}>{corporate ? company.summary : 'Radar & Space provides RF modules, antenna systems, SAR calibration solutions, and space RF engineering services for radar, satellite, and communication applications.'}</p>
        </section>
        {corporate ? <>
          <section lang="ko">
            <h2>회사소개</h2>
            <ul>{companyPages.map(page => <li key={page.id}><a href={'#/' + page.id}>{page.label}</a></li>)}</ul>
          </section>
          <section lang="ko">
            <h2>주요사업</h2>
            <ul>{businesses.map(item => <li key={item.id}><a href={'#/business?field=' + item.id}>{item.name}</a></li>)}</ul>
          </section>
        </> : <>
          <section lang="ko">
            <h2>제품</h2>
            <ul>{featuredFamilies.map(family => <li key={family.id}>
              <a href={productPath + '?family=' + family.id}>{family.label}</a>
            </li>)}</ul>
          </section>
          <section>
            <h2>Systems</h2>
            <ul>
              <li><a href={systemsPath}>SAR Calibration System</a></li>
              <li><a href={productPath + '?q=' + reflector.model}>Corner Reflector</a></li>
              <li><a href="#/business">Radar Test Systems</a></li>
              <li><a href={productPath}>Technical Library</a></li>
            </ul>
          </section>
        </>}
        <section>
          <h2>Contact</h2>
          <ul>
            <li>Email: <a href={'mailto:' + email}>{email}</a></li>
            <li>Tel: <a href={'tel:' + company.phone}>{company.phone}</a></li>
          </ul>
          <a className="rns-footer-sales" href={'mailto:' + email}>{corporate ? 'Contact Us' : 'Contact Sales'}</a>
        </section>
      </div>
      <div className="rns-footer-bottom">
        <p>© Radar &amp; Space Co., Ltd. All rights reserved.</p>
        <nav aria-label="Footer navigation">
          <a href="#/">Home</a>{corporate
            ? <><a lang="ko" href="#/about">회사소개</a><a lang="ko" href="#/business">주요사업</a></>
            : <><a lang="ko" href={productPath}>제품</a><a href={systemsPath}>Systems</a></>}<a href="#/contact">Contact</a>
        </nav>
      </div>
    </div>
  </footer>
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash)
  const [route, search] = hash.slice(2).split('?')
  const legacy = /^[abc](\/|$)/.test(route)
  const detailModel = route?.startsWith('products/') ? route.slice('products/'.length) : undefined
  const detailProduct = detailModel ? library.find(item => item.model === detailModel) : undefined
  const currentRoute = route === 'greeting' ? 'about/greeting' : detailModel ? 'products' : route
  const params = new URLSearchParams(search)
  const business = currentRoute === 'business' ? businesses.find(item => item.id === params.get('field')) : undefined
  const productFamily = currentRoute === 'products' ? productFamilies.find(item => item.id === (detailProduct?.family ?? params.get('family'))) : undefined
  const productOverview = currentRoute === 'products' && !detailModel && !productFamily && !params.get('q')
  const active = menu.find(item => item.id === currentRoute) ??
    companyPages.find(item => item.id === currentRoute) ?? contactPages.find(item => item.id === currentRoute)
  const title = detailProduct?.model ?? business?.name ?? productFamily?.label ?? active?.label
  const currentLink = '#/' + currentRoute + (business ? '?field=' + business.id : productFamily ? '?family=' + productFamily.id : '')
  const banner = {
    about: officialMedia + 'official-company-banner.png',
    'about/greeting': officialMedia + 'company-official.png',
    'about/organization': officialMedia + 'official-company-banner.png',
    business: business?.id === 'weather' ? officialMedia + 'korea-orbit.jpg' : business?.image ?? images.river,
    products: images.radar,
    contact: officialMedia + 'official-contact.jpg',
    'contact/directions': officialMedia + 'official-contact.jpg',
    join: officialMedia + 'official-company-banner.png',
  }[active?.id ?? 'about']

  useEffect(() => {
    const change = () => {
      setHash(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])

  useEffect(() => {
    if (!legacy) document.title = title ? title + ' | 레이다앤스페이스' : 'Radar & Space | 레이다앤스페이스'
  }, [title, legacy])

  if (legacy) return <Suspense fallback={null}><LegacyPreview /></Suspense>

  return <div className="rns-site">
    <a className="skip-link" href="#main" onClick={event => {
      event.preventDefault()
      document.getElementById('main')?.focus()
    }}>본문으로 이동</a>
    <header className="rns-header">
      <div className="rns-wrap rns-navrow">
        <a href="#/" className="rns-logo" aria-label="레이다앤스페이스 홈"><img src={images.logo} alt="Radar & Space Co., Ltd." /></a>
        <nav aria-label="주 메뉴">
          {menu.map(item => {
            const links = menuLinks[item.id]
            return <div key={item.id} className={'rns-nav-item' + (links.some(link => link.href === currentLink) ? ' rns-nav-active' : '')}>
              <a href={links[0].href} onClick={event => event.currentTarget.nextElementSibling?.removeAttribute('open')}
                aria-current={currentLink === links[0].href ? 'page' : undefined}>{item.label}</a>
              <details className="rns-nav-group" name="rns-primary-menu" onKeyDown={event => {
              if (event.key === 'Escape' && event.currentTarget.open) {
                event.currentTarget.open = false
                event.currentTarget.querySelector('summary')?.focus()
              }
            }}>
              <summary aria-label={item.label + ' 하위 메뉴'} />
              <ul className="rns-submenu">
                {links.map(link => <li key={link.href}><a href={link.href} aria-current={link.href === currentLink ? (detailProduct ? 'location' : 'page') : undefined}
                  onClick={event => event.currentTarget.closest('details')?.removeAttribute('open')}>{link.label}</a></li>)}
              </ul>
              </details>
            </div>
          })}
        </nav>
      </div>
    </header>
    <main id="main" tabIndex={-1}>
      {detailProduct ? <ProductDetail product={detailProduct} /> : detailModel ? <div className="rns-wrap rns-company-content">
        <h1>제품을 찾을 수 없습니다.</h1><a className="rns-button" href={productPath}>전체 제품 보기</a>
      </div> : productOverview ? <><ProductOverview /><Products key={hash} params={params} overview /></> : active ? <>
        <Banner image={banner} title={title} label={active.id === 'join' ? 'Careers' : active.title} />
        {active.id === 'products' ? <Products key={hash} params={params} overview={false} /> : <CompanyContent page={active.id} field={business?.id ?? null} />}
      </> : <Home />}
    </main>
    <Footer corporate={active?.id !== 'products'} />
  </div>
}
