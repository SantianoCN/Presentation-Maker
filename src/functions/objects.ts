import type { TextObject } from '../types/objects';
import type { Slide, Color } from '../types/slide';

function addTextObject(
    slide: Slide,
    content: string,
    x: number,
    y: number,
    width: number,
    height: number,
    fontFamily: string,
    fontSize: number,
    fontColor: Color | string,
    generateFn: (type: string) => string
): Slide {
    return {
        ...slide,
        objects: [...slide.objects, {
            id: generateFn('text'),
            content: content,
            x: x,
            y: y,
            width: width,
            height: height,
            fontFamily: fontFamily,
            fontSize: fontSize,
            fontColor: fontColor
        }]
    }
}

function addImageObject(
    slide: Slide,
    imageUrl: string,
    x: number,
    y: number,
    width: number,
    height: number,
    generateFn: (type: string) => string
): Slide 
{
    return {
        ...slide,
        objects: [
            ...slide.objects, {
                id: generateFn('image'),
                imageUrl: imageUrl,
                x: x,
                y: y,
                width: width,
                height:  height
            }
        ]
    }
}

function removeObject(slide: Slide, objectId: string): Slide 
{
    return {
        ...slide,
        objects: slide.objects.filter(
            o => o.id !== objectId
        )
    }
} 

function moveObject(
    slide: Slide,
    objectId: string,
    newX: number, 
    newY: number
): Slide {
    return {
        ...slide,
        objects: slide.objects.map(obj => 
            obj.id == objectId
            ? {
                ...obj,
                x: newX,
                y: newY
            }
            : obj
        )
    }
}


function resizeObject(
    slide: Slide,
    objectId: string,
    newWidth: number,
    newHeight: number 
): Slide
{
    const obj = slide.objects.find(o => o.id === objectId);
    if (!obj) 
        return { ...slide } 

    obj.width = newWidth;
    obj.height = newHeight;
    return {
        ...slide,
        objects: [...slide.objects.filter(o => o.id !== objectId), obj]
    }
}

function updateTextObjectStyle(
    slide: Slide, 
    objectId: string, 
    fontFamily: string, 
    fontSize: number, 
    fontColor: Color | string
): Slide 
{
    return {
        ...slide,
        objects: slide.objects.map(obj =>
            obj.id === objectId
                ? { 
                    ...obj, 
                    fontColor: 
                    fontColor, 
                    fontFamily: fontFamily,
                    fontSize: fontSize
                }
                : obj
        )
    }
}