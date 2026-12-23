import type { SlideObject as SlideObjectData } from '../types/objects.js';
import styles from './SlideObject.module.css';

type SlideObjectProps = {
    object: SlideObjectData;
};

function SlideObject({ object }: SlideObjectProps) {
    const position = {
        left: object.x,
        top: object.y,
        width: object.width,
        height: object.height,
    };

    if (object.type === 'image') {
        return <img className={styles.object} style={position} src={object.src} alt="" />;
    }

    const textStyle = Object.assign({}, position, {
        color: object.fontColor,
        fontFamily: object.fontFamily,
        fontSize: object.fontSize,
    });

    return <span className={styles.object} style={textStyle}>{object.content}</span>;
}

export { SlideObject };
