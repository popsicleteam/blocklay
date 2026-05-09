import { CmdIcon, ShiftIcon, BackspaceIcon, EnterIcon } from './kbd-icons';

const isMac = navigator.platform.includes('Mac');

export const kbd = (keys) =>
  Array.isArray(keys)
    ? keys.map((key, i) =>
        isMac ? (
          key === 'cmd' ? (
            <CmdIcon />
          ) : key === 'shift' ? (
            <ShiftIcon />
          ) : key === 'backspace' ? (
            <BackspaceIcon />
          ) : key === 'enter' ? (
            <EnterIcon />
          ) : (
            key.replace(/\b\w/g, (char) => char.toUpperCase())
          )
        ) : key === 'cmd' ? (
          `${i === 0 ? '' : '+'}Ctrl`
        ) : (
          `${i === 0 ? '' : '+'}${key.replace(/\b\w/g, (char) => char.toUpperCase())}`
        ),
      )
    : keys;
