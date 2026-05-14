import { useCallback, useEffect } from 'preact/hooks';
import { useSignal, useSignalEffect } from '@preact/signals';
import { Text } from 'preact-i18n';
import hotkeys from 'hotkeys-js';

import { surface, button } from '../../theme';
import { useDocks } from '../../lib/docks';
import { Portal } from '../../lib/portal';
import { ToolTip } from '../../lib/tool-tip';
import { Kbd, HotKeys } from '../../lib/kbd';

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

const BarIcon = ({ children, actived, checked, onClick, onPointerDown }) => (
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
    onPointerDown={onPointerDown}
  >
    {children}
  </span>
);

export function StatusBar() {
  const activedMenu = useSignal(false);

  const docks = useDocks();

  const toggleDock = useCallback((placement, name) => {
    const dock = docks[`${placement}Dock`];
    if (dock) {
      if (name) localStorage[`ui:${placement}Dock`] = name;
      dock.value = dock.value === name ? false : name;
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

  useEffect(() => {
    const allHotkeys = Object.values(HotKeys).join(',');

    hotkeys(allHotkeys, (_, handler) => {
      switch (handler.key) {
        case HotKeys.LeftDock:
          if (docks.leftDock.value) {
            localStorage['ui:leftDock'] = docks.leftDock.value;
            toggleDock('left', false);
          } else {
            toggleDock('left', localStorage['ui:leftDock'] || 'toolbox');
          }
          break;

        case HotKeys.BottomDock:
          if (docks.bottomDock.value) {
            localStorage['ui:bottomDock'] = docks.bottomDock.value;
            toggleDock('bottom', false);
          } else {
            toggleDock('bottom', localStorage['ui:bottomDock'] || 'terminal');
          }
          break;

        case HotKeys.RightDock:
          if (docks.rightDock.value) {
            localStorage['ui:rightDock'] = docks.rightDock.value;
            toggleDock('right', false);
          } else {
            toggleDock('right', localStorage['ui:rightDock'] || 'propertySheet');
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
      }
      return false;
    });

    return () => hotkeys.unbind(allHotkeys);
  }, []);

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
        </BarIcon>

        <BarIcon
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
        </BarIcon>

        <Vr />

        <BarIcon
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
        </BarIcon>

        <Vr />
      </BarItemGroup>

      <BarItemGroup>
        <BarIcon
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
        </BarIcon>

        <BarIcon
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
        </BarIcon>

        <Vr />

        <BarIcon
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
        </BarIcon>

        <BarIcon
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
        </BarIcon>

        <Vr />

        <BarIcon
          actived={activedMenu.value}
          onPointerDown={useCallback(() => (activedMenu.value = !activedMenu.value), [])}
        >
          <LanguageIcon />

          {activedMenu.value && (
            <Portal placement="top-left">
              <LanguageMenu onChange={useCallback(() => (activedMenu.value = false), [])} />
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
