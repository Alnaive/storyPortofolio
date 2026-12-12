<template>
  <div
    ref="cardContainerRef"
    class="perspective-1200 relative will-change-transform select-none [touch-action:pan-y]"
    :class="containerClass"
    @mouseenter="handleMouseEnter"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
    @touchstart="handleTouchStart"
    @touchmove="handleTouchMove"
    @touchend="handleTouchEnd"
    @touchcancel="handleTouchEnd"
  >
    <div
      ref="cardInnerRef"
      class="w-full h-full preserve-3d rounded-2xl relative transition-transform-tilt shadow-lg hover:shadow-2xl"
      :style="cardTransformStyle"
    >
      <!-- Main Content Slot -->
      <div class="w-full h-full preserve-3d">
        <slot :isHovered="isHovered" :rotateX="rotateX" :rotateY="rotateY" />
      </div>

      <!-- Holographic Glare Overlay -->
      <div
        v-if="store.enableGlare"
        class="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden transition-opacity duration-300"
        :style="{ opacity: glareOpacity }"
      >
        <div
          class="absolute w-[200%] h-[200%] -top-1/2 -left-1/2 pointer-events-none mix-blend-overlay"
          :style="glareStyle"
        />
      </div>

      <!-- 3D Interactive Depth Border Glow -->
      <div
        class="absolute -inset-[1px] rounded-2xl pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        :style="borderGlowStyle"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useCard3dStore } from '../stores/card3dStore';

const props = defineProps({
  containerClass: {
    type: String,
    default: ''
  },
  intensityScale: {
    type: Number,
    default: 1
  },
  depthScale: {
    type: Number,
    default: 1
  },
  allowScale: {
    type: Boolean,
    default: true
  }
});

const store = useCard3dStore();

const cardContainerRef = ref(null);
const cardInnerRef = ref(null);

const isHovered = ref(false);
const rotateX = ref(0);
const rotateY = ref(0);
const glareX = ref(50);
const glareY = ref(50);
const glareAngle = ref(0);
const glareOpacity = ref(0);

let lastSoundTime = 0;

const handleMouseEnter = () => {
  isHovered.value = true;
  glareOpacity.value = 0.55;
  const now = Date.now();
  if (now - lastSoundTime > 300) {
    store.playTactileSound('card-tilt');
    lastSoundTime = now;
  }
};

const handleMouseMove = (event) => {
  if (!cardContainerRef.value) return;
  const rect = cardContainerRef.value.getBoundingClientRect();
  const width = rect.width;
  const height = rect.height;

  const clientX = event.clientX - rect.left;
  const clientY = event.clientY - rect.top;

  const normalizedX = (clientX / width) - 0.5;
  const normalizedY = (clientY / height) - 0.5;

  const maxAngle = store.maxTiltAngle * props.intensityScale;

  rotateY.value = Number((normalizedX * maxAngle * 2).toFixed(2));
  rotateX.value = Number((-normalizedY * maxAngle * 2).toFixed(2));

  glareX.value = Number(((clientX / width) * 100).toFixed(1));
  glareY.value = Number(((clientY / height) * 100).toFixed(1));
  glareAngle.value = Math.atan2(normalizedY, normalizedX) * (180 / Math.PI) - 90;
  glareOpacity.value = 0.65;
};

const handleMouseLeave = () => {
  isHovered.value = false;
  rotateX.value = 0;
  rotateY.value = 0;
  glareOpacity.value = 0;
};

const handleTouchStart = () => {
  isHovered.value = true;
  glareOpacity.value = 0.4;
};

const handleTouchMove = (event) => {
  if (!cardContainerRef.value || event.touches.length === 0) return;
  const touch = event.touches[0];
  const rect = cardContainerRef.value.getBoundingClientRect();
  const clientX = touch.clientX - rect.left;
  const clientY = touch.clientY - rect.top;

  if (clientX < 0 || clientX > rect.width || clientY < 0 || clientY > rect.height) {
    return;
  }

  const normalizedX = (clientX / rect.width) - 0.5;
  const normalizedY = (clientY / rect.height) - 0.5;
  const maxAngle = store.maxTiltAngle * 0.7;

  rotateY.value = Number((normalizedX * maxAngle * 2).toFixed(2));
  rotateX.value = Number((-normalizedY * maxAngle * 2).toFixed(2));
  glareX.value = Number(((clientX / rect.width) * 100).toFixed(1));
  glareY.value = Number(((clientY / rect.height) * 100).toFixed(1));
};

const handleTouchEnd = () => {
  isHovered.value = false;
  rotateX.value = 0;
  rotateY.value = 0;
  glareOpacity.value = 0;
};

const cardTransformStyle = computed(() => {
  const scale = isHovered.value && props.allowScale ? 1.03 : 1;
  const transition = isHovered.value
    ? 'transform 0.12s cubic-bezier(0.2, 0, 0.2, 1), box-shadow 0.25s ease'
    : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.5s ease';

  return {
    transform: `rotateX(${rotateX.value}deg) rotateY(${rotateY.value}deg) scale3d(${scale}, ${scale}, ${scale})`,
    transition
  };
});

const glareStyle = computed(() => {
  return {
    background: `radial-gradient(circle at ${glareX.value}% ${glareY.value}%, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.12) 30%, transparent 70%)`
  };
});

const borderGlowStyle = computed(() => {
  return {
    background: `radial-gradient(circle at ${glareX.value}% ${glareY.value}%, var(--p, rgba(99, 102, 241, 0.4)), transparent 75%)`
  };
});
</script>

<style scoped>
.perspective-1200 {
  perspective: 1200px;
}
</style>
