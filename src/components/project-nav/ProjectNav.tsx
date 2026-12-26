import type { TProject } from '@/shared/constants/project-list'

import CloseIcon from '@/components/icons/CloseIcon'
import { useI18n } from '@/shared/contexts/I18nContext'
import { type Component, createEffect, createMemo, For } from 'solid-js'

import styles from './ProjectNav.module.css'

interface ProjectNavProps {
  projects: TProject[]
  activeProject: string
  onProjectSelect: (projectUrl: string) => void
}

const ProjectNav: Component<ProjectNavProps> = props => {
  const { t } = useI18n()
  let projectDialog: HTMLDialogElement | undefined

  const selectProject = (projectUrl: string) => {
    projectDialog?.close()
    props.onProjectSelect(projectUrl)
  }

  const groups = createMemo(() =>
    [...new Set(props.projects.map(project => project.year))].map(year => ({
      year,
      projects: props.projects.filter(project => project.year === year)
    }))
  )

  const ProjectList = () => {
    let list: HTMLDivElement | undefined

    createEffect(
      () => props.activeProject,
      () => {
        const active = list?.querySelector('a[aria-current="location"]')
        const section = active?.closest('details')
        if (!list || !active || !section) return
        section.open = true
        const bounds = list.getBoundingClientRect()
        const link = active.getBoundingClientRect()
        if (link.top < bounds.top) list.scrollTop += link.top - bounds.top
        else if (link.bottom > bounds.bottom) list.scrollTop += link.bottom - bounds.bottom
      }
    )

    return (
      <div class={styles.project_nav_list} ref={element => (list = element)}>
        <For each={groups()}>
          {group => (
            <details open>
              <summary>
                {group.year} <span>{group.projects.length}</span>
              </summary>
              <ul>
                <For each={group.projects}>
                  {project => (
                    <li>
                      <a
                        href={`#${project.url}`}
                        title={t(project.nameKey)}
                        aria-current={props.activeProject === project.url ? 'location' : 'false'}
                        onClick={event => {
                          event.preventDefault()
                          selectProject(project.url)
                        }}
                      >
                        {t(project.shortNameKey ?? project.nameKey)}
                      </a>
                    </li>
                  )}
                </For>
              </ul>
            </details>
          )}
        </For>
      </div>
    )
  }

  return (
    <>
      <nav class={styles.project_nav} aria-label={t('info.content')}>
        <p class={styles.project_nav_title}>
          {t('info.on-this-page')} · {props.projects.length}
        </p>
        <ProjectList />
      </nav>
      <dialog
        id="project-navigation-dialog"
        class={styles.project_dialog}
        aria-labelledby="project-navigation-dialog-title"
        ref={element => (projectDialog = element)}
        onClick={event => {
          if (event.target === event.currentTarget) projectDialog?.close()
        }}
      >
        <div class={styles.project_dialog_header}>
          <h2 id="project-navigation-dialog-title">{t('info.projects-menu-title')}</h2>
          <button
            type="button"
            class={styles.project_dialog_close}
            aria-label={t('info.close-project-menu')}
            onClick={() => projectDialog?.close()}
          >
            <CloseIcon />
          </button>
        </div>
        <nav aria-label={t('info.content')}>
          <ProjectList />
        </nav>
      </dialog>
    </>
  )
}

export default ProjectNav
