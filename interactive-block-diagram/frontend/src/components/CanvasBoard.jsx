import { Stage, Layer } from "react-konva";
import BlockNode from "./BlockNode";
import Section from "./Section";
import AnnotationBox from "./AnnotationBox";

const CanvasBoard = ({ blocks = [], annotations = [], setAnnotations }) => {
  const handleAnnotationUpdate = (updatedAnnotation) => {
    const updatedList = annotations.map((ann) =>
      ann.id === updatedAnnotation.id ? updatedAnnotation : ann
    );
    setAnnotations(updatedList);
  };

  return (
    <Stage width={window.innerWidth} height={window.innerHeight}>
      <Layer>
        {/* ===== SECTIONS ===== */}
        <Section title="Power Supply" x={50} y={30} width={900} height={80} />
        <Section title="Inputs" x={50} y={130} width={900} height={80} />
        <Section
          title="Control and Processing"
          x={50}
          y={230}
          width={900}
          height={80}
        />
        <Section title="Outputs" x={50} y={330} width={900} height={80} />
        <Section
          title="Other Peripherals"
          x={50}
          y={430}
          width={900}
          height={80}
        />

        {/* ===== BLOCKS ===== */}
        {blocks.map((block) => (
          <BlockNode key={block.id} block={block} />
        ))}

        {/* ===== ANNOTATIONS ===== */}
        {annotations.map((ann) => (
          <AnnotationBox
            key={ann.id}
            annotation={ann}
            onUpdate={handleAnnotationUpdate}
          />
        ))}
      </Layer>
    </Stage>
  );
};

export default CanvasBoard;
