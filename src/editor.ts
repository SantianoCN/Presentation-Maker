import type { Presentation } from './types/presentation.js';

type Modifier<P> = (presentation: Presentation, params: P) => Presentation;

let currentPresentation: Presentation | null = null;
let editorChangeHandler: (() => void) | null = null;

function setInitialState(presentation: Presentation): void {
    currentPresentation = presentation;
}

function getState(): Presentation | null {
    return currentPresentation;
}

function dispatch<P>(modifier: Modifier<P>, params: P): void {
    if (currentPresentation === null) {
        console.error('Сначала вызовите setInitialState.');
        return;
    }

    currentPresentation = modifier(currentPresentation, params);
    editorChangeHandler?.();
}

function addEditorChangeHandler(handler: () => void): void {
    editorChangeHandler = handler;
}

export { type Modifier, setInitialState, getState, dispatch, addEditorChangeHandler };
