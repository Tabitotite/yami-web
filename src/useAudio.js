import { useState } from "react";

export function useAudio() {
  return { state: useState(false) };
}
