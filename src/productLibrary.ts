const families = [
  { id: 'LNA', label: '저잡음 증폭기 (LNA)', name: 'Low Noise Amplifiers', description: 'Narrowband receiver front-end amplifiers.' },
  { id: 'PLL', label: 'PLL 주파수 합성기', name: 'PLL Synthesizers', description: '100 MHz referenced CW frequency sources.' },
  { id: 'IF', label: 'IF 모듈', name: 'IF Modules', description: 'Intermediate-frequency gain blocks with detector.' },
  { id: 'Antenna', label: '안테나', name: 'Antennas', description: 'Dual-polarized corrugated and conical horn antennas.' },
  { id: 'BPF', label: '대역통과 필터 (BPF)', name: 'Bandpass Filters', description: 'RF bandpass filters.' },
  { id: 'Switch', label: 'RF 스위치', name: 'RF Switches', description: 'RF switching modules.' },
  { id: 'System', label: 'SAR 검보정 시스템', name: 'SAR Calibration Systems', description: 'Radar calibration reflectors.' },
] as const

export const productFamilies = families
export type Family = typeof families[number]['id']

type Product = {
  model: string
  family: Family
  specs?: string[]
  featured?: boolean
  image?: boolean
  overview?: string
  features?: { title: string; text: string }[]
}

export const library: Product[] = [
  {
    model: 'RNS5G40GLNA',
    family: 'LNA',
    specs: ['4.6–5.0 GHz', '40 dB typical gain', '1.53 dB typical noise figure', 'SMA Female'],
    featured: true,
    image: true,
    overview: '태양전파 플럭스 관측과 고감도 협대역 수신기용 C대역 저잡음 증폭기입니다. 수신기 전단에서 신호를 증폭하며 4.60–5.00 GHz 대역에서 동작합니다.',
    features: [
      { title: '낮은 잡음지수', text: '동작 대역에서 대표 잡음지수 1.53 dB' },
      { title: '높은 이득', text: '대표 소신호 이득 40 dB' },
      { title: '협대역 C대역', text: '4.60–5.00 GHz에서 동작' },
      { title: '입출력 정재파비 (VSWR)', text: '입력 최대 1.84:1, 출력 최대 1.28:1' },
      { title: '역방향 격리', text: '내부 아이솔레이터 적용, 대표 역방향 전달 −70 dB' },
      { title: 'SMA Female 커넥터', text: '50 Ω RF 연결 방식' },
    ],
  },
  { model: 'RNS8N6G37GLNA', family: 'LNA', specs: ['8.595–8.605 GHz', '37 dB gain'] },
  { model: 'RNS10G40GLNA', family: 'LNA' },
  { model: 'RNS12G98PLL10M', family: 'PLL', specs: ['12.98 GHz CW', '+14.0 dBm typical output', '100 MHz reference'], featured: true, image: true },
  { model: 'RNS9G64PLL10M', family: 'PLL', specs: ['9.64 GHz CW', '+11.5 dBm'] },
  { model: 'RNS5GPLL10M', family: 'PLL' },
  { model: 'RNS8GPLL10M', family: 'PLL' },
  { model: 'RNS1000M20MBWIF', family: 'IF', specs: ['990–1010 MHz', '42 dB typical gain', 'Detector / digital attenuator'], featured: true, image: true },
  { model: 'RNS150M10MBWIF', family: 'IF' },
  { model: 'RNS400M10MBWIF', family: 'IF' },
  { model: 'RNSA-CH-90-25T06-C-SF', family: 'Antenna', specs: ['8.4–12.4 GHz', '25 dBi', 'Dual linear polarization'] },
  { model: 'RNSA-CH-159-20T06-C-SF', family: 'Antenna' },
  { model: 'RNSA-CNH-62-25T02-C-K', family: 'Antenna' },
  { model: 'RNS-X1050-BPF-650M', family: 'BPF', specs: ['10.50 GHz center frequency', '650 MHz bandwidth', '1.2 dB typical insertion loss'], featured: true, image: true },
  { model: 'RNS100MSW18M-SF-6W', family: 'Switch' },
  { model: 'RNS-CR28-C49', family: 'System', specs: ['2.8 m trihedral corner reflector', '49.23 dBsm typical RCS at 5.4 GHz'], image: true },
]

export const datasheet = (model: string) => import.meta.env.BASE_URL + 'datasheets/' + model + '.pdf'
export const productImage = (model: string) => import.meta.env.BASE_URL + 'media/products/' + model + '.jpg'
