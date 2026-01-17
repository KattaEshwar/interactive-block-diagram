import { useState } from 'react';
import { generateDiagram } from '../services/api';

const Toolbar = ({ setDiagram }) => {
    const [description, setDescription] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleGenerateClick = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const diagramData = await generateDiagram(description);
            setDiagram(diagramData);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    // TODO: Implement export functions
    const handleExportJson = () => console.log('Exporting JSON...');
    const handleExportSvg = () => console.log('Exporting SVG...');

    return (
        <div className="toolbar">
            <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe an electronics product..."
                disabled={isLoading}
            />
            <button onClick={handleGenerateClick} disabled={isLoading}>
                {isLoading ? 'Generating...' : 'Generate Diagram'}
            </button>
            <button onClick={handleExportJson}>Export JSON</button>
            <button onClick={handleExportSvg}>Export SVG</button>
            {error && <div style={{ color: 'red' }}>{error}</div>}
        </div>
    );
};

export default Toolbar;
