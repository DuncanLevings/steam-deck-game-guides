// A build's level bracket as a checkable row: on the Build tab, and on the route as a checkpoint. Both share one tick.
import type { BuildMeta } from '../content-types';
import type { GameViewProps } from './GamePage';
import { PlanRow } from './PlanRow';
import { Html } from './Html';
import { Loading } from './Chrome';
import { togglePlanItem } from '../lib/actions';
import { bracketTitle } from '../lib/build-plan';

interface Props extends GameViewProps {
  b: BuildMeta['brackets'][number];
  html?: string;
  title?: string;
  sub?: string;
}

export function BracketRow({ m, prog, b, html, title = bracketTitle(b.levels), sub }: Props) {
  return (
    <PlanRow
      done={prog.steps[b.id]?.status === 'done'} label={title} title={title} sub={sub}
      onToggle={() => togglePlanItem(m.id, 'bracket', b.id)}
    >
      {html === undefined ? <Loading /> : <Html html={html} m={m} prog={prog} />}
    </PlanRow>
  );
}
