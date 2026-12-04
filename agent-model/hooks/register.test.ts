import { expect, test } from 'claude-code/testing'

const props = {
  id: 'a', description: 'Check docs', type: 'general-purpose', status: 'running' as const,
  kind: 'local_agent' as const, taskStatus: 'running' as const, label: 'Check docs', startTime: 0, cwd: '/',
  tokenCount: 100698, tokenSamples: [] as number[], hasRow: true, rowIds: ['a'], isHidden: false,
}

for (const [model, label] of [
  ['claude-haiku-5-5', 'haiku 5.5 · 100K tokens · Check docs'],
  ['claude-haiku-4-5-20251001', 'haiku 4.5 · 100K tokens · Check docs'],
  ['claude-3-5-sonnet-20241022', 'sonnet 3.5 · 100K tokens · Check docs'],
  [undefined, 'Check docs'],
] as const) {
  test(`row label for ${model}`, async ($, on) => {
    let seen = ''
    on('ui.render', ($, e) => {
      if (e.component === 'AgentRow') seen = e.props.label
      const { Text } = $.ui.resolve(e)
      return h(Text, {}, 'row') as never
    })
    const ui = await $.ui.mount({
      plugin: 'agent-model', component: 'AgentRow', requestId: 'a', surface: 'terminal',
      props: { ...props, model },
    })
    expect(seen).toBe(label)
    await ui.unmount()
  })
}
