# # from flask import Flask, request, jsonify
# # from gen_docs import process_documentation
# # import os
# # from dotenv import load_dotenv

# # load_dotenv()

# # app = Flask(__name__)

# # @app.route('/generate-docs', methods=['POST'])
# # def generate_docs():
# #     print("genrate doc function called in flask")
# #     data = request.get_json()
# #     module_info = {
# #         "path": data['path'],
# #         "name": data['name']
# #     }
# #     try:
# #         # Call the process_documentation function to generate docs
# #         process_documentation(module_info)
# #         return jsonify({"message": f"Documentation generated for {module_info['name']}."}), 200
# #     except Exception as e:
# #         return jsonify({"error": str(e)}), 500

# # if __name__ == "__main__":
# #     app.run(debug=True, host='0.0.0.0', port=5000)  # Run locally on port 5000

# from flask import Flask, request, jsonify
# from gen_docs import process_documentation
# import os
# from dotenv import load_dotenv
# import traceback

# load_dotenv()

# app = Flask(__name__)

# @app.route('/generate-docs', methods=['POST'])
# def generate_docs():
#     print("generate_docs function called in Flask")
    
#     try:
#         # Check if the file is present in the request
#         if 'code' not in request.files:
#             return jsonify({"error": "No file part in the request"}), 400
        
#         file = request.files['code']
        
#         if file.filename == '':
#             return jsonify({"error": "No file selected"}), 400

#         module_info = {
#             "path": file.filename,
#             "name": file.filename
#         }

#         # Save the file (or process it directly)
#         file.save(os.path.join('/path/to/save', file.filename))  # Change the path accordingly

#         # Call the process_documentation function to generate docs
#         process_documentation(module_info)
#         return jsonify({"message": f"Documentation generated for {module_info['name']}."}), 200

#     except Exception as e:
#         print("Error in Flask app:", str(e))
#         print(traceback.format_exc())  # Print full traceback
#         return jsonify({"error": str(e)}), 500

# if __name__ == "__main__":
#     app.run(port=5000, debug=True)  # Enable debug mode

from flask import Flask, request, jsonify
from gen_docs import process_documentation
import os
from dotenv import load_dotenv
import traceback

load_dotenv()

app = Flask(__name__)

@app.route('/generate-docs', methods=['POST'])
def generate_docs():
    print("generate_docs function called in Flask")
    
    try:
        # Get the code from the request body (JSON)
        data = request.get_json()

        if 'code' not in data:
            return jsonify({"error": "No code provided"}), 400

        code_text = data['code']
        module_info = {
            "name": "pasted_code",
            "raw_source_code": code_text  # Pass the raw code directly
        }

        # Call the process_documentation function to generate docs
        documentation_path = process_documentation(module_info)
        return jsonify({"message": f"Documentation generated at {documentation_path}."}), 200

    except Exception as e:
        print("Error in Flask app:", str(e))
        print(traceback.format_exc())  # Print full traceback for debugging
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(port=5000, debug=True)  # Enable debug mode
