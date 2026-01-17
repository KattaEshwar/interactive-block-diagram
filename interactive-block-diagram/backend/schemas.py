from pydantic import BaseModel
from typing import List, Optional


class Annotation(BaseModel):
    id: str
    text: str
    x: int
    y: int


class Block(BaseModel):
    id: str
    label: str
    section: str
    x: int
    y: int


class Connection(BaseModel):
    from_block: str
    to_block: str


class Diagram(BaseModel):
    title: str
    blocks: List[Block]
    connections: List[Connection]
    annotations: Optional[List[Annotation]] = []
