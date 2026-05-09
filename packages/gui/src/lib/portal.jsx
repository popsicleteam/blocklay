import { h, render } from 'preact';
import { useEffect } from 'preact/hooks';

import { LocaleProvider } from '@blocklay/i18n';

const PortalContent = ({ children, x, y, z, offset }) => (
  <LocaleProvider>
    <div
      class="absolute"
      style={{
        top: y,
        left: x,
        zIndex: z,
        transform: `translate(${offset.x}, ${offset.y})`,
      }}
    >
      {children}
    </div>
  </LocaleProvider>
);

export function Portal({ target, placement, children }) {
  const renderPortal = () => {
    const portalNode = document.querySelector('#portal');
    if (!portalNode) return;

    const targetNode = target ?? this.__P;
    const targetRect = targetNode?.getBoundingClientRect();
    if (!targetRect) return;

    const contentNode = document.createElement('div');
    portalNode.appendChild(contentNode);

    let x, y;
    const z = alert ? 50 : modal ? 100 : 0;
    const offset = { x: 0, y: 0 };
    const padding = 4;

    switch (placement) {
      case 'top':
        x = targetRect.left + targetRect.width / 2;
        y = targetRect.top - padding;
        offset.x = '-50%';
        offset.y = '-100%';
        break;

      case 'top-left':
        x = targetRect.left;
        y = targetRect.top - padding;
        offset.x = '-100%';
        offset.y = '-100%';
        break;

      case 'top-right':
        x = targetRect.right;
        y = targetRect.top - padding;
        offset.x = '-100%';
        offset.y = '-100%';
        break;

      case 'bottom':
        x = targetRect.left + targetRect.width / 2;
        y = targetRect.bottom + padding;
        offset.x = '-50%';
        break;

      case 'bottom-right':
        x = targetRect.right;
        y = targetRect.bottom + padding;
        offset.x = '-100%';
        break;

      case 'bottom-left':
      default: // bottom-left
        x = targetRect.left;
        y = targetRect.bottom + padding;
    }

    render(
      <PortalContent
        x={x}
        y={y}
        z={z}
        offset={offset}
      >
        {children}
      </PortalContent>,
      contentNode,
    );

    return () => {
      render(null, contentNode);
      portalNode.removeChild(contentNode);
    };
  };

  useEffect(renderPortal, []);
  return null;
}
