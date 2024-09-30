from flask import Flask, jsonify, send_file, request
from gen_docs import process_documentation
import os
from dotenv import load_dotenv
import time  # Import time to add delay if needed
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
        print("Calling process_documentation...")
        documentation_path = process_documentation(module_info)

        # Check if the documentation path exists
        if documentation_path and os.path.exists(documentation_path):
            print(f"Documentation generated at {documentation_path}")
            # Send the file as a response to the frontend
            return send_file(documentation_path, as_attachment=True, download_name=os.path.basename(documentation_path))
        else:
            print("Failed to generate the documentation.")
            return jsonify({"error": "Failed to generate documentation"}), 500

    except Exception as e:
        print("Error in Flask app:", str(e))
        print(traceback.format_exc())  # Print full traceback for debugging
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(port=5000, debug=True)  # Enable debug mode
