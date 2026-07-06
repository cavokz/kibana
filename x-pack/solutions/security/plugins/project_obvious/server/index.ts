import type { PluginInitializerContext } from '@kbn/core/server';

//  This exports static code and TypeScript types,
//  as well as, Kibana Platform `plugin()` initializer.

export async function plugin(initializerContext: PluginInitializerContext) {
  const { ProjectObviousPlugin } = await import('./plugin');
  return new ProjectObviousPlugin(initializerContext);
}

export type { ProjectObviousPluginSetup, ProjectObviousPluginStart } from './types';
