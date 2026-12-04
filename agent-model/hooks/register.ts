import type { Register } from 'claude-code'

// claude-sonnet-5-5 -> sonnet 5.5
const shortModel = (id: string) =>
  id
    .replace(/^.*claude-/, '')
    .replace(/\[.*\]/, '')
    .replace(/-\d{8}$/, '')
    .replace(/^(\d+)(?:-(\d+))?-([a-z]+)$/, (_, major, minor, name) =>
      minor ? `${name}-${major}-${minor}` : `${name}-${major}`,
    )
    .replace(/-(\d+)-(\d+)$/, ' $1.$2')
    .replace(/-(\d+)$/, ' $1')

const shortTokens = (n: number) => (n >= 1000 ? `${Math.floor(n / 1000)}K` : `${n}`)

export const register: Register = on => {
  on('ui.render', { component: 'AgentRow' }, ($, e, next) => {
    const { model, tokenCount, label } = e.props
    if (!model) return next(e)

    const parts = [shortModel(model), `${shortTokens(tokenCount)} tokens`, label]
    return next({ ...e, props: { ...e.props, label: parts.join(' · ') } })
  })
}
