import { describe, it, expect } from 'vitest';
import {
    addTextObject,
    addImageObject,
    removeObject,
    moveObject,
    resizeObject,
    updateTextObjectStyle,
} from '../functions/objects.js';
import { callFrozen, makeSlide, makeText, makeImage } from './helpers.js';

describe('addTextObject', () => {
    it('добавляет текстовый объект в конец', () => {
        const input = makeSlide('s1', [makeImage('i1')]);
        const result = callFrozen(input, (slide) =>
            addTextObject(slide, 'Привет', 10, 20, 300, 40, 'Arial', 24, '#333333'),
        );

        expect(result).not.toBe(input);
        expect(result.objects).toHaveLength(2);
        expect(result.objects[0]).toBe(input.objects[0]);
        expect(result.objects[1]).toEqual({
            id: expect.any(String),
            type: 'text',
            content: 'Привет',
            x: 10,
            y: 20,
            width: 300,
            height: 40,
            fontFamily: 'Arial',
            fontSize: 24,
            fontColor: '#333333',
        });
    });
});

describe('addImageObject', () => {
    it('добавляет картинку в конец', () => {
        const input = makeSlide('s1');
        const result = callFrozen(input, (slide) => addImageObject(slide, 'cat.png', 5, 6, 70, 80));

        expect(result).not.toBe(input);
        expect(result.objects).toEqual([
            { id: expect.any(String), type: 'image', src: 'cat.png', x: 5, y: 6, width: 70, height: 80 },
        ]);
    });
});

describe('removeObject', () => {
    it('удаляет объект', () => {
        const input = makeSlide('s1', [makeText('t1'), makeImage('i1')]);
        const result = callFrozen(input, (slide) => removeObject(slide, 't1'));

        expect(result).not.toBe(input);
        expect(result.objects.map((object) => object.id)).toEqual(['i1']);
    });

    it('возвращает исходный слайд для несуществующего id', () => {
        const input = makeSlide('s1', [makeText('t1')]);
        const result = callFrozen(input, (slide) => removeObject(slide, 'missing'));

        expect(result).toBe(input);
    });
});

describe('moveObject', () => {
    it('меняет координаты объекта', () => {
        const input = makeSlide('s1', [makeText('t1'), makeImage('i1')]);
        const result = callFrozen(input, (slide) => moveObject(slide, 'i1', 50, 60));

        expect(result).not.toBe(input);
        expect(result.objects[0]).toBe(input.objects[0]);
        expect(result.objects[1]).toEqual(Object.assign({}, makeImage('i1'), { x: 50, y: 60 }));
    });

    it('возвращает исходный слайд для несуществующего id', () => {
        const input = makeSlide('s1', [makeText('t1')]);
        const result = callFrozen(input, (slide) => moveObject(slide, 'missing', 1, 1));

        expect(result).toBe(input);
    });
});

describe('resizeObject', () => {
    it('меняет размеры объекта', () => {
        const input = makeSlide('s1', [makeText('t1')]);
        const result = callFrozen(input, (slide) => resizeObject(slide, 't1', 500, 250));

        expect(result).not.toBe(input);
        expect(result.objects[0]).toEqual(Object.assign({}, makeText('t1'), { width: 500, height: 250 }));
    });

    it('возвращает исходный слайд для несуществующего id', () => {
        const input = makeSlide('s1', [makeText('t1')]);
        const result = callFrozen(input, (slide) => resizeObject(slide, 'missing', 1, 1));

        expect(result).toBe(input);
    });
});

describe('updateTextObjectStyle', () => {
    it('меняет стиль текстового объекта', () => {
        const input = makeSlide('s1', [makeText('t1'), makeImage('i1')]);
        const result = callFrozen(input, (slide) => updateTextObjectStyle(slide, 't1', 'Roboto', 32, '#ff0000'));

        expect(result).not.toBe(input);
        expect(result.objects[0]).toEqual(Object.assign({}, makeText('t1'), { fontFamily: 'Roboto', fontSize: 32, fontColor: '#ff0000' }));
        expect(result.objects[1]).toBe(input.objects[1]);
    });

    it('не меняет картинку', () => {
        const input = makeSlide('s1', [makeImage('i1')]);
        const result = callFrozen(input, (slide) => updateTextObjectStyle(slide, 'i1', 'Roboto', 32, '#ff0000'));

        expect(result).toBe(input);
        expect(result.objects[0]).toEqual(makeImage('i1'));
    });

    it('возвращает исходный слайд для несуществующего id', () => {
        const input = makeSlide('s1', [makeText('t1')]);
        const result = callFrozen(input, (slide) => updateTextObjectStyle(slide, 'missing', 'Roboto', 32, '#ff0000'));

        expect(result).toBe(input);
    });
});
