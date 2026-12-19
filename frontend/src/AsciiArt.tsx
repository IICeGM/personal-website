import './ascii-art.css'

const artwork: Record<string, string> = {
  portrait: [
    '+------------------+',
    '| > hello_world    |',
    '|                  |',
    '| { build: true }  |',
    '| [######....]     |',
    '+------------------+',
  ].join('\n'),
  deployed_code: [
    '+------------------+',
    '| $ npm run build  |',
    '| [##########]  OK |',
    '| $ deploy --live  |',
    '+------------------+',
  ].join('\n'),
  monitoring: [
    '+------------------+',
    '| STATUS  [OK]     |',
    '| LOAD    [====]   |',
    '| UPTIME  [....]   |',
    '+------------------+',
  ].join('\n'),
  code_blocks: [
    '+------------------+',
    '| const idea = {}  |',
    '| idea.build()     |',
    '| // keep learning |',
    '+------------------+',
  ].join('\n'),
  project: [
    '+------------------+',
    '|  < project />   |',
    '|  [  preview  ]   |',
    '+------------------+',
  ].join('\n'),
}

export default function AsciiArt({ kind }: { kind: string }) {
  return <pre className="ascii-art" aria-hidden="true">{artwork[kind] ?? artwork.project}</pre>
}
