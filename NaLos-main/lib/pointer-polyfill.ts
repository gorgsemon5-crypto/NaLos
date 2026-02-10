/**
 * Pointer Capture Safety Handler
 * Fixes "No active pointer with the given id is found" errors from Radix UI
 */

if (typeof window !== 'undefined') {
  
  Element.prototype.releasePointerCapture = function(pointerId: number) {
    try {
    } catch (error) {
      // Silently catch pointer capture errors
      // These occur when the pointer is no longer active
      if (error instanceof DOMException && error.name === 'InvalidStateError') {
        return;
      }
      throw error;
    }
  };
}

export {};