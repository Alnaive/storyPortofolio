import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useCard3dStore = defineStore("card3d", () => {
  // 3D Card Settings
  const tiltIntensity = ref("balanced");
  const enableGlare = ref(true);
  const enableSoundEffects = ref(true);

  const maxTiltAngle = computed(() => {
    switch (tiltIntensity.value) {
      case "subtle":
        return 10;
      case "balanced":
        return 22;
      case "dramatic":
        return 35;
      default:
        return 22;
    }
  });

  // Sound generator
  let audioCtx = null;
  const playTactileSound = (type) => {
    if (!enableSoundEffects.value) return;
    try {
      if (!audioCtx) {
        const AudioContextClass =
          window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          audioCtx = new AudioContextClass();
        }
      }
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      if (!audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      if (type === "page-turn") {
        // Authentic soft parchment swoosh
        try {
          const bufferSize = Math.floor(audioCtx.sampleRate * 0.22);
          const buffer = audioCtx.createBuffer(
            1,
            bufferSize,
            audioCtx.sampleRate,
          );
          const output = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            const decay = Math.exp(-i / (audioCtx.sampleRate * 0.06));
            output[i] = (Math.random() * 2 - 1) * decay;
          }
          const whiteNoise = audioCtx.createBufferSource();
          whiteNoise.buffer = buffer;

          const filter = audioCtx.createBiquadFilter();
          filter.type = "bandpass";
          filter.frequency.setValueAtTime(650, now);
          filter.frequency.exponentialRampToValueAtTime(1200, now + 0.14);
          filter.Q.setValueAtTime(1.5, now);

          const noiseGain = audioCtx.createGain();
          noiseGain.gain.setValueAtTime(0.09, now);
          noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

          whiteNoise.connect(filter);
          filter.connect(noiseGain);
          noiseGain.connect(audioCtx.destination);
          whiteNoise.start(now);
        } catch {
          // Fallback if buffer creation fails
          osc.type = "sine";
          osc.frequency.setValueAtTime(260, now);
          osc.frequency.exponentialRampToValueAtTime(420, now + 0.15);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.linearRampToValueAtTime(0.001, now + 0.15);
          osc.start(now);
          osc.stop(now + 0.15);
        }
      } else if (type === "pop") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(540, now + 0.12);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === "chime") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(783.99, now + 0.08);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.4);
      } else if (type === "card-tilt") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.linearRampToValueAtTime(280, now + 0.04);
        gain.gain.setValueAtTime(0.02, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.04);
        osc.start(now);
        osc.stop(now + 0.04);
      }
    } catch {
      // Audio safety
    }
  };

  return {
    tiltIntensity,
    maxTiltAngle,
    enableGlare,
    enableSoundEffects,
    playTactileSound,
  };
});
