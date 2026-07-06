import React from 'react';
import ReactDOM from 'react-dom';
import type { AppMountParameters, CoreStart } from '@kbn/core/public';
import { ProjectObviousApp } from './components/app';

export const renderApp = (
  { notifications, http }: CoreStart,
  { appBasePath, element }: AppMountParameters
) => {
  ReactDOM.render(
    <ProjectObviousApp basename={appBasePath} notifications={notifications} http={http} />,
    element
  );

  return () => ReactDOM.unmountComponentAtNode(element);
};
