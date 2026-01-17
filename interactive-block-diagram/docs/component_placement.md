# Component Placement Strategy

The placement of components (blocks) on the canvas is determined by the `diagram_generator.py` module in the backend.

## Section-Based Layout

The canvas is visually divided into horizontal sections, each corresponding to a component category (e.g., "Power Supply", "Inputs").

-   **Y-Coordinate:** Each section has a predefined y-coordinate. This is managed by the `SECTION_Y` dictionary in `diagram_generator.py`. This ensures that all components within the same category are aligned horizontally.

-   **X-Coordinate:** Within each section, the components are placed from left to right.
    -   The `x_start` variable defines the starting x-coordinate for the first component in a section.
    -   The `x_gap` variable defines the horizontal spacing between components.
    -   For each component in a section, the x-coordinate is incremented by `x_gap`.

## Example

If the "Inputs" section has a `y` of `150`, `x_start` is `100`, and `x_gap` is `160`, the blocks will be placed at:

-   Block 1: (100, 150)
-   Block 2: (260, 150)
-   Block 3: (420, 150)
-   ... and so on.

## Future Improvements

-   **Dynamic Layout:** A more advanced implementation could dynamically calculate the layout based on the number of components and their connections to minimize overlapping lines and improve readability.
-   **Connection Routing:** The current implementation does not draw connections. A future version would need a connection routing algorithm to draw clear and aesthetically pleasing lines between blocks.
-   **User-Driven Placement:** Allow users to manually drag and drop components to rearrange the diagram after it has been generated.
