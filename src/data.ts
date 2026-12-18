import type { Presentation } from './types/presentation.js';
import { addSlide, createPresentation, updateSlide } from './functions/presentation.js';
import { addTextObject } from './functions/objects.js';
import { setSlideBackgroundColor } from './functions/slide.js';

function createTestPresentation(): Presentation {
    let presentation = createPresentation('Тестовая презентация');
    presentation = addSlide(presentation, 'Список');
    presentation = addSlide(presentation, 'Итоги');

    const [welcomeSlide, tasksSlide, summarySlide] = presentation.slides;

    presentation = updateSlide(presentation, welcomeSlide.id, (slide) => {
        let updated = setSlideBackgroundColor(slide, '#f0f0f0');
        updated = addTextObject(updated, 'Добро пожаловать!', 50, 50, 400, 60, 'Arial', 32, '#333333');
        return addTextObject(updated, 'Лабораторная работа #2', 50, 120, 400, 40, 'Arial', 20, '#666666');
    });

    presentation = updateSlide(presentation, tasksSlide.id, (slide) => {
        let updated = setSlideBackgroundColor(slide, '#ffffff');
        updated = addTextObject(updated, 'Список задач:', 50, 50, 300, 40, 'Arial', 24, '#000000');
        updated = addTextObject(updated, '1. Разработать интерфейс', 50, 100, 300, 30, 'Arial', 18, '#333333');
        updated = addTextObject(updated, '2. Добавить интерактивность', 50, 140, 300, 30, 'Arial', 18, '#333333');
        return addTextObject(updated, '3. Выделить общие компоненты', 50, 180, 300, 30, 'Arial', 18, '#333333');
    });

    return updateSlide(presentation, summarySlide.id, (slide) => {
        let updated = setSlideBackgroundColor(slide, '#e8f5e9');
        updated = addTextObject(updated, 'Итоги работы:', 50, 50, 300, 40, 'Arial', 24, '#2e7d32');
        return addTextObject(updated, 'Готово!', 50, 120, 200, 60, 'Arial', 36, '#4caf50');
    });
}

export { createTestPresentation };
