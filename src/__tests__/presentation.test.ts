import { describe, it, expect } from 'vitest';
import {
    createPresentation,
    updatePresentationName,
    savePresentation,
    loadPresentation,
    addSlide,
    setActiveSlide,
    duplicateSlide,
    updateSlide,
} from '../functions/presentation.js';
import { callFrozen, makePresentation, makeSlide, makeText, makeImage, slideIdsOf } from './helpers.js';
import type { Presentation } from '../types/presentation.js';

describe('createPresentation', () => {
    it('создаёт презентацию со значениями по умолчанию', () => {
        const name = 'Новая';
        const result = callFrozen(name, (frozen) => createPresentation(frozen));

        expect(result.name).toBe('Новая');
        expect(typeof result.id).toBe('string');
        expect(result.slides).toHaveLength(1);
        expect(result.slides[0]).toEqual({
            id: expect.any(String),
            name: 'Слайд 1',
            background: { type: 'none' },
            objects: [],
        });
        expect(result.activeSlideId).toBe(result.slides[0]?.id);
    });

    it('генерирует разные id для разных презентаций', () => {
        const first = createPresentation('A');
        const second = createPresentation('B');
        const input = [first, second];
        callFrozen(input, ([a, b]) => {
            expect(a?.id).not.toBe(b?.id);
        });
    });
});

describe('updatePresentationName', () => {
    it('меняет имя, не трогая исходную презентацию', () => {
        const input = makePresentation(['s1']);
        const result = callFrozen(input, (p) => updatePresentationName(p, 'Новое имя'));

        expect(result).not.toBe(input);
        expect(result.name).toBe('Новое имя');
        expect(result.slides).toBe(input.slides);
        expect(input.name).toBe('Презентация');
    });
});

describe('savePresentation / loadPresentation', () => {
    it('round-trip возвращает равный объект', () => {
        const input: Presentation = makePresentation(['s1', 's2']);
        input.slides[0] = makeSlide('s1', [makeText('t1'), makeImage('i1')]);
        const json = callFrozen(input, (p) => savePresentation(p));
        const result = callFrozen(json, (text) => loadPresentation(text));

        expect(typeof json).toBe('string');
        expect(json).toBe(JSON.stringify(input, null, 2));
        expect(result).not.toBe(input);
        expect(result).toEqual(input);
    });
});

describe('addSlide', () => {
    it('добавляет слайд в конец, активный остаётся прежним', () => {
        const input = makePresentation(['s1', 's2']);
        const result = callFrozen(input, (p) => addSlide(p));

        expect(result).not.toBe(input);
        expect(result.slides).toHaveLength(3);
        expect(slideIdsOf(result).slice(0, 2)).toEqual(['s1', 's2']);
        expect(result.slides[2]?.name).toBe('Слайд 3');
        expect(result.slides[2]?.background).toEqual({ type: 'none' });
        expect(result.slides[2]?.objects).toEqual([]);
        expect(result.activeSlideId).toBe('s1');
    });

    it('использует переданное имя слайда', () => {
        const input = makePresentation(['s1']);
        const result = callFrozen(input, (p) => addSlide(p, 'Итоги'));

        expect(result).not.toBe(input);
        expect(result.slides[1]?.name).toBe('Итоги');
    });
});

describe('setActiveSlide', () => {
    it('делает слайд активным', () => {
        const input = makePresentation(['s1', 's2']);
        const result = callFrozen(input, (p) => setActiveSlide(p, 's2'));

        expect(result).not.toBe(input);
        expect(result.activeSlideId).toBe('s2');
    });

    it('возвращает исходную презентацию для несуществующего id', () => {
        const input = makePresentation(['s1']);
        const result = callFrozen(input, (p) => setActiveSlide(p, 'missing'));

        expect(result).toBe(input);
    });
});

describe('duplicateSlide', () => {
    it('вставляет копию после оригинала с новыми id', () => {
        const input: Presentation = makePresentation(['s1', 's2']);
        input.slides[0] = makeSlide('s1', [makeText('t1'), makeImage('i1')]);
        const result = callFrozen(input, (p) => duplicateSlide(p, 's1'));
        const copy = result.slides[1];

        expect(result).not.toBe(input);
        expect(result.slides).toHaveLength(3);
        expect(result.slides[0]?.id).toBe('s1');
        expect(result.slides[2]?.id).toBe('s2');
        expect(copy?.id).not.toBe('s1');
        expect(copy?.name).toBe('Слайд s1 (копия)');
        expect(copy?.objects.map((object) => object.id)).not.toContain('t1');
        expect(copy?.objects.map((object) => object.id)).not.toContain('i1');
        const expectedObjects = input.slides[0].objects.map((object, index) =>
            Object.assign({}, object, { id: copy.objects[index].id }),
        );
        expect(copy.objects).toEqual(expectedObjects);
        expect(result.activeSlideId).toBe('s1');
    });

    it('возвращает исходную презентацию для несуществующего id', () => {
        const input = makePresentation(['s1']);
        const result = callFrozen(input, (p) => duplicateSlide(p, 'missing'));

        expect(result).toBe(input);
    });
});

describe('updateSlide', () => {
    it('применяет updater только к нужному слайду', () => {
        const input = makePresentation(['s1', 's2']);
        const result = callFrozen(input, (p) => updateSlide(p, 's2', (slide) => Object.assign({}, slide, { name: 'Изменён' })));

        expect(result).not.toBe(input);
        expect(result.slides[0]).toBe(input.slides[0]);
        expect(result.slides[1]?.name).toBe('Изменён');
    });

    it('возвращает исходную презентацию для несуществующего id', () => {
        const input = makePresentation(['s1']);
        const result = callFrozen(input, (p) => updateSlide(p, 'missing', (slide) => Object.assign({}, slide, { name: 'X' })));

        expect(result).toBe(input);
    });
});
