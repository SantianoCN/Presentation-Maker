import type { Color } from '../types/slide';

type SlideObject = TextObject | ImageObject;

type Object = { 
    id: string;
    x: number;
    y: number;
    height: number;
    width: number;
}

type TextObject = Object & {
    content: string;
    fontFamily: string;
    fontSize: number;
    fontColor: Color | string;
}

type ImageObject = Object & {
    imageUrl: string;
}

export type {
    Object,
    ImageObject,
    TextObject,
    SlideObject
}