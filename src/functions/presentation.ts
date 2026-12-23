import type { Presentation } from '../types/presentation.js';
import type { Slide } from '../types/slide.js';
import { generateId } from '../utils/id.js';

function createEmptySlide(name: string): Slide {
    return {
        id: generateId(),
        name,
        background: { type: 'none' },
        objects: [],
    };
}

function createPresentation(name: string): Presentation {
    const firstSlide = createEmptySlide('Слайд 1');
    return {
        id: generateId(),
        name,
        slides: [firstSlide],
        activeSlideId: firstSlide.id,
    };
}

function updatePresentationName(presentation: Presentation, name: string): Presentation {
    return Object.assign({}, presentation, {
        name,
    });
}

function savePresentation(presentation: Presentation): string {
    return JSON.stringify(presentation, null, 2);
}

function loadPresentation(json: string): Presentation {
    return JSON.parse(json) as Presentation;
}

function addSlide(presentation: Presentation, slideName?: string): Presentation {
    const name = slideName ?? `Слайд ${presentation.slides.length + 1}`;
    return Object.assign({}, presentation, {
        slides: presentation.slides.concat(createEmptySlide(name)),
    });
}

function findNeighbourSlideId(presentation: Presentation, removedIds: string[]): string | null {
    const activeIndex = presentation.slides.findIndex((slide) => slide.id === presentation.activeSlideId);
    const isKept = (slide: Slide) => !removedIds.includes(slide.id);
    const next = presentation.slides.slice(activeIndex + 1).find(isKept);
    if (next) {
        return next.id;
    }
    const kept = presentation.slides.slice(0, activeIndex).filter(isKept);
    const previous = kept[kept.length - 1];
    return previous ? previous.id : null;
}

function removeSlides(presentation: Presentation, slideIds: string[]): Presentation {
    const slides = presentation.slides.filter((slide) => !slideIds.includes(slide.id));
    if (slides.length === presentation.slides.length) {
        return presentation;
    }
    const isActiveRemoved = presentation.activeSlideId !== null && slideIds.includes(presentation.activeSlideId);
    return Object.assign({}, presentation, {
        slides,
        activeSlideId: isActiveRemoved ? findNeighbourSlideId(presentation, slideIds) : presentation.activeSlideId,
    });
}

function moveSlide(presentation: Presentation, slideId: string, newIndex: number): Presentation {
    const slide = presentation.slides.find((item) => item.id === slideId);
    if (!slide) {
        return presentation;
    }
    const rest = presentation.slides.filter((item) => item.id !== slideId);
    const index = Math.max(0, Math.min(newIndex, rest.length));
    return Object.assign({}, presentation, {
        slides: rest.slice(0, index).concat(slide, rest.slice(index)),
    });
}

function setActiveSlide(presentation: Presentation, slideId: string): Presentation {
    if (!presentation.slides.some((slide) => slide.id === slideId)) {
        return presentation;
    }
    return Object.assign({}, presentation, {
        activeSlideId: slideId,
    });
}

function duplicateSlide(presentation: Presentation, slideId: string): Presentation {
    const index = presentation.slides.findIndex((slide) => slide.id === slideId);
    const original = presentation.slides[index];
    if (!original) {
        return presentation;
    }
    const copy: Slide = Object.assign({}, original, {
        id: generateId(),
        name: `${original.name} (копия)`,
        objects: original.objects.map((object) => Object.assign({}, object, { id: generateId() })),
    });
    return Object.assign({}, presentation, {
        slides: presentation.slides.slice(0, index + 1).concat(copy, presentation.slides.slice(index + 1)),
    });
}

function updateSlide(presentation: Presentation, slideId: string, updater: (slide: Slide) => Slide): Presentation {
    if (!presentation.slides.some((slide) => slide.id === slideId)) {
        return presentation;
    }
    return Object.assign({}, presentation, {
        slides: presentation.slides.map((slide) => (slide.id === slideId ? updater(slide) : slide)),
    });
}

export {
    createPresentation,
    updatePresentationName,
    savePresentation,
    loadPresentation,
    addSlide,
    removeSlides,
    moveSlide,
    setActiveSlide,
    duplicateSlide,
    updateSlide,
};
