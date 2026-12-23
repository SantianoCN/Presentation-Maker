import type { Slide } from '../types/slide.js';
import type { ImageObject, SlideObject, TextObject } from '../types/objects.js';
import { generateId } from '../utils/id.js';

function hasObject(slide: Slide, objectId: string): boolean {
    return slide.objects.some((object) => object.id === objectId);
}

function updateObject(slide: Slide, objectId: string, updater: (object: SlideObject) => SlideObject): Slide {
    if (!hasObject(slide, objectId)) {
        return slide;
    }
    return Object.assign({}, slide, {
        objects: slide.objects.map((object) => (object.id === objectId ? updater(object) : object)),
    });
}

function addTextObject(
    slide: Slide,
    content: string,
    x: number,
    y: number,
    width: number,
    height: number,
    fontFamily: string,
    fontSize: number,
    fontColor: string,
): Slide {
    const textObject: TextObject = {
        id: generateId(),
        type: 'text',
        x,
        y,
        width,
        height,
        content,
        fontFamily,
        fontSize,
        fontColor,
    };
    return Object.assign({}, slide, {
        objects: slide.objects.concat(textObject),
    });
}

function addImageObject(slide: Slide, imageUrl: string, x: number, y: number, width: number, height: number): Slide {
    const imageObject: ImageObject = {
        id: generateId(),
        type: 'image',
        x,
        y,
        width,
        height,
        src: imageUrl,
    };
    return Object.assign({}, slide, {
        objects: slide.objects.concat(imageObject),
    });
}

function removeObject(slide: Slide, objectId: string): Slide {
    if (!hasObject(slide, objectId)) {
        return slide;
    }
    return Object.assign({}, slide, {
        objects: slide.objects.filter((object) => object.id !== objectId),
    });
}

function moveObject(slide: Slide, objectId: string, newX: number, newY: number): Slide {
    return updateObject(slide, objectId, (object) => Object.assign({}, object, { x: newX, y: newY }));
}

function resizeObject(slide: Slide, objectId: string, newWidth: number, newHeight: number): Slide {
    return updateObject(slide, objectId, (object) => Object.assign({}, object, { width: newWidth, height: newHeight }));
}

function updateTextObjectStyle(
    slide: Slide,
    objectId: string,
    fontFamily: string,
    fontSize: number,
    fontColor: string,
): Slide {
    const target = slide.objects.find((object) => object.id === objectId);
    if (!target || target.type !== 'text') {
        return slide;
    }
    const updated: TextObject = Object.assign({}, target, { fontFamily, fontSize, fontColor });
    return updateObject(slide, objectId, () => updated);
}

export {
    addTextObject,
    addImageObject,
    removeObject,
    moveObject,
    resizeObject,
    updateTextObjectStyle,
};
