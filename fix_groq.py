import os

with open('backend/ai_service.py', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace client initialization
old_init = '''# Initialize client safely
api_key = os.getenv("OPENAI_API_KEY")
if not api_key or api_key == "sk-your-key-here":
    client = None
    print("Warning: OPENAI_API_KEY is missing. Live AI analysis will fail.")
else:
    base_url = "https://api.groq.com/openai/v1" if api_key.startswith("gsk_") else "https://api.openai.com/v1"
    client = AsyncOpenAI(api_key=api_key, base_url=base_url)'''

new_init = '''# Initialize client safely
api_key = os.getenv("OPENAI_API_KEY")
MODEL_NAME = "gpt-4o"

if not api_key or api_key == "sk-your-key-here":
    client = None
    print("Warning: OPENAI_API_KEY is missing. Live AI analysis will fail.")
else:
    base_url = "https://api.groq.com/openai/v1" if api_key.startswith("gsk_") else "https://api.openai.com/v1"
    if api_key.startswith("gsk_"):
        MODEL_NAME = "llama3-70b-8192"
    client = AsyncOpenAI(api_key=api_key, base_url=base_url)'''

content = content.replace(old_init, new_init)
content = content.replace('model="gpt-4o",', 'model=MODEL_NAME,')

with open('backend/ai_service.py', 'w', encoding='utf-8') as f:
    f.write(content)

print("AI Service updated to support Groq.")
