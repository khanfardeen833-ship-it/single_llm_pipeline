from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
import json
import os
from pathlib import Path
from dotenv import load_dotenv
from jinja2 import Template

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Get the template directory
TEMPLATE_DIR = Path(__file__).parent.parent / "Template"

def load_template(template_number: int) -> str:
    """Load HTML template by number"""
    template_path = TEMPLATE_DIR / f"slidetemplate{template_number}.html"
    with open(template_path, 'r', encoding='utf-8') as f:
        return f.read()

def fill_template(template_html: str, data: dict) -> str:
    """Fill template with data using Jinja2"""
    # Normalize data – handle cases where AI might simplify nested objects
    normalized_data = data.copy()
    
    # Ensure image objects are structured correctly and use Picsum for reliability
    import random
    for img_key in ['image', 'image1', 'image2']:
        if img_key in normalized_data:
            if isinstance(normalized_data[img_key], str):
                url = normalized_data[img_key]
                normalized_data[img_key] = {"url": url, "alt": "Slide Image"}
            
            # Force conversion from Unsplash to Picsum if requested or if Unsplash is failing
            if isinstance(normalized_data[img_key], dict) and "url" in normalized_data[img_key]:
                url = normalized_data[img_key]["url"]
                if "unsplash.com" in url:
                    # Map to a random Picsum image to avoid provider-level loading issues
                    seed = random.randint(1, 1000)
                    normalized_data[img_key]["url"] = f"https://picsum.photos/1280/720?random={seed}"
            
    try:
        # Create Jinja2 template
        template = Template(template_html)
        # Render with data
        filled_html = template.render(**normalized_data)
        return filled_html
    except Exception as e:
        print(f"Template rendering error: {e}")
        # Fallback to simple replacement if Jinja2 fails
        filled_html = template_html
        
        def replace_nested(text, data_dict, prefix=''):
            """Recursively replace nested placeholders"""
            result = text
            for key, value in data_dict.items():
                placeholder_key = f"{prefix}{key}" if prefix else key
                
                if isinstance(value, dict):
                    result = replace_nested(result, value, f"{placeholder_key}.")
                elif isinstance(value, list):
                    continue
                else:
                    result = result.replace(f"{{{{ {placeholder_key} }}}}", str(value))
                    result = result.replace(f"{{{{{placeholder_key}}}}}", str(value))
            return result
        
        filled_html = replace_nested(filled_html, data)
        return filled_html

# Schema for AI to follow
SLIDE_SCHEMA_PROMPT = """
Generate presentation data in JSON format. Each slide should match one of these templates:

Template 1 (Title Slide):
{
  "template": 1,
  "title": "Main Title",
  "company_name": "Company or Topic Category",
  "image": {"url": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800", "alt": "description"},
  "background_color": "#4361ee",
  "title_color": "#ffffff",
  "subtitle_color": "#ffffff",
  "accent_color": "#ffffff"
}

Template 2 (Introduction):
{
  "template": 2,
  "title": "Section Title",
  "section_label": "SECTION LABEL",
  "description": "Detailed description text",
  "image": {"url": "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800", "alt": "description"},
  "background_color": "#f8fafc",
  "content_bg_color": "#f1f5f9",
  "label_color": "#1e293b",
  "title_color": "#1e293b",
  "description_color": "#475569"
}

Template 3 (Two Images):
{
  "template": 3,
  "title": "Title",
  "section_label": "LABEL",
  "description": "Description",
  "image1": {"url": "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800", "alt": "alt1"},
  "image2": {"url": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800", "alt": "alt2"},
  "background_color": "#4361ee",
  "content_bg_color": "#4361ee",
  "label_color": "#bfdbfe",
  "title_color": "#ffffff",
  "description_color": "#e0e7ff"
}

Template 4 (Three Columns):
{
  "template": 4,
  "title": "Title",
  "columns": [
    {"number": "01", "label": "LABEL", "description": "Description"},
    {"number": "02", "label": "LABEL", "description": "Description"},
    {"number": "03", "label": "LABEL", "description": "Description"}
  ],
  "background_color": "#4361ee",
  "card_bg_color": "#4361ee",
  "title_color": "#ffffff",
  "number_color": "#ffffff",
  "label_color": "#e0e7ff",
  "description_color": "#e0e7ff",
  "divider_color": "rgba(255,255,255,0.3)"
}

Template 10 (Conclusion):
{
  "template": 10,
  "title": "Conclusion Title",
  "section_label": "CONCLUSION",
  "background_color": "#f8fafc",
  "radial_center_color": "#6366f1",
  "radial_outer_color": "#4338ca",
  "label_color": "#4361ee",
  "title_color": "#ffffff",
  "accent_color": "#ffffff"
}

Use Picsum Photos for images to ensure high availability. Examples:
- https://picsum.photos/1280/720?random=1
- https://picsum.photos/1280/720?random=2
- https://picsum.photos/1280/720?random=3
"""

