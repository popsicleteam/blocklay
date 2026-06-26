import { useCallback } from 'preact/hooks';
import { useSignal, useSignalEffect } from '@preact/signals';
import { Text } from 'preact-i18n';

import { useDocks } from '../../hooks/docks';
import { useStatus } from '../../hooks/status';
import { HotKeys, useHotKeysEffect } from '../../hooks/hotkeys';

import { surface, button } from '../../theme/theme';

import { Kbd } from '../../components/kbd/kbd';
import { ToolTip } from '../../components/tool-tip/tool-tip';

import { ChipIcon } from '../board-info/board-icons';

import { BarButton } from './bar-button';
import { LanguageMenu } from './language-menu';

import {
  ToolBoxIcon,
  ExtensionsIcon,
  AgentIcon,
  DataGraphIcon,
  TerminalIcon,
  PropertySheetIcon,
  FileExplorerIcon,
  LanguageIcon,
  GitHubIcon,
} from './dock-icons';

const BarItemGroup = ({ children }) => <div class="items-center inline-grid grid-flow-col mx-1">{children}</div>;

const Vr = () => <span class="w-1 h-5 mr-1 border-r border-gray-200 dark:border-gray-700"></span>;

const Tip = ({ children, kbd }) => (
  <span class="inline-flex items-center gap-5">
    {children}
    <Kbd keys={kbd} />
  </span>
);

