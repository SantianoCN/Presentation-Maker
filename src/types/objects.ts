type BaseObject = {
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
};

type TextObject = BaseObject & {
    type: 'text';
    content: string;
    fontFamily: string;
    fontSize: number;
    fontColor: string;
};

type ImageObject = BaseObject & {
    type: 'image';
    src: string;
};

type SlideObject = TextObject | ImageObject;

export type { BaseObject, TextObject, ImageObject, SlideObject };
