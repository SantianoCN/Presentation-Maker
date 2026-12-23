import { describe, it, expect } from 'vitest';
import { removeSlides, moveSlide } from '../functions/presentation.js';
import {
    setSlideBackgroundColor,
    setSlideBackgroundImage,
    setSlideBackgroundGradient,
    clearSlideBackground,
} from '../functions/slide.js';
import { callFrozen, makePresentation, makeSlide, slideIdsOf } from './helpers.js';

describe('removeSlides', () => {
    it('удаляет один слайд', () => {
        const input = makePresentation(['s1', 's2', 's3'], 's1');
        const result = callFrozen(input, (p) => removeSlides(p, ['s2']));

        expect(result).not.toBe(input);
        expect(slideIdsOf(result)).toEqual(['s1', 's3']);
        expect(result.activeSlideId).toBe('s1');
    });

    it('удаляет несколько слайдов', () => {
        const input = makePresentation(['s1', 's2', 's3', 's4'], 's1');
        const result = callFrozen(input, (p) => removeSlides(p, ['s2', 's4']));

        expect(result).not.toBe(input);
        expect(slideIdsOf(result)).toEqual(['s1', 's3']);
    });

    it('делает активным следующий слайд при удалении активного', () => {
        const input = makePresentation(['s1', 's2', 's3'], 's2');
        const result = callFrozen(input, (p) => removeSlides(p, ['s2']));

        expect(result).not.toBe(input);
        expect(result.activeSlideId).toBe('s3');
    });

    it('делает активным предыдущий слайд, если удалён последний активный', () => {
        const input = makePresentation(['s1', 's2', 's3'], 's3');
        const result = callFrozen(input, (p) => removeSlides(p, ['s2', 's3']));

        expect(result).not.toBe(input);
        expect(result.activeSlideId).toBe('s1');
    });

    it('сбрасывает активный слайд в null, если слайдов не осталось', () => {
        const input = makePresentation(['s1', 's2'], 's1');
        const result = callFrozen(input, (p) => removeSlides(p, ['s1', 's2']));

        expect(result).not.toBe(input);
        expect(result.slides).toEqual([]);
        expect(result.activeSlideId).toBeNull();
    });

    it('возвращает исходную презентацию для несуществующих id', () => {
        const input = makePresentation(['s1']);
        const result = callFrozen(input, (p) => removeSlides(p, ['missing']));

        expect(result).toBe(input);
    });
});

describe('moveSlide', () => {
    it('перемещает слайд в начало', () => {
        const input = makePresentation(['s1', 's2', 's3']);
        const result = callFrozen(input, (p) => moveSlide(p, 's3', 0));

        expect(result).not.toBe(input);
        expect(slideIdsOf(result)).toEqual(['s3', 's1', 's2']);
    });

    it('перемещает слайд в конец', () => {
        const input = makePresentation(['s1', 's2', 's3']);
        const result = callFrozen(input, (p) => moveSlide(p, 's1', 2));

        expect(result).not.toBe(input);
        expect(slideIdsOf(result)).toEqual(['s2', 's3', 's1']);
    });

    it('перемещает слайд в середину', () => {
        const input = makePresentation(['s1', 's2', 's3', 's4']);
        const result = callFrozen(input, (p) => moveSlide(p, 's1', 2));

        expect(result).not.toBe(input);
        expect(slideIdsOf(result)).toEqual(['s2', 's3', 's1', 's4']);
    });

    it('зажимает индекс в границы массива', () => {
        const input = makePresentation(['s1', 's2', 's3']);
        const toEnd = callFrozen(input, (p) => moveSlide(p, 's1', 100));
        const toStart = callFrozen(input, (p) => moveSlide(p, 's3', -5));

        expect(toEnd).not.toBe(input);
        expect(slideIdsOf(toEnd)).toEqual(['s2', 's3', 's1']);
        expect(slideIdsOf(toStart)).toEqual(['s3', 's1', 's2']);
    });

    it('возвращает исходную презентацию для несуществующего id', () => {
        const input = makePresentation(['s1']);
        const result = callFrozen(input, (p) => moveSlide(p, 'missing', 0));

        expect(result).toBe(input);
    });
});

describe('setSlideBackgroundColor', () => {
    it('устанавливает цвет фона', () => {
        const input = makeSlide('s1');
        const result = callFrozen(input, (slide) => setSlideBackgroundColor(slide, '#ff0000'));

        expect(result).not.toBe(input);
        expect(result.background).toEqual({ type: 'color', color: '#ff0000' });
        expect(result.objects).toBe(input.objects);
    });
});

describe('setSlideBackgroundImage', () => {
    it('устанавливает картинку фона', () => {
        const input = makeSlide('s1');
        const result = callFrozen(input, (slide) => setSlideBackgroundImage(slide, 'bg.png'));

        expect(result).not.toBe(input);
        expect(result.background).toEqual({ type: 'image', src: 'bg.png' });
    });
});

describe('setSlideBackgroundGradient', () => {
    it('устанавливает градиент с углом по умолчанию 90', () => {
        const input = makeSlide('s1');
        const colors = ['#000000', '#ffffff'];
        const result = callFrozen({ input, colors }, (args) => setSlideBackgroundGradient(args.input, args.colors));

        expect(result).not.toBe(input);
        expect(result.background).toEqual({ type: 'gradient', colors: ['#000000', '#ffffff'], angle: 90 });
    });

    it('устанавливает градиент с переданным углом', () => {
        const input = makeSlide('s1');
        const result = callFrozen(input, (slide) => setSlideBackgroundGradient(slide, ['#000', '#fff', '#f00'], 45));

        expect(result).not.toBe(input);
        expect(result.background).toEqual({ type: 'gradient', colors: ['#000', '#fff', '#f00'], angle: 45 });
    });

    it('не меняет слайд, если цветов меньше двух', () => {
        const input = makeSlide('s1');
        const result = callFrozen(input, (slide) => setSlideBackgroundGradient(slide, ['#000']));

        expect(result).toBe(input);
    });
});

describe('clearSlideBackground', () => {
    it('сбрасывает фон', () => {
        const input = Object.assign({}, makeSlide('s1'), { background: { type: 'color' as const, color: '#00ff00' } });
        const result = callFrozen(input, (slide) => clearSlideBackground(slide));

        expect(result).not.toBe(input);
        expect(result.background).toEqual({ type: 'none' });
    });
});