export function StatusBar() {
  const selectedMenu = useSignal(false);

  const docks = useDocks();

  const status = useStatus();

  const toggleDock = useCallback((placement, name = '') => {
    const dock = docks[`${placement}Dock`];
    if (dock) {
      const visableDock = dock.value === name ? '' : name;
      if (visableDock) {
        localStorage[`ui:${placement}Dock`] = visableDock;
      } else {
        localStorage[`ui:${placement}Dock`] = '';
        localStorage[`ui:close${placement.replace(/^./, (c) => c.toUpperCase())}Dock`] = name;
      }
      dock.value = visableDock;
    }
  }, []);

  const unselectMenu = useCallback(() => (selectedMenu.value = false), []);

  useSignalEffect(() => {
    if (selectedMenu.value) {
      window.addEventListener('pointerdown', unselectMenu);
    } else {
      window.removeEventListener('pointerdown', unselectMenu);
    }
  });

  useHotKeysEffect(HotKeys.LeftDock, () => {
    if (docks.leftDock.value) {
      toggleDock('left', docks.leftDock.value);
    } else {
      toggleDock('left', localStorage['ui:closeLeftDock'] || 'toolbox');
    }
    return false;
  });

  useHotKeysEffect(HotKeys.BottomDock, () => {
    if (docks.bottomDock.value) {
      toggleDock('bottom', docks.bottomDock.value);
    } else {
      toggleDock('bottom', localStorage['ui:closeBottomDock'] || 'terminal');
    }
    return false;
  });

  useHotKeysEffect(HotKeys.RightDock, () => {
    if (docks.rightDock.value) {
      toggleDock('right', docks.rightDock.value);
    } else {
      toggleDock('right', localStorage['ui:closeRightDock'] || 'propertySheet');
    }
    return false;
  });

  return (
    <footer
      class={surface({
        border: 't',
        class: 'h-7 z-20 flex justify-between items-center text-xs',
      })}
    >
      <BarItemGroup>
        <BarButton
          kbd={HotKeys.AgentPanel}
          checked={docks.leftDock.value === 'agent'}
          onKbd={useCallback(() => toggleDock('left', 'agent'), [])}
        >
          <AgentIcon />

          <ToolTip placement="top-left">
            {docks.leftDock.value === 'agent' ? (
              <Tip kbd={HotKeys.LeftDock}>
                <Text id="tips.closeLeftDock">Close Left Dock</Text>
              </Tip>
            ) : (
              <Tip kbd={HotKeys.AgentPanel}>
                <Text id="tips.agent">Agent Panel</Text>
              </Tip>
            )}
          </ToolTip>
        </BarButton>

        <Vr />

        <BarButton
          kbd={HotKeys.ToolboxPanel}
          checked={docks.leftDock.value === 'toolbox'}
          onKbd={useCallback(() => toggleDock('left', 'toolbox'), [])}
        >
          <ToolBoxIcon />

          <ToolTip placement="top-left">
            {docks.leftDock.value === 'toolbox' ? (
              <Tip kbd={HotKeys.LeftDock}>
                <Text id="tips.closeLeftDock">Close Left Dock</Text>
              </Tip>
            ) : (
              <Tip kbd={HotKeys.ToolboxPanel}>
                <Text id="tips.toolbox">Blocks Panel</Text>
              </Tip>
            )}
          </ToolTip>
        </BarButton>

        <BarButton
          kbd={HotKeys.ExtensionsPanel}
          checked={docks.leftDock.value === 'extensions'}
          onKbd={useCallback(() => toggleDock('left', 'extensions'), [])}
        >
          <ExtensionsIcon />

          <ToolTip placement="top-left">
            {docks.leftDock.value === 'extensions' ? (
              <Tip kbd={HotKeys.LeftDock}>
                <Text id="tips.closeLeftDock">Close Left Dock</Text>
              </Tip>
            ) : (
              <Tip kbd={HotKeys.ExtensionsPanel}>
                <Text id="tips.extensions">Extensions Panel</Text>
              </Tip>
            )}
          </ToolTip>
        </BarButton>

        <Vr />

        <span class="ml-1.5">{status.info.tip}</span>
      </BarItemGroup>

      <BarItemGroup>
        <span class="mr-1.5">{status.info.value}</span>

        <Vr />

        <BarButton
          kbd={HotKeys.DataGraphPanel}
          checked={docks.bottomDock.value === 'dataGraph'}
          onKbd={useCallback(() => toggleDock('bottom', 'dataGraph'), [])}
        >
          <DataGraphIcon />

          <ToolTip placement="top-left">
            {docks.bottomDock.value === 'dataGraph' ? (
              <Tip kbd={HotKeys.BottomDock}>
                <Text id="tips.closeBottomDock">Close Bottom Dock</Text>
              </Tip>
            ) : (
              <Tip kbd={HotKeys.DataGraphPanel}>
                <Text id="tips.dataGraph">Data Graph Panel</Text>
              </Tip>
            )}
          </ToolTip>
        </BarButton>

        <BarButton
          kbd={HotKeys.TerminalPanel}
          checked={docks.bottomDock.value === 'terminal'}
          onKbd={useCallback(() => toggleDock('bottom', 'terminal'), [])}
        >
          <TerminalIcon />

          <ToolTip placement="top-left">
            {docks.bottomDock.value === 'terminal' ? (
              <Tip kbd={HotKeys.BottomDock}>
                <Text id="tips.closeBottomDock">Close Bottom Dock</Text>
              </Tip>
            ) : (
              <Tip kbd={HotKeys.TerminalPanel}>
                <Text id="tips.terminal">Terminal Panel</Text>
              </Tip>
            )}
          </ToolTip>
        </BarButton>

        <Vr />

        <BarButton
          kbd={HotKeys.PropertySheetPanel}
          checked={docks.rightDock.value === 'propertySheet'}
          onKbd={useCallback(() => toggleDock('right', 'propertySheet'), [])}
        >
          <PropertySheetIcon />

          <ToolTip placement="top-left">
            {docks.rightDock.value === 'propertySheet' ? (
              <Tip kbd={HotKeys.RightDock}>
                <Text id="tips.closeRightDock">Close Right Dock</Text>
              </Tip>
            ) : (
              <Tip kbd={HotKeys.PropertySheetPanel}>
                <Text id="tips.propertySheet">Properties Panel</Text>
              </Tip>
            )}
          </ToolTip>
        </BarButton>

        <BarButton
          kbd={HotKeys.FileExplorerPanel}
          checked={docks.rightDock.value === 'fileExplorer'}
          onKbd={useCallback(() => toggleDock('right', 'fileExplorer'), [])}
        >
          <FileExplorerIcon />

          <ToolTip placement="top-left">
            {docks.rightDock.value === 'fileExplorer' ? (
              <Tip kbd={HotKeys.RightDock}>
                <Text id="tips.closeRightDock">Close Right Dock</Text>
              </Tip>
            ) : (
              <Tip kbd={HotKeys.FileExplorerPanel}>
                <Text id="tips.fileExplorer">Explorer Panel</Text>
              </Tip>
            )}
          </ToolTip>
        </BarButton>

        <BarButton
          kbd={HotKeys.BoardInfoPanel}
          checked={docks.rightDock.value === 'boardInfo'}
          onKbd={useCallback(() => toggleDock('right', 'boardInfo'), [])}
        >
          <ChipIcon />

          <ToolTip placement="top-left">
            {docks.rightDock.value === 'boardInfo' ? (
              <Tip kbd={HotKeys.RightDock}>
                <Text id="tips.closeRightDock">Close Right Dock</Text>
              </Tip>
            ) : (
              <Tip kbd={HotKeys.BoardInfoPanel}>
                <Text id="tips.boardInfo">Information Panel</Text>
              </Tip>
            )}
          </ToolTip>
        </BarButton>

        <Vr />

        <BarButton
          selected={selectedMenu.value}
          onPointerDown={useCallback(() => (selectedMenu.value = !selectedMenu.value), [])}
        >
          <LanguageIcon />

          {selectedMenu.value && <LanguageMenu onClose={useCallback(() => (selectedMenu.value = false), [])} />}
        </BarButton>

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
