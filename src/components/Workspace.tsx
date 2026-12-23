import { SlideProperties } from './SlideProperties.js';
import type { Presentation } from '../types/presentation.js';
import { SlidePreview } from './SlidePreview.js';
import styles from './Workspace.module.css';

type WorkspaceProps = {
    presentation: Presentation;
};

function Workspace({ presentation }: WorkspaceProps) {
    const activeSlide = presentation.slides.find(
        (slide) => slide.id === presentation.activeSlideId
    );

    return (
        <main className={styles.workspace}>
            {activeSlide ? (
                <>
                    <SlideProperties slide={activeSlide} />
                    <SlidePreview slide={activeSlide} />
                </>
            ) : (
                <p>Добавьте или выберите слайд.</p>
            )}
        </main>
    );
}

export { Workspace };
