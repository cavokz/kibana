import { i18n } from '@kbn/i18n';
import type { AppMountParameters, CoreSetup, CoreStart, Plugin } from '@kbn/core/public';
import type { ProjectObviousPluginSetup, ProjectObviousPluginStart } from './types';
import { PLUGIN_NAME } from '../common';

export class ProjectObviousPlugin
  implements Plugin<ProjectObviousPluginSetup, ProjectObviousPluginStart>
{
  public setup(core: CoreSetup): ProjectObviousPluginSetup {
    // Register an application into the side navigation menu
    core.application.register({
      id: 'projectObvious',
      title: PLUGIN_NAME,
      async mount(params: AppMountParameters) {
        // Load application bundle
        const { renderApp } = await import('./application');
        // Get start services as specified in kibana.json
        const [coreStart] = await core.getStartServices();
        // Render the application
        return renderApp(coreStart, params);
      },
    });

    // Return methods that should be available to other plugins
    return {
      getGreeting() {
        return i18n.translate('projectObvious.greetingText', {
          defaultMessage: 'Hello from {name}!',
          values: {
            name: PLUGIN_NAME,
          },
        });
      },
    };
  }

  public start(core: CoreStart): ProjectObviousPluginStart {
    return {};
  }

  public stop() {}
}
