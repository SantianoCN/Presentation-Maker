import { expect } from 'vitest';
import type { Presentation } from '../types/presentation.js';
import type { Slide } from '../types/slide.js';
import type { ImageObject, TextObject } from '../types/objects.js';

function deepFreeze<T>(value: T): T {
    if (value !== null && typeof value === 'object' && !Object.isFrozen(value)) {
        Object.values(value as object).forEach((child) => deepFreeze(child));
        Object.freeze(value);
    }
    return value;
}

function callFrozen<T, R>(input: T, fn: (frozen: T) => R): R {
    const snapshot = structuredClone(input);
    const result = fn(deepFreeze(input));
    expect(input).toEqual(snapshot);
    return result;
}

function makeText(id: string): TextObject {
    return {
        id,
        type: 'text',
        x: 10,
        y: 20,
        width: 100,
        height: 50,
        content: 'Текст',
        fontFamily: 'Arial',
        fontSize: 16,
        fontColor: '#000000',
    };
}

function makeImage(id: string): ImageObject {
    return {
        id,
        type: 'image',
        x: 0,
        y: 0,
        width: 200,
        height: 150,
        src: 'image.png',
    };
}

function makeSlide(id: string, objects: Slide['objects'] = []): Slide {
    return {
        id,
        name: `Слайд ${id}`,
        background: { type: 'none' },
        objects,
    };
}

function makePresentation(slideIds: string[], activeSlideId: string | null = slideIds[0] ?? null): Presentation {
    return {
        id: 'p1',
        name: 'Презентация',
        slides: slideIds.map((id) => makeSlide(id)),
        activeSlideId,
    };
}

function slideIdsOf(presentation: Presentation): string[] {
    return presentation.slides.map((slide) => slide.id);
}

export { deepFreeze, callFrozen, makeText, makeImage, makeSlide, makePresentation, slideIdsOf };
