import csv
import requests
import json

# Configuration
INPUT_CSV = '../server/dishes_dataset.csv'
OUTPUT_CSV = 'dishes_with_embeddings.csv'
EMBEDDING_ENDPOINT = 'http://localhost:1234/v1/embeddings'  # Adjust port if needed
MODEL_NAME = "text-embedding-kalm-embedding-gemma3-12b-2511-i1"  # Lightweight embedding model for LM Studio


def get_embedding(text):
    # Try input as a list, omit model if not needed
    payload = {
        "input": [text]
    }
    if MODEL_NAME:
        payload["model"] = MODEL_NAME
    response = requests.post(EMBEDDING_ENDPOINT, json=payload)
    try:
        response.raise_for_status()
    except requests.HTTPError as e:
        print(f"HTTP error for input '{text}': {e}\nResponse: {response.text}")
        raise
    data = response.json()
    # Try to extract embedding from possible response formats
    if "data" in data and data["data"] and "embedding" in data["data"][0]:
        return data["data"][0]["embedding"]
    elif "embedding" in data:
        return data["embedding"]
    else:
        raise ValueError(f"Unexpected response format: {data}")


def main():
    with open(INPUT_CSV, 'r', encoding='utf-8') as infile, \
         open(OUTPUT_CSV, 'w', encoding='utf-8', newline='') as outfile:
        reader = csv.reader(infile)
        writer = csv.writer(outfile)
        writer.writerow(["dish", "embedding"])  # Header
        cnt = 0
        for row in reader:
            cnt += 1
            if not row:
                continue
            # Columns: country, category, dish_name, description, ingredients, instructions, timestamp
            country    = row[0] if len(row) > 0 else ""
            category   = row[1] if len(row) > 1 else ""
            dish_name  = row[2] if len(row) > 2 else ""
            description= row[3] if len(row) > 3 else ""
            ingredients= row[4] if len(row) > 4 else ""
            instructions = row[5] if len(row) > 5 else ""
#             Build a rich text string combining all relevant fields
            text = f"{dish_name}. Country: {country}. Category: {category}. {description} Ingredients: {ingredients}. Instructions: {instructions}"
#             print(text + "\n\n")
            try:
                embedding = get_embedding(text)
                writer.writerow([dish_name, json.dumps(embedding)])
            except Exception as e:
                print(f"Error processing '{dish_name}': {e}")
            if cnt % 1000 == 0:
                print(f"Processed {cnt} dishes...")
#                 break


if __name__ == "__main__":
    main()
