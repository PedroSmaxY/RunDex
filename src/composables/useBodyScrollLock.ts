import { onBeforeUnmount, onMounted, watch, type Ref } from 'vue';

let activeLocks = 0;
let savedScrollY = 0;

function lockBody() {
  if (!import.meta.client) return;
  if (activeLocks === 0) {
    savedScrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${savedScrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
  }
  activeLocks += 1;
}

function unlockBody() {
  if (!import.meta.client || activeLocks === 0) return;
  activeLocks -= 1;
  if (activeLocks === 0) {
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    document.body.style.overflow = '';
    window.scrollTo(0, savedScrollY);
  }
}

/**
 * Locks background page scroll on iOS Safari and desktop while a modal or bottom sheet is open.
 * Pass a boolean ref for toggled sheets, or omit for mount/unmount modals.
 */
export function useBodyScrollLock(active?: Ref<boolean>) {
  let currentlyLocked = false;

  function sync(shouldLock: boolean) {
    if (shouldLock && !currentlyLocked) {
      lockBody();
      currentlyLocked = true;
    } else if (!shouldLock && currentlyLocked) {
      unlockBody();
      currentlyLocked = false;
    }
  }

  if (active) {
    watch(active, (val) => sync(val), { immediate: true });
    onBeforeUnmount(() => sync(false));
  } else {
    onMounted(() => sync(true));
    onBeforeUnmount(() => sync(false));
  }
}
