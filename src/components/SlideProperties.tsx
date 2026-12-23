import { dispatch } from '../editor.js';
import { setSlideBackgroundColor } from '../functions/slide.js';
import { handleAddImage, handleAddText, updateActiveSlide } from '../slideActions.js';
import type { Slide } from '../types/slide.js';
import { Button } from './Button.js';
import { TextInput } from './TextInput.js';
import styles from './SlideProperties.module.css';

type SlidePropertiesProps = {
    slide: Slide;
};

function SlideProperties({ slide }: SlidePropertiesProps) {
    const background = slide.background;
    const color = background.type === 'color' ? background.color : '#ffffff';

    function changeColor(value: string): void {
        dispatch(updateActiveSlide, (current) => setSlideBackgroundColor(current, value));
    }

    function submitText(): void {
        const text = window.prompt('Введите текст')?.trim();
        if (text) {
            handleAddText(text);
        }
    }

    return (
        <div className={styles.properties}>
            <label>
                Цвет фона <TextInput type="color" value={color} onChange={changeColor} />
            </label>
            <Button text="Добавить текст" onClick={submitText} />
            <Button text="Добавить изображение" onClick={handleAddImage} />
        </div>
    );
}

export { SlideProperties };
