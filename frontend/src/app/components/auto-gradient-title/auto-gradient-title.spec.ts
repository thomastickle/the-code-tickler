import { ComponentFixture, TestBed } from '@angular/core/testing'

import {
  AutoGradientTitle,
  normalizeGradientTitleText,
  splitGradientTitle,
} from './auto-gradient-title'

describe('splitGradientTitle', () => {
  const measureCharacters = (text: string): number => text.length

  it('normalizes whitespace before measuring', () => {
    expect(normalizeGradientTitleText('  Practical   Engineering  ')).toBe('Practical Engineering')
  })

  it('keeps the full title plain when it fits in one line', () => {
    expect(splitGradientTitle('Short title', 20, measureCharacters)).toEqual({
      plainText: 'Short title',
      gradientText: '',
    })
  })

  it('moves the wrapped tail into the gradient segment at a word boundary', () => {
    expect(
      splitGradientTitle('Projects that move systems forward.', 18, measureCharacters),
    ).toEqual({
      plainText: 'Projects that move',
      gradientText: 'systems forward.',
    })
  })

  it('keeps a single long word plain when no word boundary exists', () => {
    expect(splitGradientTitle('Modernization', 4, measureCharacters)).toEqual({
      plainText: 'Modernization',
      gradientText: '',
    })
  })
})

describe('AutoGradientTitle', () => {
  let fixture: ComponentFixture<AutoGradientTitle>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AutoGradientTitle],
    }).compileComponents()

    fixture = TestBed.createComponent(AutoGradientTitle)
    fixture.componentRef.setInput('titleId', 'test-title')
    fixture.componentRef.setInput('text', 'Practical Engineering for Real-World Software.')
  })

  it('renders an accessible h1 with the provided title text', () => {
    fixture.detectChanges()

    const title: HTMLHeadingElement | null = fixture.nativeElement.querySelector('h1')

    expect(title?.id).toBe('test-title')
    expect(title?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Practical Engineering for Real-World Software.',
    )
  })
})
