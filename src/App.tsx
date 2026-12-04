import { ClientOnly } from 'vite-react-ssg/single-page';
import './App.css'
// import CactusScene from './components/CactusScene';
import PageContents from './components/PageContents';
import { lazy, Suspense, useRef, useState } from 'react';
import ToTop from './components/ToTop';
import { useScrolledStatePolyfill } from './hooks/scrollState-polyfills';

const CactusScene = lazy(() => import('./components/CactusScene'));

function App() {
  const pageContentsRef = useRef<HTMLDivElement>(null);
  useScrolledStatePolyfill(pageContentsRef);
  const [showForeground, setShowForeground] = useState(true);

  const onSetForeground = () => {
    setShowForeground(prev => !prev);
  }

  return (
    <>
      <div className="cactusBackground">
        <ClientOnly>
          {
            () => {
              return (
                <Suspense fallback={null}>
                  <CactusScene />
                </Suspense>
              )
            }
          }
        </ClientOnly>
      </div>
      
      <div className="flexContainer">
        <div className="page-contents" ref={pageContentsRef}>
          <PageContents foregroundToggleFunction={onSetForeground} foregroundIsRendered={showForeground} />
          <ToTop />
        </div>
      </div>

    </>
  );
}

export default App;