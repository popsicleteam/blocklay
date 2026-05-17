import { surface } from '../../theme/surface';

export { TabItem } from './tab-item';

export const Tabs = ({ children }) => (
  <ul
    class={surface({
      class: 'w-full h-8 z-30 flex items-stretch',
    })}
  >
    {children}

    <li class="flex-1 border-b border-gray-200 dark:border-gray-700"></li>
  </ul>
);
