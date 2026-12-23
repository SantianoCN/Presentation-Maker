import type { Presentation } from '../types/presentation.js';
import { dispatch } from '../editor.js';
import { Button } from './Button.js';
import { TextInput } from './TextInput.js';
import { handleAddImage } from '../slideActions.js';
import { addSlide, setActiveSlide, savePresentation, updatePresentationName } from '../functions/presentation.js';
import styles from './Toolbar.module.css';

type ToolbarProps = {
    presentation: Presentation;
    onPreview: () => void;
};

function addAndSelectSlide(presentation: Presentation): Presentation {
    const updated = addSlide(presentation);
    const newSlide = updated.slides[updated.slides.length - 1];
    return setActiveSlide(updated, newSlide.id);
}

function downloadPresentation(presentation: Presentation): void {
    const file = new Blob([savePresentation(presentation)], { type: 'application/json' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'presentation.json';
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 0);
}

function Toolbar({ presentation, onPreview }: ToolbarProps) {
    const hasActiveSlide = presentation.slides.some((slide) => slide.id === presentation.activeSlideId);

    return (
        <header className={styles.toolbar}>
            <label className={styles.name}>
                Название презентации
                <TextInput
                    value={presentation.name}
                    onChange={(name) => dispatch(updatePresentationName, name)}
                />
            </label>
            <Button text="Добавить слайд" onClick={() => dispatch(addAndSelectSlide, undefined)} />
            <Button text="Добавить изображение" onClick={handleAddImage} disabled={!hasActiveSlide} />
            <Button text="Сохранить" onClick={() => downloadPresentation(presentation)} />
            <Button text="Предпросмотр" onClick={onPreview} disabled={!hasActiveSlide} />
        </header>
    );
}

export { Toolbar };
