import { ComponentFixture, TestBed } from '@angular/core/testing'

import { Home } from './home'

describe('Home', () => {
  let component: Home
  let fixture: ComponentFixture<Home>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
    }).compileComponents()

    fixture = TestBed.createComponent(Home)
    component = fixture.componentInstance
    await fixture.whenStable()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })

  it('renders the simplified home title', () => {
    fixture.detectChanges()

    const element: HTMLElement = fixture.nativeElement
    const title = element.querySelector('h1')

    expect(title?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Practical Engineering for Real-World Software.',
    )
    expect(title?.querySelector('.site-gradient-text')?.textContent?.trim()).toBe(
      'for Real-World Software.',
    )
    expect(element.querySelector('.home-title-band .site-eyebrow')).toBeNull()
  })

  it('uses the shared page shell for route margins', () => {
    fixture.detectChanges()

    const element: HTMLElement = fixture.nativeElement

    expect(element.querySelector('.home-page.site-page')).not.toBeNull()
    expect(element.querySelector('.home-shell.site-shell')).not.toBeNull()
    expect(element.querySelector('.home-page.site-frame')).toBeNull()
  })

  it('renders the introduction copy without a hero image or cards', () => {
    fixture.detectChanges()

    const element: HTMLElement = fixture.nativeElement
    const normalizedText = element.textContent?.replace(/\s+/g, ' ').trim()

    expect(normalizedText).toContain(
      'The Code Tickler is my place for software projects, technical notes, and a clearer view of how I approach systems',
    )
    expect(normalizedText).toContain('I’m Thomas Tickle — a software engineer and technical lead')
    expect(normalizedText).toContain('This site is not meant to be a resume pasted onto the web.')
    expect(normalizedText).toContain(
      'Right now, I’m using this space to collect the projects I’m building',
    )
    expect(element.querySelector('.home-intro')).not.toBeNull()
    expect(element.querySelector('img')).toBeNull()
    expect(element.querySelector('p-card')).toBeNull()
    expect(element.querySelector('[aria-label^="Open project details"]')).toBeNull()
  })
})
