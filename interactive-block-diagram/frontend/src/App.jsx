import { useState } from 'react';
import CanvasBoard from './components/CanvasBoard';
import Toolbar from './components/Toolbar';
import './styles/app.css';

function App() {
  const [diagram, setDiagram] = useState({
    title: 'New Diagram',
    blocks: [],
    connections: [],
    annotations: [],
  });

  const setAnnotations = (newAnnotations) => {
    setDiagram(prevDiagram => ({
      ...prevDiagram,
      annotations: newAnnotations,
    }));
  };

  return (
    <div className="app-container">
      <Toolbar setDiagram={setDiagram} />
      <div className="canvas-container">
        <CanvasBoard
          blocks={diagram.blocks}
          annotations={diagram.annotations}
          setAnnotations={setAnnotations}
        />
      </div>
    </div>
  );
}

export default App;
