"use client";

import * as THREE from "three";

// A warning-free Clock class implementing the same API as THREE.Clock
class WarningFreeClock {
  public autoStart: boolean;
  public startTime: number;
  public oldTime: number;
  public elapsedTime: number;
  public running: boolean;

  constructor(autoStart = true) {
    this.autoStart = autoStart;
    this.startTime = 0;
    this.oldTime = 0;
    this.elapsedTime = 0;
    this.running = false;
  }

  start(): void {
    this.startTime = typeof performance !== "undefined" ? performance.now() : Date.now();
    this.oldTime = this.startTime;
    this.elapsedTime = 0;
    this.running = true;
  }

  stop(): void {
    this.getElapsedTime();
    this.running = false;
    this.autoStart = false;
  }

  getElapsedTime(): number {
    this.getDelta();
    return this.elapsedTime;
  }

  getDelta(): number {
    let diff = 0;

    if (this.autoStart && !this.running) {
      this.start();
      return 0;
    }

    if (this.running) {
      const newTime = typeof performance !== "undefined" ? performance.now() : Date.now();
      diff = (newTime - this.oldTime) / 1000;
      this.oldTime = newTime;
      this.elapsedTime += diff;
    }

    return diff;
  }
}

// Override THREE.Clock property with our custom warning-free Clock class
try {
  // @ts-ignore
  THREE.Clock = WarningFreeClock;
} catch (error) {
  console.warn("Failed to patch THREE.Clock:", error);
}
