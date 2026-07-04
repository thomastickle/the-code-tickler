import { isPlatformBrowser } from '@angular/common'
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core'

export interface GradientTitleSplit {
  plainText: string
  gradientText: string
}

export type MeasureTextWidth = (text: string) => number

export const normalizeGradientTitleText = (text: string): string => text.trim().replace(/\s+/g, ' ')

export const splitGradientTitle = (
  text: string,
  availableWidth: number,
  measureTextWidth: MeasureTextWidth,
): GradientTitleSplit => {
  const normalizedText = normalizeGradientTitleText(text)

  if (!normalizedText) {
    return { plainText: '', gradientText: '' }
  }

  if (availableWidth <= 0 || measureTextWidth(normalizedText) <= availableWidth) {
    return { plainText: normalizedText, gradientText: '' }
  }

  const words = normalizedText.split(' ')

  if (words.length === 1) {
    return { plainText: normalizedText, gradientText: '' }
  }

  let low = 1
  let high = words.length - 1
  let bestFitWordCount = 1

  while (low <= high) {
    const middle = Math.floor((low + high) / 2)
    const candidate = words.slice(0, middle).join(' ')

    if (measureTextWidth(candidate) <= availableWidth) {
      bestFitWordCount = middle
      low = middle + 1
    } else {
      high = middle - 1
    }
  }

  return {
    plainText: words.slice(0, bestFitWordCount).join(' '),
    gradientText: words.slice(bestFitWordCount).join(' '),
  }
}

@Component({
  selector: 'app-auto-gradient-title',
  templateUrl: './auto-gradient-title.html',
  styleUrl: './auto-gradient-title.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutoGradientTitle {
  private readonly destroyRef = inject(DestroyRef)
  private readonly hostElement = inject<ElementRef<HTMLElement>>(ElementRef)
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID))
  private readonly titleElement = viewChild<ElementRef<HTMLElement>>('titleElement')
  private readonly measureElement = viewChild<ElementRef<HTMLElement>>('measureElement')
  private resizeObserver?: ResizeObserver
  private pendingFrame = 0

  readonly titleId = input('')
  readonly text = input('')
  protected readonly splitTitle = signal<GradientTitleSplit>({ plainText: '', gradientText: '' })
  protected readonly displayTitle = computed(() => {
    const splitTitle = this.splitTitle()

    if (splitTitle.plainText || splitTitle.gradientText) {
      return splitTitle
    }

    return { plainText: normalizeGradientTitleText(this.text()), gradientText: '' }
  })

  constructor() {
    effect(() => {
      this.text()
      this.scheduleTitleSplit()
    })

    afterNextRender(() => {
      this.observeTitleWidth()
      this.scheduleTitleSplit()
    })

    this.destroyRef.onDestroy(() => {
      this.resizeObserver?.disconnect()
      this.cancelPendingFrame()
    })
  }

  private observeTitleWidth(): void {
    if (!this.isBrowser || typeof ResizeObserver === 'undefined') {
      return
    }

    this.resizeObserver = new ResizeObserver(() => {
      this.scheduleTitleSplit()
    })
    this.resizeObserver.observe(this.hostElement.nativeElement)
  }

  private scheduleTitleSplit(): void {
    if (!this.isBrowser) {
      return
    }

    this.cancelPendingFrame()

    if (typeof requestAnimationFrame === 'undefined') {
      queueMicrotask(() => {
        this.applyMeasuredTitleSplit()
      })
      return
    }

    this.pendingFrame = requestAnimationFrame(() => {
      this.pendingFrame = 0
      this.applyMeasuredTitleSplit()
    })
  }

  private cancelPendingFrame(): void {
    if (!this.pendingFrame || typeof cancelAnimationFrame === 'undefined') {
      return
    }

    cancelAnimationFrame(this.pendingFrame)
    this.pendingFrame = 0
  }

  private applyMeasuredTitleSplit(): void {
    const titleElement = this.titleElement()?.nativeElement
    const measureElement = this.measureElement()?.nativeElement

    if (!titleElement || !measureElement) {
      this.splitTitle.set({ plainText: '', gradientText: '' })
      return
    }

    const availableWidth = titleElement.getBoundingClientRect().width || titleElement.clientWidth

    this.splitTitle.set(
      splitGradientTitle(this.text(), availableWidth, (candidateText) => {
        measureElement.textContent = candidateText
        return measureElement.getBoundingClientRect().width
      }),
    )
  }
}
