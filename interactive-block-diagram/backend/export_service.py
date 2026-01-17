import json


def export_json(diagram):
    return json.dumps(diagram.dict(), indent=2)


def export_svg(diagram):
    # Placeholder – generate SVG using blocks & connections
    return "<svg><!-- diagram here --></svg>"


def export_drawio(diagram):
    # Placeholder structure
    return {"drawio": diagram.dict()}
