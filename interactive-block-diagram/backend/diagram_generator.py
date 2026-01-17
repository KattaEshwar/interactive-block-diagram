import json
from schemas import Block, Connection, Diagram


SECTION_Y = {
    "Power Supply": 50,
    "Inputs": 150,
    "Control and Processing": 250,
    "Outputs": 350,
    "Other Peripherals": 450
}


def generate_diagram(parsed_components):
    blocks = []
    connections = []

    x_start = 100
    x_gap = 160

    block_id = 1

    for section, components in parsed_components.items():
        y = SECTION_Y.get(section, 100)
        x = x_start
        for comp in components:
            blocks.append(Block(
                id=f"B{block_id}",
                label=comp,
                section=section,
                x=x,
                y=y
            ))
            x += x_gap
            block_id += 1

    return Diagram(
        title="Auto Generated Diagram",
        blocks=blocks,
        connections=connections,
        annotations=[]
    )
