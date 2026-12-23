import { dispatch } from './editor.js';
import { addImageObject, addTextObject } from './functions/objects.js';
import { updateSlide } from './functions/presentation.js';
import type { Presentation } from './types/presentation.js';
import type { Slide } from './types/slide.js';

type SlideUpdater = (slide: Slide) => Slide;

function updateActiveSlide(presentation: Presentation, updater: SlideUpdater): Presentation {
    if (presentation.activeSlideId === null) {
        return presentation;
    }
    return updateSlide(presentation, presentation.activeSlideId, updater);
}

function handleAddImage(): void {
    const url = window.prompt('Введите URL изображения')?.trim();
    if (url) {
        dispatch(updateActiveSlide, (slide) => {
            const images = slide.objects.filter((object) => object.type === 'image');
            const y = 50 + (images.length % 6) * 50;
            return addImageObject(slide, url, 550, y, 300, 200);
        });
    }
}

function handleAddText(text: string): void {
    dispatch(updateActiveSlide, (slide) => {
        const addedTexts = slide.objects.filter((object) => object.type === 'text' && object.y >= 280);
        const y = 280 + (addedTexts.length % 5) * 40;
        return addTextObject(slide, text, 50, y, 450, 100, 'Arial', 24, '#000000');
    });
}

export { updateActiveSlide, handleAddImage, handleAddText };
