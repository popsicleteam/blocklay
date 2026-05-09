import { useCallback } from 'preact/hooks';
import { useSignal, useSignalEffect } from '@preact/signals';

import { surface, button } from '../../theme';
import { useDocks } from '../../lib/docks';
import { Portal } from '../../lib/portal';

import { LanguageMenu } from './language-menu';
import {
  ToolBoxIcon,
  ExtensionsIcon,
  AgentIcon,
  TerminalIcon,
  ChipInfoIcon,
  PropertySheetIcon,
  FileExplorerIcon,
  LanguageIcon,
  GitHubIcon,
} from './dock-icons';

const BarItemGroup = ({ children }) => <div class="items-center inline-grid grid-flow-col mx-1">{children}</div>;

const Vr = () => <span class="w-1 h-5 mr-1 border-r border-gray-200 dark:border-gray-700"></span>;

const BarIcon = ({ children, actived, checked, onClick }) => (
  <span
    class={button({
      size: 'sm',
      shape: 'icon',
      grain: 'ghost',
      class: [
        'data-actived:bg-gray-200 dark:data-actived:bg-gray-700',
        'data-checked:text-violet-600 dark:data-checked:text-violet-500',
      ],
    })}
    data-actived={actived ? true : undefined}
    data-checked={checked ? true : undefined}
    onClick={onClick}
  >
    {children}
  </span>
);

export function StatusBar() {
  const activedMenu = useSignal(false);

  const docks = useDocks();

  const toggleDock = useCallback((placement, name) => {
    const dock = docks[`${placement}Dock`];
    if (!dock) return;
    localStorage[`ui:${placement}Dock`] = dock.value = dock.value === name ? false : name;
  }, []);

  const deactiveMenu = useCallback(() => (activedMenu.value = false), []);

  useSignalEffect(() => {
    if (activedMenu.value) {
      window.addEventListener('pointerdown', deactiveMenu);
    } else {
      window.removeEventListener('pointerdown', deactiveMenu);
    }
  });

  return (
    <footer
      class={surface({
        border: 't',
        class: 'h-7 z-20 flex justify-between items-center',
      })}
    >
      <BarItemGroup>
        <BarIcon
          checked={docks.leftDock.value === 'toolbox'}
          onClick={useCallback(() => toggleDock('left', 'toolbox'), [])}
        >
          <ToolBoxIcon />
        </BarIcon>

        <BarIcon
          checked={docks.leftDock.value === 'extensions'}
          onClick={useCallback(() => toggleDock('left', 'extensions'), [])}
        >
          <ExtensionsIcon />
        </BarIcon>

        <Vr />

        <BarIcon
          checked={docks.leftDock.value === 'agent'}
          onClick={useCallback(() => toggleDock('left', 'agent'), [])}
        >
          <AgentIcon />
        </BarIcon>

        <Vr />
      </BarItemGroup>

      <BarItemGroup>
        <BarIcon
          checked={docks.bottomDock.value === 'terminal'}
          onClick={useCallback(() => toggleDock('bottom', 'terminal'), [])}
        >
          <TerminalIcon />
        </BarIcon>

        <BarIcon
          checked={docks.bottomDock.value === 'chipinfo'}
          onClick={useCallback(() => toggleDock('bottom', 'chipinfo'), [])}
        >
          <ChipInfoIcon />
        </BarIcon>

        <Vr />

        <BarIcon
          checked={docks.rightDock.value === 'property-sheet'}
          onClick={useCallback(() => toggleDock('right', 'property-sheet'), [])}
        >
          <PropertySheetIcon />
        </BarIcon>

        <BarIcon
          checked={docks.rightDock.value === 'file-explorer'}
          onClick={useCallback(() => toggleDock('right', 'file-explorer'), [])}
        >
          <FileExplorerIcon />
        </BarIcon>

        <Vr />

        <BarIcon
          actived={activedMenu.value}
          onClick={useCallback(() => (activedMenu.value = !activedMenu.value), [])}
        >
          <LanguageIcon />
          {activedMenu.value && (
            <Portal placement="top-right">
              <LanguageMenu />
            </Portal>
          )}
        </BarIcon>

        <a
          href="https://github.com/PopsicleTeam/blocklay.git"
          target="_blank"
          class={button({
            size: 'sm',
            shape: 'icon',
            grain: 'ghost',
          })}
        >
          <GitHubIcon />
        </a>
      </BarItemGroup>
    </footer>
  );
}
