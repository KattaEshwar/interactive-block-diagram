# Design Notes

## Project Architecture

This project is a full-stack web application composed of a React frontend and a Python (FastAPI) backend.

### Frontend

-   **Framework:** React with Vite for a fast development experience.
-   **State Management:** Component-level state using `useState` and prop drilling. For a larger application, a more robust solution like Context API or Redux might be considered.
-   **Canvas:** `react-konva` is used for rendering the block diagram on an HTML5 Canvas. This provides a powerful and declarative API for canvas drawing.
-   **Styling:** Basic CSS with some inline styles. A CSS-in-JS library or a preprocessor like SASS could be used for more complex styling needs.

### Backend

-   **Framework:** FastAPI for its high performance and automatic generation of interactive API documentation.
-   **AI Engine:** The `ai_engine.py` module contains the logic for interacting with an external AI model (like GPT-4) to parse product descriptions.
-   **Diagram Generation:** The `diagram_generator.py` module is responsible for converting the parsed components into a structured diagram object with coordinates for each block.
-   **Data Models:** Pydantic models are used in `schemas.py` to define the data structures for the API, ensuring type safety and clear data contracts.

## Design Choices

-   **Separation of Concerns:** The project is clearly divided into a frontend and a backend, which can be developed, deployed, and scaled independently.
-   **Component-Based Architecture:** The frontend is built using a component-based architecture, which promotes reusability and maintainability.
-   **API-First Approach:** The backend exposes a clear API endpoint for generating diagrams, which the frontend consumes.
-   **Extensibility:** The export service is designed to be easily extensible to support new export formats in the future.
