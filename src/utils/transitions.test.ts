import { describe, it, expect } from 'vitest';
import {
  pageTransitions,
  fadeTransitions,
  slideTransitions,
} from './transitions';

describe('Transition Configurations', () => {
  describe('pageTransitions', () => {
    it('has correct initial state', () => {
      expect(pageTransitions.initial).toEqual({ opacity: 0, y: 20 });
    });

    it('has correct animate state', () => {
      expect(pageTransitions.animate).toEqual({ opacity: 1, y: 0 });
    });

    it('has correct exit state', () => {
      expect(pageTransitions.exit).toEqual({ opacity: 0, y: -20 });
    });

    it('has correct transition configuration', () => {
      expect(pageTransitions.transition).toEqual({
        duration: 0.3,
        ease: 'easeInOut',
      });
    });

    it('has all required properties', () => {
      expect(pageTransitions).toHaveProperty('initial');
      expect(pageTransitions).toHaveProperty('animate');
      expect(pageTransitions).toHaveProperty('exit');
      expect(pageTransitions).toHaveProperty('transition');
    });
  });

  describe('fadeTransitions', () => {
    it('has correct initial state', () => {
      expect(fadeTransitions.initial).toEqual({ opacity: 0 });
    });

    it('has correct animate state', () => {
      expect(fadeTransitions.animate).toEqual({ opacity: 1 });
    });

    it('has correct exit state', () => {
      expect(fadeTransitions.exit).toEqual({ opacity: 0 });
    });

    it('has correct transition configuration', () => {
      expect(fadeTransitions.transition).toEqual({
        duration: 0.2,
        ease: 'easeInOut',
      });
    });

    it('has all required properties', () => {
      expect(fadeTransitions).toHaveProperty('initial');
      expect(fadeTransitions).toHaveProperty('animate');
      expect(fadeTransitions).toHaveProperty('exit');
      expect(fadeTransitions).toHaveProperty('transition');
    });
  });

  describe('slideTransitions', () => {
    it('has slideIn configuration', () => {
      expect(slideTransitions.slideIn).toEqual({
        initial: { x: '100%' },
        animate: { x: 0 },
        exit: { x: '-100%' },
        transition: { duration: 0.4, ease: 'easeInOut' },
      });
    });

    it('has slideOut configuration', () => {
      expect(slideTransitions.slideOut).toEqual({
        initial: { x: '-100%' },
        animate: { x: 0 },
        exit: { x: '100%' },
        transition: { duration: 0.4, ease: 'easeInOut' },
      });
    });

    it('has correct slide directions', () => {
      const directions = Object.keys(slideTransitions);
      expect(directions).toEqual(['slideIn', 'slideOut']);
    });

    it('has all required properties for each direction', () => {
      Object.values(slideTransitions).forEach((config) => {
        expect(config).toHaveProperty('initial');
        expect(config).toHaveProperty('animate');
        expect(config).toHaveProperty('exit');
        expect(config).toHaveProperty('transition');
      });
    });
  });

  describe('Animation Properties', () => {
    it('all transitions have consistent structure', () => {
      const configs = [pageTransitions, fadeTransitions];

      configs.forEach((config) => {
        expect(config).toHaveProperty('initial');
        expect(config).toHaveProperty('animate');
        expect(config).toHaveProperty('exit');
        expect(config).toHaveProperty('transition');

        expect(config.transition).toHaveProperty('duration');
        expect(config.transition).toHaveProperty('ease');
        expect(config.transition.ease).toBe('easeInOut');
      });
    });

    it('transition durations are reasonable', () => {
      expect(pageTransitions.transition.duration).toBeGreaterThan(0);
      expect(pageTransitions.transition.duration).toBeLessThanOrEqual(1);

      expect(fadeTransitions.transition.duration).toBeGreaterThan(0);
      expect(fadeTransitions.transition.duration).toBeLessThanOrEqual(1);

      expect(slideTransitions.slideIn.transition.duration).toBeGreaterThan(0);
      expect(slideTransitions.slideIn.transition.duration).toBeLessThanOrEqual(
        1,
      );

      expect(slideTransitions.slideOut.transition.duration).toBeGreaterThan(0);
      expect(slideTransitions.slideOut.transition.duration).toBeLessThanOrEqual(
        1,
      );
    });
  });
});