SLIDE_GENERATION_PROMPT = """You are a professional presentation designer. Create a {num_slides}-slide presentation about: "{topic}"

You must output ONLY valid JSON, one complete slide object per line (JSONL format). No markdown, no explanations, no code blocks, no extra text.

{schema}

Guidelines:
- Slide 1: Always use template 1 (Title slide)
- Slides 2-{mid_slides}: Mix templates 2, 3, 4 based on content
- Final slide: Use template 10 (Conclusion)
- Use consistent color scheme (choose: blue theme #4361ee or light theme #f8fafc)
- Keep descriptions concise and impactful
- Use relevant Picsum image URLs with random parameters (?random=NUMBER)
- Ensure all required fields are present for each template

IMPORTANT: Output ONLY JSON objects, one per line. No other text. Start now:
"""

@app.get("/")
async def root():
    return {"message": "AI PPT Generator API", "status": "running", "model": "Google Gemini"}

@app.websocket("/ws/generate")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    
    try:
        # Receive the topic from client
        data = await websocket.receive_json()
        topic = data.get("topic")
        num_slides = data.get("numSlides", 8)
        
        # Initialize Gemini
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            await websocket.send_json({
                "type": "error",
                "message": "GEMINI_API_KEY not configured"
            })
            return
            
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel(os.getenv("GEMINI_MODEL", "gemini-pro"))
        
        # Send status update
        await websocket.send_json({
            "type": "status",
            "message": f"Starting generation of {num_slides} slides about '{topic}'..."
        })
        
        # Create the prompt
        prompt = SLIDE_GENERATION_PROMPT.format(
            topic=topic,
            num_slides=num_slides,
            mid_slides=num_slides - 1,
            schema=SLIDE_SCHEMA_PROMPT
        )
        
        # Generate with streaming
        slide_count = 0
        buffer = ""
        
        try:
            response = model.generate_content(
                prompt,
                stream=True,
                generation_config={
                    "temperature": 0.7,
                    "top_p": 0.95,
                    "top_k": 40,
                    "max_output_tokens": 8192,
                }
            )
            
            for chunk in response:
                if chunk.text:
                    buffer += chunk.text
                    
                    # Try to extract complete JSON objects (one per line)
                    while "\n" in buffer:
                        line, buffer = buffer.split("\n", 1)
                        line = line.strip()
                        
                        # Skip empty lines and markdown code blocks
                        if not line or line.startswith("```"):
                            continue
                            
                        try:
                            slide_data = json.loads(line)
                            print(f"✅ Parsed JSON for slide: {slide_data.get('template', 'unknown')}")
                            
                            # Get template number
                            template_num = slide_data.get("template", 1)
                            
                            # Load and fill template
                            template_html = load_template(template_num)
                            print(f"📄 Loaded template {template_num}")
                            
                            filled_html = fill_template(template_html, slide_data)
                            print(f"✨ Filled template {template_num}")
                            print(f"DEBUG DATA: {json.dumps(slide_data)[:200]}...") # Log first 200 chars
                            
                            slide_count += 1
                            
                            # Send filled HTML to frontend
                            await websocket.send_json({
                                "type": "slide",
                                "data": {
                                    "slideNumber": slide_count,
                                    "template": template_num,
                                    "html": filled_html,
                                    "rawData": slide_data
                                }
                            })
                            
                            await websocket.send_json({
                                "type": "status",
                                "message": f"Generated slide {slide_count}/{num_slides}"
                            })
                        except json.JSONDecodeError as e:
                            # Not a complete JSON yet, continue buffering
                            print(f"⚠️  JSON parse error: {e} - Line: {line[:100]}")
                            continue
                        except Exception as e:
                            print(f"❌ Error processing slide: {str(e)}")
                            continue
            
            # Process any remaining buffer
            if buffer.strip():
                # Remove markdown code blocks if present
                buffer = buffer.replace("```json", "").replace("```", "").strip()
                
                for line in buffer.split("\n"):
                    line = line.strip()
                    if not line:
                        continue
                    try:
                        slide_data = json.loads(line)
                        template_num = slide_data.get("template", 1)
                        template_html = load_template(template_num)
                        filled_html = fill_template(template_html, slide_data)
                        slide_count += 1
                        
                        await websocket.send_json({
                            "type": "slide",
                            "data": {
                                "slideNumber": slide_count,
                                "template": template_num,
                                "html": filled_html,
                                "rawData": slide_data
                            }
                        })
                    except:
                        pass
        
        except Exception as e:
            print(f"Gemini API error: {str(e)}")
            await websocket.send_json({
                "type": "error",
                "message": f"AI generation error: {str(e)}"
            })
            return
        
        # Send completion message
        await websocket.send_json({
            "type": "complete",
            "message": f"Generation complete! Created {slide_count} slides."
        })
        
    except WebSocketDisconnect:
        print("Client disconnected")
    except Exception as e:
        print(f"Error: {str(e)}")
        try:
            await websocket.send_json({
                "type": "error",
                "message": str(e)
            })
        except:
            pass

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
