import { dispatch, setPreviewMode } from '../editor.js';
import { setActiveSlide } from '../functions/presentation.js';
import type { Presentation } from '../types/presentation.js';
import { Button } from './Button.js';
import { SlidePreview } from './SlidePreview.js';
import styles from './PreviewOverlay.module.css';

type PreviewOverlayProps = {
    presentation: Presentation;
};

function PreviewOverlay({ presentation }: PreviewOverlayProps) {
    const slides = presentation.slides;
    const index = slides.findIndex((slide) => slide.id === presentation.activeSlideId);

    function showSlide(nextIndex: number): void {
        dispatch(setActiveSlide, slides[nextIndex].id);
    }

    return (
        <main className={styles.overlay}>
            <svg className={styles.screen} viewBox="0 0 960 540">
                <foreignObject width="960" height="540">
                    <SlidePreview slide={slides[index]} />
                </foreignObject>
            </svg>
            <div className={styles.controls}>
                <Button text="Назад" disabled={index === 0} onClick={() => showSlide(index - 1)} />
                <span>{index + 1} / {slides.length}</span>
                <Button text="Далее" disabled={index === slides.length - 1} onClick={() => showSlide(index + 1)} />
                <Button text="Закрыть" onClick={() => setPreviewMode(false)} />
            </div>
        </main>
    );
}

export { PreviewOverlay };
