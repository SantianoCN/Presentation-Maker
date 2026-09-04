import type { Slide } from "../types/slide";
import type { Presentation } from '../types/presentation';

function addSlide( presentation: Presentation, slide: Slide): Presentation
{
    return {
        ...presentation,
        slides: [...presentation.slides, slide]
    }
}

function removeSlides(
    presentation: Presentation, 
    slidesIds: string[]
): Presentation
{
    return {
        ...presentation,
        slides: presentation.slides.filter(
            slide => !slidesIds.includes(slide.id)
        )
    }
}

function moveSlide(
    presentation: Presentation,
    slideId: string, 
    newIndex: number
): Presentation
{
    const slide = presentation.slides.find(s => s.id === slideId);
    const slides = slide 
        ? presentation.slides.filter(s => s.id !== slide.id)
        : presentation.slides;
    
    if (slide) {
        for (let i = slides.length - 1; i >= 0; i--) {
            slides[i + 1] = slides[i]!; 
            if (i === newIndex) {
                slides[i] = slide; 
                break;
            }
        }
    }

    return {
        ...presentation, 
        slides: slides
    }
}

function setActiveSlide(presentation: Presentation, slideId: string): Presentation 
{
    return {
        ...presentation,
        activeSlideId: slideId
    }
}

function duplicateSlide(presentation: Presentation, slideId: string): Presentation 
{
    const slide = presentation.slides.find(s => s.id === slideId);
    const slides = slide 
        ? presentation.slides.filter(s => s.id !== slide.id)
        : presentation.slides;
    
    if (slide) {
        const nextSlideIdx = presentation
            .slides
            .findIndex(
                s => s.id === slide!.id
            ) + 1;
            
        for (let i = slides.length - 1; i >= 0; i--) {
            slides[i + 1] = slides[i]!; 
            if (i === nextSlideIdx) {
                slides[i] = slide; 
                break;
            }
        }
    }

    return {
        ...presentation, 
        slides: slides
    }
}