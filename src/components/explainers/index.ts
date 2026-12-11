/**
 * Explainer registry.
 *
 * A paper's frontmatter carries an `explainer:` key; the paper page template
 * looks it up here. Keeping the mapping in one file means content files stay
 * plain Markdown (no MDX, no JSX in content) and adding a paper never means
 * touching a component.
 *
 * Every explainer must:
 *   - server-render a complete, correct static SVG in its default state, so the
 *     page works with JavaScript disabled, in Reader mode, and in print;
 *   - be operable from the keyboard using native controls (<input type="range">,
 *     <button>), not custom widgets;
 *   - respect prefers-reduced-motion;
 *   - state on the page which parts are real physics and which are schematic;
 *   - ship no JavaScript at all when it does not need any.
 *
 * Exception: PlanetNine is Jackson's own page, brought in as he wrote it. It
 * draws its figures in the browser, so without JavaScript its figure frames
 * stay empty.
 */

import CountTheTurns from './CountTheTurns.astro';
import TrojanLibration from './TrojanLibration.astro';
import HyperbolicFlyby from './HyperbolicFlyby.astro';
import DistanceLadder from './DistanceLadder.astro';
import RedbackOrbit from './RedbackOrbit.astro';
import ClusterCensus from './ClusterCensus.astro';
import PlanetNine from './PlanetNine.astro';

export const explainers = {
  'count-the-turns': CountTheTurns,
  'trojan-libration': TrojanLibration,
  'hyperbolic-flyby': HyperbolicFlyby,
  'distance-ladder': DistanceLadder,
  'redback-orbit': RedbackOrbit,
  'cluster-census': ClusterCensus,
  'planet-nine': PlanetNine,
} as const;

export type ExplainerKey = keyof typeof explainers;

export function getExplainer(key: string | undefined) {
  if (!key) return undefined;
  return explainers[key as ExplainerKey];
}

/* Explainers that open with their own title, so the paper page puts no
   "A closer look" heading above them. */
const ownTitle = new Set<string>(['planet-nine']);

export function hasOwnTitle(key: string | undefined) {
  return key !== undefined && ownTitle.has(key);
}
