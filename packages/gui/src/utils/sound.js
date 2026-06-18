let audioContext = null;

export async function playErrorSound(frequency = 520, duration = 0.18, volume = 0.35) {
  if (!audioContext) audioContext = new AudioContext();
  if (audioContext.state === 'suspended') await audioContext.resume();

  // 创建振荡器和增益节点
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = 'sine'; // 正弦波听起来圆润，可改为 'square' 更尖锐
  oscillator.frequency.value = frequency;

  gainNode.gain.value = volume;

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.start();

  // 快速衰减（模拟敲击声）
  const now = audioContext.currentTime;
  gainNode.gain.setValueAtTime(volume, now);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  oscillator.stop(now + duration);
}
