import { render } from 'preact';
import { useEffect } from 'preact/hooks';

import { LocaleProvider } from '@blocklay/i18n';

import { sleep } from '../../utils/sleep';
import { playErrorSound } from '../../utils/sound';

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

export function Portal({ children, target, placement, modal }) {
  const renderPortal = () => {
    const portalNode = document.querySelector('#portal');
    if (!portalNode) return;

    const targetNode = target ?? (placement === 'center' ? document.body : this.__P);
    const targetRect = targetNode?.getBoundingClientRect();
    if (!targetRect) return;

    const contentRoot = document.createElement('div');
    contentRoot.style.position = 'absolute';
    contentRoot.style.top = '0';
    contentRoot.style.left = '0';
    contentRoot.style.right = '0';
    contentRoot.style.bottom = '0';
    portalNode.appendChild(contentRoot);

    let x, y;
    let z = 100;
    const offset = { x: 0, y: 0 };
    const padding = 4;

    if (modal) {
      // 模态鼠标事件不再传递
      // 闪烁动画效果
      const clickModal = async (e) => {
        e.stopPropagation();
        if (e.target !== contentRoot) return;
        const contentNode = contentRoot.children[0];
        if (!contentNode) return;
        if (contentNode.classList.contains('animate-error-blink')) return;
        contentNode.classList.add('animate-error-blink');
        const t = Date.now();
        await playErrorSound();
        await sleep(150);
        await playErrorSound();
        await sleep(150);
        const elapsed = Date.now() - t;
        if (elapsed < 400) await sleep(400 - elapsed);
        contentNode.classList.remove('animate-error-blink');
      };
      contentRoot.addEventListener('pointerdown', clickModal);
      contentRoot.addEventListener('pointerup', clickModal);
      contentRoot.addEventListener('click', clickModal);
      z = contentRoot.style.zIndex = '200';
    }

    switch (placement) {
      case 'center':
        x = targetRect.left + targetRect.width / 2;
        y = targetRect.top + targetRect.height / 2;
        offset.x = '-50%';
        offset.y = '-50%';
        break;

      case 'top':
        x = targetRect.left + targetRect.width / 2;
        y = targetRect.top - padding;
        offset.x = '-50%';
        offset.y = '-100%';
        break;

      case 'top-left':
        x = targetRect.left;
        y = targetRect.top - padding;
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
      contentRoot,
    );

    // 出界微调
    const contentNode = contentRoot.children[0];
    const contentRect = contentNode?.getBoundingClientRect();
    if (contentRect) {
      if (contentRect.right > window.innerWidth) {
        x = window.innerWidth - contentRect.width - 4;
      }
      if (contentRect.bottom > window.innerHeight) {
        y = window.innerHeight - contentRect.height - 4;
      }
      if (contentRect.left < 0) {
        x = 4;
      }
      if (contentRect.top < 0) {
        y = 4;
      }
      contentNode.style.top = `${y}px`;
      contentNode.style.left = `${x}px`;
    }

    return () => {
      render(null, contentRoot);
      portalNode.removeChild(contentRoot);
    };
  };

  useEffect(renderPortal, [children]);
  return null;
}
