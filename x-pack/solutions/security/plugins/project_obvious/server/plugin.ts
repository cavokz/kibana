import type {
  PluginInitializerContext,
  CoreSetup,
  CoreStart,
  Plugin,
  Logger,
} from '@kbn/core/server';

import type { ProjectObviousPluginSetup, ProjectObviousPluginStart } from './types';
import { defineRoutes } from './routes';

export class ProjectObviousPlugin
  implements Plugin<ProjectObviousPluginSetup, ProjectObviousPluginStart>
{
  private readonly logger: Logger;

  constructor(initializerContext: PluginInitializerContext) {
    this.logger = initializerContext.logger.get();
  }

  public setup(core: CoreSetup) {
    this.logger.debug('project-obvious: Setup');
    const router = core.http.createRouter();

    // Register server side APIs
    defineRoutes(router);

    return {};
  }

  public start(core: CoreStart) {
    this.logger.debug('project-obvious: Started');
    return {};
  }

  public stop() {}
}
