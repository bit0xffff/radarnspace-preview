import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { applications, businesses, company, designs, images, orbitalStory, productGroups, products, projects, research, software, history } from './content'

const Globe = lazy(() => import('./Globe'))
const pages = [
  { id: 'about', label: '회사 소개', en: 'Company' },
  { id: 'business', label: '사업 분야', en: 'Business' },
  { id: 'products', label: '제품 및 솔루션', en: 'Products & Solutions' },
  { id: 'research', label: '연구개발', en: 'Research & Development' },
  { id: 'projects', label: '주요 실적', en: 'Projects' },
  { id: 'news', label: '회사 소식', en: 'News' },
  { id: 'contact', label: '문의', en: 'Contact' },
] as const

type Design = typeof designs[number]
type Page = typeof pages[number]['id'] | ''

function route() {
  const [, id, section] = window.location.hash.split('/')
  return {
    design: designs.find((design) => design.id === id),
    page: (pages.find((page) => page.id === section)?.id ?? '') as Page,
  }
}
const path = (id: string, page: Page = '') => '#/' + id + (page ? '/' + page : '')

function Brand({ href = '#/', dark = false }: { href?: string; dark?: boolean }) {
  return <a className="brand" href={href} aria-label="레이다앤스페이스 홈"><img src={dark ? images.logoLight : images.logo} alt="Radar & Space Co., Ltd." /></a>
}

function Header({ design, page }: { design?: Design; page: Page }) {
  return <header className="topbar">
    <div className="shell navrow">
      <Brand href={design ? path(design.id) : '#/'} dark={Boolean(design)} />
      {design && <>
        <nav className="main-nav" aria-label="주 메뉴">
          {pages.map(item => <a key={item.id} href={path(design.id, item.id)} aria-current={page === item.id ? 'page' : undefined}>{item.label}</a>)}
        </nav>
        <label className="switcher">
          <span className="sr-only">디자인 시안 전환</span>
          <select value={design.id} onChange={event => { window.location.hash = event.target.value ? path(event.target.value, page) : '#/' }}>
            <option value="">시안 선택</option>
            {designs.map(item => <option key={item.id} value={item.id}>Design {item.id.toUpperCase()}</option>)}
          </select>
        </label>
      </>}
      {!design && <span className="review-label">사내 검토용 프로토타입</span>}
    </div>
  </header>
}

function Selector() {
  return <main id="main" className="shell chooser">
    <div className="chooser-intro">
      <div><p className="eyebrow">Website Renewal</p><h1>홈페이지<br />디자인 시안<span>.</span></h1></div>
      <p>레이다앤스페이스의 새로운 홈페이지를 검토하는 공간입니다. 시안을 선택해 메인 화면과 상세 페이지를 둘러보세요.</p>
    </div>
    <div className="designs">
      {designs.map(design => <a className={'tile tile-' + design.id} href={path(design.id)} key={design.id}>
        <div className="tile-art"><img src={design.image} alt="" /><span>DESIGN {design.id.toUpperCase()}</span></div>
        <div className="tile-copy"><h2>{design.name}</h2><p>{design.description}</p><span className="tile-open">시안 보기</span></div>
      </a>)}
    </div>
  </main>
}

function Headline({ design }: { design: Design }) {
  const reduce = useReducedMotion()
  return <motion.div className="orbital-copy" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
    <p className="eyebrow">Radar & Space</p>
    <h1>{company.headlines[design.id].map(line => <span key={line}>{line}</span>)}</h1>
    <p>{company.summary}</p>
    {design.id === 'a' ? <button className="orbital-cta" type="button" onClick={() => {
      const story = document.getElementById('orbital-story')
      story?.focus({ preventScroll: true })
      story?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' })
    }}>관측 이야기 보기</button> : <a className="orbital-cta" href={path(design.id, 'business')}>사업 분야 보기</a>}
  </motion.div>
}

