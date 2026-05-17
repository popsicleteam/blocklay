import { useCallback } from 'preact/hooks';
import { useSignal, useSignalEffect } from '@preact/signals';
import { Text } from 'preact-i18n';

import { surface, button } from '../../theme/theme';
import { useDocks } from '../../lib/docks';
import { useStatus } from '../../lib/status';
import { Portal } from '../portal/portal';
import { ToolTip } from '../tool-tip/tool-tip';
import { Kbd, HotKeys, useHotKeys } from '../kbd/kbd';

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
  ChipIcon,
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
  const activedMenu = useSignal(false);

  const docks = useDocks();

  const status = useStatus();

  const toggleDock = useCallback((placement, name = '') => {
    const dock = docks[`${placement}Dock`];
    if (dock) {
      const visableDock = dock.value === name ? '' : name;
      if (visableDock) {
        localStorage[`ui:${placement}Dock`] = visableDock;
      } else {
        localStorage[`ui:close${placement.replace(/^./, (c) => c.toUpperCase())}Dock`] = name;
      }
      dock.value = visableDock;
    }
  }, []);

  const deactiveMenu = useCallback(() => (activedMenu.value = false), []);

  useSignalEffect(() => {
    if (activedMenu.value) {
      window.addEventListener('pointerdown', deactiveMenu);
    } else {
      window.removeEventListener('pointerdown', deactiveMenu);
    }
  });

  // Hotkeys

  useHotKeys(
    [
      HotKeys.LeftDock,
      HotKeys.BottomDock,
      HotKeys.RightDock,
      HotKeys.ToolboxPanel,
      HotKeys.ExtensionsPanel,
      HotKeys.AgentPanel,
      HotKeys.DataGraphPanel,
      HotKeys.TerminalPanel,
      HotKeys.PropertySheetPanel,
      HotKeys.FileExplorerPanel,
      HotKeys.DeviceInfoPanel,
    ].join(','),
    (_, handler) => {
      switch (handler.key) {
        case HotKeys.LeftDock:
          if (docks.leftDock.value) {
            toggleDock('left', docks.leftDock.value);
          } else {
            toggleDock('left', localStorage['ui:closeLeftDock'] || 'toolbox');
          }
          break;

        case HotKeys.BottomDock:
          if (docks.bottomDock.value) {
            toggleDock('bottom', docks.bottomDock.value);
          } else {
            toggleDock('bottom', localStorage['ui:closeBottomDock'] || 'terminal');
          }
          break;

        case HotKeys.RightDock:
          if (docks.rightDock.value) {
            toggleDock('right', docks.rightDock.value);
          } else {
            toggleDock('right', localStorage['ui:closeRightDock'] || 'propertySheet');
          }
          break;

        case HotKeys.ToolboxPanel:
          toggleDock('left', 'toolbox');
          break;

        case HotKeys.ExtensionsPanel:
          toggleDock('left', 'extensions');
          break;

        case HotKeys.AgentPanel:
          toggleDock('left', 'agent');
          break;

        case HotKeys.DataGraphPanel:
          toggleDock('bottom', 'dataGraph');
          break;

        case HotKeys.TerminalPanel:
          toggleDock('bottom', 'terminal');
          break;

        case HotKeys.PropertySheetPanel:
          toggleDock('right', 'propertySheet');
          break;

        case HotKeys.FileExplorerPanel:
          toggleDock('right', 'fileExplorer');
          break;

        case HotKeys.DeviceInfoPanel:
          toggleDock('right', 'deviceInfo');
          break;
      }
      return false;
    },
  );

  return (
    <footer
      class={surface({
        border: 't',
        class: ['h-7 z-20 flex justify-between items-center text-xs'],
      })}
    >
      <BarItemGroup>
        <BarButton
          checked={docks.leftDock.value === 'agent'}
          onClick={useCallback(() => hotkeys.trigger(HotKeys.AgentPanel), [])}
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
          checked={docks.leftDock.value === 'toolbox'}
          onClick={useCallback(() => hotkeys.trigger(HotKeys.ToolboxPanel), [])}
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
          checked={docks.leftDock.value === 'extensions'}
          onClick={useCallback(() => hotkeys.trigger(HotKeys.ExtensionsPanel), [])}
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
          checked={docks.bottomDock.value === 'terminal'}
          onClick={useCallback(() => hotkeys.trigger(HotKeys.TerminalPanel), [])}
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

        <BarButton
          checked={docks.bottomDock.value === 'dataGraph'}
          onClick={useCallback(() => hotkeys.trigger(HotKeys.DataGraphPanel), [])}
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

        <Vr />

        <BarButton
          checked={docks.rightDock.value === 'propertySheet'}
          onClick={useCallback(() => hotkeys.trigger(HotKeys.PropertySheetPanel), [])}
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
          checked={docks.rightDock.value === 'fileExplorer'}
          onClick={useCallback(() => hotkeys.trigger(HotKeys.FileExplorerPanel), [])}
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
          checked={docks.rightDock.value === 'deviceInfo'}
          onClick={useCallback(() => hotkeys.trigger(HotKeys.DeviceInfoPanel), [])}
        >
          <ChipIcon />

          <ToolTip placement="top-left">
            {docks.rightDock.value === 'deviceInfo' ? (
              <Tip kbd={HotKeys.RightDock}>
                <Text id="tips.closeRightDock">Close Right Dock</Text>
              </Tip>
            ) : (
              <Tip kbd={HotKeys.DeviceInfoPanel}>
                <Text id="tips.deviceInfo">Information Panel</Text>
              </Tip>
            )}
          </ToolTip>
        </BarButton>

        <Vr />

        <BarButton
          actived={activedMenu.value}
          onPointerDown={useCallback(() => (activedMenu.value = !activedMenu.value), [])}
        >
          <LanguageIcon />

          {activedMenu.value && (
            <Portal placement="top-left">
              <LanguageMenu onChange={useCallback(() => (activedMenu.value = false), [])} />
            </Portal>
          )}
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
