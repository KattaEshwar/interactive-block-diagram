from fastapi import APIRouter
from ai_engine import parse_product_description
from diagram_generator import generate_diagram
import json


router = APIRouter()


@router.post("/generate-diagram")
def generate_diagram_api(payload: dict):
    description = payload.get("description")
    parsed = parse_product_description(description)
    parsed_json = json.loads(parsed)
    diagram = generate_diagram(parsed_json)
    return diagram