function StoryImage({ scene, index, progress }: {
  scene: typeof orbitalStory[number]
  index: number
  progress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const start = index / orbitalStory.length
  const end = (index + 1) / orbitalStory.length
  const entrance = Math.max(0, start - 0.07)
  const opacity = useTransform(progress, [entrance, start + 0.07], index === 0 ? [1, 1] : [0, 1])
  const scale = useTransform(progress, [entrance, end], [1, scene.framing === 'wide' ? 1.13 : 1.045])
  const y = useTransform(progress, [entrance, end], ['0%', '3%'])
  return <motion.div className={'story-layer story-layer-' + scene.framing} style={{ opacity }}>
    <motion.img src={scene.image} alt="" loading="lazy" style={{ scale, y, objectPosition: scene.position }} />
  </motion.div>
}

function OrbitalStory() {
  const target = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end end'] })
  return <section id="orbital-story" ref={target} tabIndex={-1}
    className={'orbital-story' + (reduce ? ' story-static' : '')} aria-label="궤도에서 지상까지">
    {!reduce && <div className="story-stage" aria-hidden="true">
      <div className="story-images">
        {orbitalStory.map((scene, index) => <StoryImage key={scene.id} scene={scene} index={index} progress={scrollYProgress} />)}
      </div>
      <div className="story-shade" />
      <div className="story-progress"><motion.div style={{ scaleX: scrollYProgress }} /></div>
    </div>}
    {orbitalStory.map(scene => <article className={'story-step story-step-' + scene.framing} key={scene.id}>
      {reduce && <img src={scene.image} alt="" loading="lazy" style={{ objectPosition: scene.position }} />}
      <div className="shell story-copy">
        <p className="eyebrow">{scene.label}</p>
        <h2>{scene.title}</h2>
        <p>{scene.text}</p>
      </div>
    </article>)}
  </section>
}

function Home({ design }: { design: Design }) {
  return <main id="main" className={'orbital-home orbital-' + design.id}>
    <section className="orbital-stage">
      <div className="shell orbital-layout">
        <Headline design={design} />
        {design.id === 'a' && <div className="orbital-hero-image">
          <img src={images.orbitalHero} alt="지구 궤도 위의 국제우주정거장과 우주왕복선 엔데버" fetchPriority="high" />
        </div>}
        {design.id === 'b' && <Suspense fallback={<img className="orbital-earth" src={images.earth} alt="" />}>
          <Globe />
        </Suspense>}
        {design.id === 'c' && <div className="orbital-visual" aria-hidden="true"><img className="orbital-earth" src={images.earth} alt="" /></div>}
      </div>
    </section>
    {design.id === 'a' && <OrbitalStory />}
    {design.id === 'c' && <section className="shell orbital-feature">
      <img src={images.river} alt="하천에 설치된 레이다 관측 장비" loading="lazy" />
      <div><p className="eyebrow">Field Observation</p><h2>물의 흐름을 관측하다</h2><p>하천에 설치된 레이다로 수면에 닿지 않고 표면 유속을 관측합니다.</p>
        <a className="orbital-cta" href={path(design.id, 'products')}>하천 관측 장비 보기</a></div>
    </section>}
    {design.id === 'c' && <section className="shell orbital-feature orbital-feature-space">
      <div><p className="eyebrow">Satellite Systems</p><h2>궤도와 지상을 잇다</h2><p>지상국은 궤도 위의 위성으로 명령을 보내고 관측 데이터를 받는 접점입니다.</p>
        <a className="orbital-cta" href={path(design.id, 'business')}>위성 시스템 보기</a></div>
      <img src={images.space} alt="지구 궤도에서 촬영한 국제우주정거장" loading="lazy" />
    </section>}
  </main>
}

function BusinessList() {
  return <section className="business-block is-full" aria-label="사업 분야와 적용 사례">
    <div className="business-list">
      {businesses.map(item => <article className="business-row" key={item.id}>
        {item.image && <img src={item.image} alt="" loading="lazy" />}
        <div><p className="eyebrow">{item.en}</p><h2>{item.name}</h2><p>{item.text}</p></div>
        <dl className="application-list">{applications[item.id].map(application => <div key={application.name}>
          <dt>{application.name}</dt><dd>{application.text}</dd>
        </div>)}</dl>
      </article>)}
    </div>
  </section>
}

function Products() {
  const [active, setActive] = useState<string | null>(null)
  const visible = productGroups.filter(group => active === null || active === 'hardware' || active === group.id)
  return <>
    <section className="catalog" aria-label="제품 카탈로그">
      <div className="catalog-controls" aria-label="제품군 선택">
        <button type="button" aria-pressed={active === null} onClick={() => setActive(null)}>전체 제품군</button>
        <button type="button" aria-pressed={active === 'hardware'} onClick={() => setActive('hardware')}>하드웨어 제품</button>
        {productGroups.map(group => <button type="button" key={group.id} aria-pressed={active === group.id}
          onClick={() => setActive(group.id)}>{group.name}</button>)}
        <button type="button" aria-pressed={active === 'software'} onClick={() => setActive('software')}>소프트웨어 솔루션</button>
      </div>
      {visible.map(group => <section className="catalog-group" key={group.id} aria-labelledby={'catalog-' + group.id}>
        <header className="catalog-group-title"><p className="eyebrow">{group.en}</p><h2 id={'catalog-' + group.id}>{group.name}</h2></header>
        {products.filter(product => product.group === group.id).map(product => <article className="catalog-product" key={product.en}>
          <div className="catalog-image">
            <img src={product.image} alt={product.name} loading="lazy" className={product.image === images.marine ? 'product-diagram' : undefined} />
          </div>
          <div className="catalog-copy"><p className="eyebrow">{product.en}</p><h3>{product.name}</h3><p>{product.type}</p>
            <ul aria-label="주요 사양">{product.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
          </div>
        </article>)}
      </section>)}
      {(active === null || active === 'software') && <section className="catalog-group">
        <header className="catalog-group-title"><p className="eyebrow">Software Solutions</p><h2>소프트웨어 솔루션</h2></header>
        <dl className="editorial-list">{software.map(item => <div key={item.name}><dt>{item.name}</dt><dd>{item.text}</dd></div>)}</dl>
      </section>}
    </section>
  </>
}

function Detail({ page }: { page: Exclude<Page, ''> }) {
  const section = pages.find(item => item.id === page)!
  return <main id="main" className="shell detail">
    <div className="detail-heading"><p className="eyebrow">{section.en}</p><h1>{section.label}</h1></div>
    {page === 'about' && <section className="about-content">
      <img src={images.space} alt="궤도에서 촬영한 국제우주정거장" />
      <div><h2>{company.name}</h2><p>{company.about}</p></div>
    </section>}
    {page === 'about' && <section className="detail-section">
      <h2>연혁</h2>
      <dl className="editorial-list">
        {history.map(({ year, entries }) => <div key={year}>
          <dt><time dateTime={year}>{year}</time></dt>
          <dd><ul className="space-y-2">{entries.map(entry => <li key={entry}>{entry}</li>)}</ul></dd>
        </div>)}
      </dl>
      <h2 className="organization-heading">조직</h2>
      <p>위성 관제, 우주환경 연구, 민간 레이다 시스템 분야의 기술 인력이 프로젝트를 수행합니다.</p>
    </section>}
    {page === 'business' && <BusinessList />}
    {page === 'products' && <Products />}
    {page === 'research' && <section className='detail-section'><h2>핵심 기술</h2><dl className='editorial-list'>{research.map(item => <div key={item.name}><dt>{item.name}</dt><dd>{item.text}</dd></div>)}</dl><h2 className='organization-heading'>특허·인증</h2><p>회사소개서에 소개된 출원 항목으로 태양전파 노이즈 경보 시스템과 스마트 위치기반 공사현장 안전관리 시스템이 있습니다.</p></section>}
    {page === 'projects' && <section className='projects project-page' aria-label='사업별 구축 및 연구 실적'><ul>{projects.map(project => <li key={project.name}><time>{project.year}</time><span>{project.name}</span></li>)}</ul></section>}
    {page === 'news' && <section className='detail-section news-block'><h2>공식 공지</h2><p>레이다앤스페이스 공식 홈페이지에서 공지와 채용 소식을 확인할 수 있습니다.</p><a className='text-link' href={company.news}>공식 공지 게시판</a></section>}
    {page === 'contact' && <section className='detail-section'><dl className='editorial-list contact-list'>
      <div><dt>이메일</dt><dd><a href={'mailto:' + company.email}>{company.email}</a></dd></div>
      <div><dt>전화</dt><dd><a href={'tel:' + company.phone}>{company.phone}</a></dd></div>
      <div><dt>주소</dt><dd>{company.address}</dd></div>
    </dl></section>}
  </main>
}

export default function App() {
  const [{ design, page }, setRoute] = useState(route)
  useEffect(() => {
    const update = () => { setRoute(route()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    const section = pages.find(item => item.id === page)
    document.title = (section?.label ?? design?.name ?? '홈페이지 디자인 검토') + ' | 레이다앤스페이스'
  }, [design, page])

  return <div className={'site theme-' + (design?.id ?? 'selector')}>
    <a className="skip-link" href="#main" onClick={event => {
      event.preventDefault()
      const main = document.getElementById('main')
      main?.setAttribute('tabindex', '-1')
      main?.focus()
    }}>본문으로 이동</a>
    <Header design={design} page={page} />
    {design ? page ? <Detail key={page} page={page} /> : <Home key={design.id} design={design} /> : <Selector />}
    <footer className="shell site-footer">
      <div><strong>레이다앤스페이스</strong><p>홈페이지 리뉴얼 검토용 프로토타입</p></div>
      <nav aria-label="하단 메뉴">{design && <a href="#/">전체 시안</a>}<a href={company.website}>공식 홈페이지</a></nav>
    </footer>
  </div>
}
