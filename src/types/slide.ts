import type { SlideObject } from './objects'
type Slide = { 
    id: string;
    name: string;
    objects: SlideObject[]
}

enum Color {
    Red = '#FF0000',
    Green = '#00FF00',
    Blue = '#0000FF',
}

type Background = Color | string; 

export type { 
    Color,
    Slide, 
    Background 
}