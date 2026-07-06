import { ProjectObviousPlugin } from './plugin';

// This exports static code and TypeScript types,
// as well as, Kibana Platform `plugin()` initializer.
export function plugin() {
  return new ProjectObviousPlugin();
}
export type { ProjectObviousPluginSetup, ProjectObviousPluginStart } from './types';
