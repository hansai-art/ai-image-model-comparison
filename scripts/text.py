# pip install openai
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://api.gmi-serving.com/v1",
    api_key=os.environ["GMI_API_KEY"],
)

# Same client, only the model changes
for model in ["deepseek-ai/DeepSeek-V4.1-Flash", "google/gemini-3.8-flash", "tencent/Hy3"]:
    r = client.chat.completions.create(
        model=model,
        messages=[{"role": "user", "content": "Explain golden hour light in one sentence"}],
    )
    print(model, r.choices[0].message.content)
