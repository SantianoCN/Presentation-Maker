import type { Background, Slide } from '../types/slide.js';

function setBackground(slide: Slide, background: Background): Slide {
    return Object.assign({}, slide, { background });
}

function setSlideBackgroundColor(slide: Slide, color: string): Slide {
    return setBackground(slide, { type: 'color', color });
}

function setSlideBackgroundImage(slide: Slide, imageUrl: string): Slide {
    return setBackground(slide, { type: 'image', src: imageUrl });
}

function setSlideBackgroundGradient(slide: Slide, colors: string[], angle: number = 90): Slide {
    if (colors.length < 2) {
        return slide;
    }
    return setBackground(slide, { type: 'gradient', colors: colors.slice(), angle });
}

function clearSlideBackground(slide: Slide): Slide {
    return setBackground(slide, { type: 'none' });
}

export {
    setSlideBackgroundColor,
    setSlideBackgroundImage,
    setSlideBackgroundGradient,
    clearSlideBackground,
};
