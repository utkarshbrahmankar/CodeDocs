import os

from collect_schema import collect_schema
from DOCUMENTATION_WRITER import DOCUMENTATION_WRITER
import google.generativeai as genai  
from dotenv import load_dotenv

load_dotenv()

def process_documentation(module_info):
    api_key = os.getenv('API_KEY')
    genai.configure(api_key=api_key)
    model = genai.GenerativeModel("gemini-1.5-flash")
    # Use the raw source code directly from the module_info
    raw_source_code = module_info["raw_source_code"]
    # print(module_info)
    # Generate application schema
    print("application schema ")
    application_schema = collect_schema("src/core/schemas")
    print("after application schema ")
    # Prepare the payload for the Gemini request
    prompt = DOCUMENTATION_WRITER(
        title=module_info["name"],
        path_to_module="",  # No need for a file path anymore
        raw_source_code=raw_source_code,
        application_schema=application_schema,
        list_of_fastapi_routes=[]
    )
    print("After prompt ")

    try:
        # Send a request to Gemini for processing documentation
        response = model.generate_content(prompt)
        print("response after ")

        doc_content = f"{response.text}\n"
        # print(doc_content)
        # Save the generated documentation to a file
        # dir_path = "generated_docs"
        # os.makedirs(dir_path, exist_ok=True)
        # file_path = os.path.join(dir_path, f"{module_info['name']}.md")

        # with open(file_path, "w+") as file:
        #     file.write(doc_content)

        return doc_content

    except Exception as e:
        print(f"Error generating documentation with Gemini: {str(e)}")
        return None
