import { Text } from 'react-konva';

const AnnotationBox = ({ annotation, onUpdate }) => {
  const handleDragEnd = (e) => {
    onUpdate({
      ...annotation,
      x: e.target.x(),
      y: e.target.y(),
    });
  };

  return (
    <Text
      x={annotation.x}
      y={annotation.y}
      text={annotation.text}
      fontSize={14}
      draggable
      onDragEnd={handleDragEnd}
    />
  );
};

export default AnnotationBox;