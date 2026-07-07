import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core'
import { Router } from '@angular/router'

import { AutoGradientTitle } from '../../components/auto-gradient-title'
import {
  type Project,
  projectSections as projectSectionSummaries,
  projects,
  visibleProjectStack,
  visibleProjectStackItems,
} from '../../portfolio-data'

interface ProjectStat {
  label: string
  value: string
  icon: string
}

const normalizeFilterText = (value: string): string => value.trim().toLocaleLowerCase()

@Component({
  selector: 'app-projects',
  imports: [AutoGradientTitle],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  private readonly router = inject(Router)
  protected readonly visibleProjectStack = visibleProjectStack
  protected readonly visibleProjectStackItems = visibleProjectStackItems
  protected readonly searchQuery = signal('')
  protected readonly selectedTags = signal<readonly string[]>([])
  protected readonly projectTags = computed(() =>
    Array.from(new Set(projects.flatMap((project) => visibleProjectStack(project)))).sort((a, b) =>
      a.localeCompare(b),
    ),
  )
  protected readonly hasActiveFilters = computed(
    () => normalizeFilterText(this.searchQuery()).length > 0 || this.selectedTags().length > 0,
  )
  protected readonly filteredProjects = computed(() =>
    projects.filter((project) => this.matchesFilters(project)),
  )
  protected readonly projectSections = computed(() =>
    projectSectionSummaries.map((section) => ({
      ...section,
      projects: this.filteredProjects().filter((project) => project.section === section.id),
      totalProjects: projects.filter((project) => project.section === section.id).length,
      emptyMessage: this.hasActiveFilters()
        ? 'No projects match the current filters in this section.'
        : section.emptyMessage,
    })),
  )
  protected readonly resultCount = computed(() => this.filteredProjects().length)
  protected readonly projectStats = computed<ProjectStat[]>(() => {
    const projectCount = projects.length
    const stackCount = new Set(projects.flatMap((project) => visibleProjectStack(project))).size
    const linkCount = projects.reduce((count, project) => count + project.links.length, 0)

    return [
      {
        label: 'Published projects',
        value: `${projectCount}`,
        icon: 'pi pi-box',
      },
      {
        label: 'Technologies shown',
        value: `${stackCount}`,
        icon: 'pi pi-code',
      },
      {
        label: 'Source links',
        value: `${linkCount}`,
        icon: 'pi pi-github',
      },
    ]
  })

  protected updateSearchQuery(event: Event): void {
    const input = event.target

    if (input instanceof HTMLInputElement) {
      this.searchQuery.set(input.value)
    }
  }

  protected toggleTag(tag: string): void {
    this.selectedTags.update((tags) =>
      tags.includes(tag) ? tags.filter((selectedTag) => selectedTag !== tag) : [...tags, tag],
    )
  }

  protected isTagSelected(tag: string): boolean {
    return this.selectedTags().includes(tag)
  }

  protected clearFilters(): void {
    this.searchQuery.set('')
    this.selectedTags.set([])
  }

  protected openProject(project: Project): void {
    void this.router.navigate(['/projects', project.slug])
  }

  protected openProjectFromKeyboard(event: Event, project: Project): void {
    event.preventDefault()
    this.openProject(project)
  }

  private matchesFilters(project: Project): boolean {
    const query = normalizeFilterText(this.searchQuery())
    const tags = visibleProjectStack(project)
    const normalizedTags = tags.map(normalizeFilterText)
    const matchesSearch =
      !query ||
      normalizeFilterText(project.name).includes(query) ||
      normalizedTags.some((tag) => tag.includes(query))
    const matchesTags = this.selectedTags().every((selectedTag) => tags.includes(selectedTag))

    return matchesSearch && matchesTags
  }
}
