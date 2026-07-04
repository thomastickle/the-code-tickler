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

  it('renders the home eyebrow and title', () => {
    fixture.detectChanges()

    const element: HTMLElement = fixture.nativeElement
    const eyebrow = element.querySelector('.home-title-band .site-eyebrow')
    const title = element.querySelector('h1')

    expect(eyebrow?.textContent?.trim()).toBe('Home')
    expect(title?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Practical Engineering for Real-World Software.',
    )
    expect(element.querySelector('app-auto-gradient-title.home-title')).not.toBeNull()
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
      'The future is easier to build when you understand what came before it.',
    )
    expect(normalizedText).toContain(
      'The Code Tickler is about finding the useful pieces in old systems, proven patterns, strange constraints, modern tools, and half-working ideas',
    )
    expect(normalizedText).toContain(
      'It is practical engineering with a retro-future mindset: understand the machine, keep what still works',
    )
    expect(element.querySelector('.home-intro')).not.toBeNull()
    expect(element.querySelector('img')).toBeNull()
    expect(element.querySelector('p-card')).toBeNull()
    expect(element.querySelector('[aria-label^="Open project details"]')).toBeNull()
  })
})
