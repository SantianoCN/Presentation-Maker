import type { Presentation } from './types/presentation.js';
import type { Background, Slide } from './types/slide.js';
import type { BaseObject, TextObject, ImageObject, SlideObject } from './types/objects.js';
import { createTestPresentation } from './data.js';
import { generateId } from './utils/id.js';
import {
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
import {
    setSlideBackgroundColor,
    setSlideBackgroundImage,
    setSlideBackgroundGradient,
    clearSlideBackground,
} from './functions/slide.js';
import {
    addTextObject,
    addImageObject,
    removeObject,
    moveObject,
    resizeObject,
    updateTextObjectStyle,
} from './functions/objects.js';

const initialPresentation = createTestPresentation();

export {
    type Presentation,
    type Background,
    type Slide,
    type BaseObject,
    type TextObject,
    type ImageObject,
    type SlideObject,
    generateId,
    initialPresentation,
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
    setSlideBackgroundColor,
    setSlideBackgroundImage,
    setSlideBackgroundGradient,
    clearSlideBackground,
    addTextObject,
    addImageObject,
    removeObject,
    moveObject,
    resizeObject,
    updateTextObjectStyle,
};
