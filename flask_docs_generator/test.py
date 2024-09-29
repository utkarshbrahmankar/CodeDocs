import google.generativeai as genai

# Correct API key configuration (replace with your actual key)
genai.configure(api_key="enter your api here")

# Load the generative model
model = genai.GenerativeModel("gemini-1.5-flash")

# Generate content
response = model.generate_content("Write a story about a magic backpack.")

# Print the response
print(response.text)