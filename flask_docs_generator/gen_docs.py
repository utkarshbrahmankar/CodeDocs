# import os
# from collect_schema import collect_schema
# from DOCUMENTATION_WRITER import DOCUMENTATION_WRITER
# from langchain_openai import ChatOpenAI

# def process_documentation(module_info):
#     model = ChatOpenAI(
#         max_tokens=4000,
#         model='gpt-4',
#         api_key=os.getenv("OPENAI_API_KEY")
#     )

#     # Read the source code
#     with open(module_info["path"], "r") as file:
#         raw_source_code = file.read()

#     # Generate application schema
#     application_schema = collect_schema("src/core/schemas")

#     # Generate the documentation content
#     processed_content = model.invoke(
#         DOCUMENTATION_WRITER(
#             title=module_info["name"],
#             path_to_module=module_info["path"],
#             raw_source_code=raw_source_code,
#             application_schema=application_schema,
#             list_of_fastapi_routes=[]
#         ),
#     )

#     doc_content = f"{processed_content.content}\n"

#     # Save the generated documentation to a file
#     dir_path = "generated_docs"
#     os.makedirs(dir_path, exist_ok=True)
#     file_path = os.path.join(dir_path, f"{module_info['name']}.md")

#     with open(file_path, "w+") as file:
#         file.write(doc_content)

#     return file_path

# import os
# from collect_schema import collect_schema
# from DOCUMENTATION_WRITER import DOCUMENTATION_WRITER
# from langchain_openai import ChatOpenAI

# def process_documentation(module_info):
#     model = ChatOpenAI(
#         max_tokens=4000,
#         model='gpt-4o-mini',
#         api_key='add'
#     )

#     # Use the raw source code directly from the module_info
#     raw_source_code = module_info["raw_source_code"]

#     # Generate application schema
#     print("application schema ")
#     application_schema = collect_schema("src/core/schemas")

#     processed_content = model.invoke(
#         DOCUMENTATION_WRITER(
#             title=module_info["name"],
#             path_to_module="",  # No need for a file path anymore
#             raw_source_code=raw_source_code,
#             application_schema=application_schema,
#             list_of_fastapi_routes=[]
#         ),
#     )

#     doc_content = f"{processed_content.content}\n"

#     # Save the generated documentation to a file
#     dir_path = "generated_docs"
#     os.makedirs(dir_path, exist_ok=True)
#     file_path = os.path.join(dir_path, f"{module_info['name']}.md")

#     with open(file_path, "w+") as file:
#         file.write(doc_content)

#     return file_path

import os
from collect_schema import collect_schema
from DOCUMENTATION_WRITER import DOCUMENTATION_WRITER
import google.generativeai as genai  

def process_documentation(module_info):
    genai.configure(api_key="insert api key here")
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
        # Assuming the response has the generated content in 'content'
        # doc_content = f"{response['content']}\n"
        doc_content = f"{response.text}\n"
        print("doc_content after ")
        # Save the generated documentation to a file
        dir_path = "generated_docs"
        os.makedirs(dir_path, exist_ok=True)
        file_path = os.path.join(dir_path, f"{module_info['name']}.md")

        with open(file_path, "w+") as file:
            file.write(doc_content)

        return file_path

    except Exception as e:
        print(f"Error generating documentation with Gemini: {str(e)}")
        return None
