import { Rect, Text, Group } from 'react-konva';

const Section = ({ title, x, y, width, height }) => {
  return (
    <Group x={x} y={y}>
      <Text text={title} fontSize={18} padding={8} fill="black" />
      <Rect
        x={0}
        y={20}
        width={width}
        height={height}
        stroke="#ccc"
        strokeWidth={1}
        dash={[10, 5]}
      />
    </Group>
  );
};

export default Section;