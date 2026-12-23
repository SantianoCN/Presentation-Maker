import { SlideObject } from './SlideObject.js';
import type { CSSProperties } from 'react';
import type { Background, Slide } from '../types/slide.js';
import styles from './SlidePreview.module.css';

type SlidePreviewProps = {
    slide: Slide;
    scale?: number;
};

function getBackgroundStyle(background: Background): CSSProperties {
    switch (background.type) {
        case 'none':
            return {};
        case 'color':
            return { backgroundColor: background.color };
        case 'image':
            return { backgroundImage: `url(${JSON.stringify(background.src)})` };
        case 'gradient':
            return { backgroundImage: `linear-gradient(${background.angle}deg, ${background.colors.join(', ')})` };
    }
}

function SlidePreview({ slide, scale = 1 }: SlidePreviewProps) {
    return (
        <span
            className={styles.preview}
            style={Object.assign({}, getBackgroundStyle(slide.background), { zoom: scale })}
            aria-hidden={scale < 1}
        >
            {slide.objects.map((object) => (
                <SlideObject key={object.id} object={object} />
            ))}
        </span>
    );
}

export { SlidePreview };
