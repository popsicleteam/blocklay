import { surface } from '../../theme/surface';

export { TabItem } from './tab-item';

export const Tabs = ({ children, onDblClick }) => (
  <div class="relative w-full h-8 overflow-x-auto scrollbar-none">
    <ul
      class={surface({
        class: 'absolute h-8 w-full flex',
      })}
    >
      {children}

      <li
        class="flex-1 min-w-8 border-b border-gray-200 dark:border-gray-700"
        onDblClick={onDblClick}
      ></li>
    </ul>
  </div>
);
