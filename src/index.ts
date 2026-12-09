export type { Presentation } from './types/presentation.js';
export type { Background, Slide } from './types/slide.js';
export type { BaseObject, TextObject, ImageObject, SlideObject } from './types/objects.js';
export { generateId } from './utils/id.js';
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
} from './functions/presentation.js';
