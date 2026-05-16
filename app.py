from flask import Flask, render_template

app = Flask(__name__)
app.secret_key = 'super_secret_key_for_flash_messages'

@app.route('/')
def index():
    return render_template('index.html')


# Required by Vercel for entry point.
# Vercel's python builder expects `app` instance in `app.py`.
if __name__ == '__main__':
    app.run(debug=True)
