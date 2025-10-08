import os
from collect_schema import collect_schema
from DOCUMENTATION_WRITER import DOCUMENTATION_WRITER
from google import genai
from dotenv import load_dotenv
from google.genai import types
load_dotenv()

def process_documentation(module_info):
    GEMINI_API_KEY = "AIzaSyChshjaKd6Kp9JTC1OId5_ox2uEiJjbLbE"
    client = genai.Client(api_key=GEMINI_API_KEY)
    model = "gemini-2.0-flash"
    api_key = os.getenv('API_KEY')
    # genai.configure(api_key=api_key)
    # model = genai.GenerativeModel("gemini-1.5-flash")
    
    # Use the raw source code directly from the module_info
    raw_source_code = module_info["raw_source_code"]
    
    # Generate application schema
    print("application schema ")
    application_schema = collect_schema("src/core/schemas")
    print("after application schema ")
    
    # Check if extraPrompt is provided in module_info
    extra_prompt = module_info.get("extra_prompt", "")
    # print(extra_prompt)
    # Prepare the prompt for the Gemini model, including the extra prompt if available
    prompt = DOCUMENTATION_WRITER(
        title=module_info["name"],
        path_to_module="",  # No need for a file path anymore
        raw_source_code=raw_source_code,
        application_schema=application_schema,
        list_of_fastapi_routes=[],
        extra_prompt=extra_prompt  # Add extra_prompt to the prompt structure
    )
    
    print("After prompt ")
    tools = [
        types.Tool(googleSearch=types.GoogleSearch(
        )),
    ]
    generate_content_config = types.GenerateContentConfig(
        tools=tools,
    )

    try:
        # Send a request to Gemini for processing documentation
        # response = model.generate_content(prompt)
        # response = client.models.generate_content_stream(
        #     model=model,
        #     contents=prompt,
        #     config=generate_content_config,
        # )
        # print(response)
        # print("response after ")
        response_stream = client.models.generate_content_stream(
            model=model,
            contents=prompt,
            config=generate_content_config,
        )

        doc_content = ""
        for chunk in response_stream:
            if chunk.candidates and chunk.candidates[0].content.parts:
                for part in chunk.candidates[0].content.parts:
                    if part.text:
                        doc_content += part.text

        # print("Final doc_content:\n", doc_content)
        return doc_content


        # doc_content = f"{response.text}\n"
        # return doc_content

    except Exception as e:
        print(f"Error generating documentation with Gemini: {str(e)}")
        return None