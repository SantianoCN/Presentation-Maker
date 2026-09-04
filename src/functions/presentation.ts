import type { Presentation }  from '../types/presentation';


function createPresentation(name: string): Presentation
{
    return {
        id: crypto.randomUUID(),
        name: name ?? 'new presentation',
        slides: [],
        activeSlideId: null
    }
}

function updatedPresentationName(presentation: Presentation, newName: string): Presentation 
{
    return {
        ...presentation,
        name: newName
    }
}

function savePresentation(presentation: Presentation): string {
    return JSON.stringify(presentation);
}

