import { Rect, Text, Group } from 'react-konva';


const BlockNode = ({ block }) => (
    <Group x={block.x} y={block.y} draggable>
        <Rect width={120} height={50} fill="#f0f0f0" stroke="#333" />
        <Text text={block.label} padding={10} />
    </Group>
);


export default BlockNode;
