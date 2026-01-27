from flask import *
import pandas as pd

app = Flask(__name__)

@app.route('/getdishes', methods=['GET'])
def get_dishes():
    try:
        df = pd.read_csv('dishes_dataset.csv')
        df = df.where(pd.notnull(df), None)
        data = df.to_dict(orient='records')
        return jsonify(data)
    
    except FileNotFoundError:
        return jsonify({"error": "CSV file not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(host='localhost', port=8080, debug=True)