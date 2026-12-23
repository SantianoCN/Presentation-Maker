import { dispatch } from '../editor.js';
import { removeSlides, setActiveSlide } from '../functions/presentation.js';
import type { Presentation } from '../types/presentation.js';
import { SlidePreview } from './SlidePreview.js';
import styles from './SlideList.module.css';

type SlideListProps = {
    presentation: Presentation;
};

function SlideList({ presentation }: SlideListProps) {
    return (
        <aside className={styles.sidebar} aria-label="Слайды">
            <ul className={styles.list}>
                {presentation.slides.map((slide) => (
                    <li key={slide.id}>
                        <button
                            type="button"
                            className={styles.slide}
                            aria-current={slide.id === presentation.activeSlideId}
                            onClick={() => dispatch(setActiveSlide, slide.id)}
                            onContextMenu={(event) => {
                                event.preventDefault();
                                if (window.confirm(`Удалить «${slide.name}»?`)) {
                                    dispatch(removeSlides, [slide.id]);
                                }
                            }}
                        >
                            <SlidePreview slide={slide} scale={0.2} />
                            <span>{slide.name}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </aside>
    );
}

export { SlideList };
