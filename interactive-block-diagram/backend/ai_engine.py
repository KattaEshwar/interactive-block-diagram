from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

client = OpenAI()

def parse_product_description(description: str):
    prompt = f"""
You are an electronics expert. Given a product description, identify components and classify them strictly into:
1. Power Supply
2. Inputs
3. Control and Processing
4. Outputs
5. Other Peripherals

Description: {description}

Return valid JSON only.
"""

    response = client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}]
    )

    return response.choices[0].message.content
