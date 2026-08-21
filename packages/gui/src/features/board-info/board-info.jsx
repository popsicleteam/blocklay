import { useCallback } from 'preact/hooks';
import { useComputed, useSignal, batch } from '@preact/signals';
import { Text } from 'preact-i18n';
import { cn } from 'tailwind-variants';

import { useBoard } from '@blocklay/board';

import { Button } from '../../components/button/button';
import { ProgressBar } from '../../components/progress-bar/progress-bar';
import { Tag } from '../../components/tag/tag';

import {
  ChipIcon,
  FeatureIcon,
  HistoryIcon,
  WiFiIcon,
  SpeedIcon,
  MemoryIcon,
  RefreshIcon,
  LoadingIcon,
} from './board-icons';
import { useEffect } from 'preact/hooks';

const fixMem = (size) => (size / 1024 / 1024).toFixed(2);

export function BoardInfo() {
  const { utils: boardUtils } = useBoard();

  const boardInfo = useSignal(boardUtils.value?.info);

  const memory = useSignal(boardInfo.value?.memory);

  const features = useSignal(boardUtils.value?.features);

  const loading = useComputed(() => !boardInfo.value?.platform);

  const boardNames = useComputed(() => boardInfo.value?.machine?.toUpperCase().split(/with/i));

  const freq = useComputed(() => boardInfo.value?.freq / 1000000);

  const total = useComputed(() => fixMem(memory.value?.total));

  const free = useComputed(() => fixMem(memory.value?.free));

  const used = useComputed(() => fixMem(memory.value?.total - memory.value?.free));

  const usedPercent = useComputed(() => 100 - 100 * (memory.value?.free / memory.value?.total));

  const capabilities = useComputed(() => Object.values(features.value ?? {}).filter(Boolean).length);

  const refreshMemory = useCallback(async () => {
    if (!boardUtils.value) return;
    await boardUtils.value.readMemory();
    memory.value = boardUtils.value.info.memory;
  }, []);

  useEffect(async () => {
    if (!boardUtils.value) return;
    if (!boardInfo.value.platform) {
      await boardUtils.value.readBoardInfo();
      await boardUtils.value.readFeatures();
      batch(() => {
        boardInfo.value = boardUtils.value.info;
        memory.value = boardUtils.value.info.memory;
        features.value = boardUtils.value.features;
      });
    }
  }, [boardUtils.value]);

  return (
    <div
      class={cn(
        '@container',
        'm-5 *:p-4 rounded-2xl overflow-clip',
        'bg-blue-500 dark:bg-blue-400 text-gray-50',
        'inset-shadow-[var(--pattern-fg)_0_-3px_0_0]',
        '[--pattern-fg:var(--color-blue-600)]',
        'dark:[--pattern-fg:var(--color-blue-500)]',
      )}
    >
      <div class="pb-2! bg-violet-800 dark:bg-violet-700">
        <div class="text-xl font-bold text-white">{boardNames.value?.[0]}</div>
        <div class="text-xs">{boardNames.value?.[1]}</div>

        <div class="pt-3 flex items-center text-xs gap-3 text-white">
          <span class="inline-flex items-center gap-1">
            <span class="size-3">
              <HistoryIcon />
            </span>
            v{boardInfo.value?.release ?? '1.0.0'}
          </span>

          {boardInfo.value?.mac && (
            <span class="inline-flex items-center gap-1">
              <span class="size-4">
                <WiFiIcon />
              </span>
              {boardInfo.value.mac}
            </span>
          )}
        </div>
      </div>

      <div class="relative">
        <div
          class={cn('flex flex-col @sm:flex-row gap-4', {
            'blur-[2px]': loading.value,
          })}
        >
          <div class="flex-1">
            <div class="flex items-center text-base font-bold gap-1">
              <span class="size-6">
                <ChipIcon strokeWidth="2.5" />
              </span>
              {boardInfo.value?.platform?.toUpperCase()}
            </div>

            <div class="my-2 flex items-center text-white">
              <ProgressBar
                class="h-6 flex-1 bg-blue-600 dark:bg-blue-500 *:bg-violet-600 *:dark:bg-violet-500"
                value={usedPercent.value}
                barTip={
                  <Text
                    id="panel.board.free"
                    fields={{ mem: free.value }}
                  >
                    Free: {free} MB
                  </Text>
                }
                progressTip={
                  <Text
                    id="panel.board.used"
                    fields={{ mem: used.value }}
                  >
                    Used: {used} MB
                  </Text>
                }
              />

              <Button
                icon
                ghost
                class="hover:bg-transparent"
                onClick={refreshMemory}
              >
                <RefreshIcon />
              </Button>
            </div>

            <div class="flex items-center gap-1">
              <span class="size-4">
                <SpeedIcon />
              </span>
              <Text
                id="panel.board.frequency"
                fields={{ freq: freq.value }}
              >
                CPU: {freq} MHz
              </Text>
            </div>

            <div class="flex items-center gap-1">
              <span class="size-4">
                <MemoryIcon />
              </span>
              <Text
                id="panel.board.total"
                fields={{ mem: total.value }}
              >
                Flash: {total} MB
              </Text>
            </div>
          </div>

          <div class="hidden w-px @sm:block @sm:h-auto @sm:border-r border-white/30"></div>

          <div class="flex-1">
            <div class="flex items-center text-base font-bold gap-1 mb-1">
              <span class="size-6">
                <FeatureIcon strokeWidth="2.5" />
              </span>
              <Text id="panel.board.features">Features</Text>
            </div>

            <div class="my-2 text-white text-lg font-bold">
              <Text
                id="panel.board.capabilities"
                plural={capabilities.value}
                fields={{ count: capabilities.value }}
              >
                {capabilities.value > 1 ? `${capabilities} capabilities` : `${capabilities} capability`}
              </Text>
            </div>

            <div class="flex gap-2">
              {features.value?.wifi && (
                <Tag
                  class="bg-blue-600 dark:bg-blue-500"
                  dot="accent"
                >
                  WiFi
                </Tag>
              )}
              {features.value?.ble && (
                <Tag
                  class="bg-blue-600 dark:bg-blue-500"
                  dot="accent"
                >
                  BLE
                </Tag>
              )}
            </div>
          </div>
        </div>

        {loading.value && (
          <div class="absolute top-0 left-0 w-full h-full flex items-center justify-center">
            <div class="size-8">
              <LoadingIcon />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
