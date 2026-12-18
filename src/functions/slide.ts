import type { Slide } from '../types/slide.js';

function setSlideBackgroundColor(slide: Slide, color: string): Slide {
    return {
        ...slide,
        background: { type: 'color', color },
    };
}

function setSlideBackgroundImage(slide: Slide, imageUrl: string): Slide {
    return {
        ...slide,
        background: { type: 'image', src: imageUrl },
    };
}

function setSlideBackgroundGradient(slide: Slide, colors: string[], angle: number = 90): Slide {
    if (colors.length < 2) {
        return slide;
    }
    return {
        ...slide,
        background: { type: 'gradient', colors: [...colors], angle },
    };
}

function clearSlideBackground(slide: Slide): Slide {
    return {
        ...slide,
        background: { type: 'none' },
    };
}

export {
    setSlideBackgroundColor,
    setSlideBackgroundImage,
    setSlideBackgroundGradient,
    clearSlideBackground,
};
