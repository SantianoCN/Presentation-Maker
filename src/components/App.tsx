import { getPreviewMode, setPreviewMode } from '../editor.js';
import { PreviewOverlay } from './PreviewOverlay.js';
import { Workspace } from './Workspace.js';
import styles from './App.module.css';
import type { Presentation } from '../types/presentation.js';
import { SlideList } from './SlideList.js';
import { Toolbar } from './Toolbar.js';

type AppProps = {
    presentation: Presentation;
};

function App({ presentation }: AppProps) {
    if (getPreviewMode()) {
        return <PreviewOverlay presentation={presentation} />;
    }

    return (
        <>
            <Toolbar presentation={presentation} onPreview={() => setPreviewMode(true)} />
            <div className={styles.editor}>
                <SlideList presentation={presentation} />
                <Workspace presentation={presentation} />
            </div>
        </>
    );
}

export { App };
