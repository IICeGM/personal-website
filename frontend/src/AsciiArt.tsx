import './ascii-art.css'

const artwork: Record<string, string> = {
  portrait: [
    '+------------------------+',
    '| > whoami               |',
    '|   gritsada.moeithaisong|',
    '|                        |',
    '| { stack: "full+k3s" }  |',
    '| status: [READY_TO_SHIP]|',
    '+------------------------+',
  ].join('\n'),
  deployed_code: [
    '[CLIENT] ---> [REST API] ---> [POSTGRES]',
    '                 |',
    '     [DOCKER] -> [GHCR] -> [ARGO CD / K3S]',
    '                 |',
    '         [CLOUDFLARE TUNNEL]',
  ].join('\n'),
  monitoring: [
    '[PROMPT] ---> [MULTI-MODEL RUN]',
    '                 |',
    '         [LLM JUDGE / VLM]',
    '                 |',
    '       [DEEPSOURCE / JIRA FIX]',
  ].join('\n'),
  code_blocks: [
    '01 // INIT_SYSTEM',
    '   |-- schema: normalized (3NF)',
    '   |-- tests : passing',
    '   `-- build : reproducible',
  ].join('\n'),
  project: [
    '+----------------------+',
    '| <system_blueprint /> |',
    '| [  inspect_spec  ]   |',
    '+----------------------+',
  ].join('\n'),
}

export default function AsciiArt({ kind }: { kind: string }) {
  return (
    <pre className="ascii-art" aria-hidden="true">
      {artwork[kind] ?? artwork.project}
    </pre>
  )
}
