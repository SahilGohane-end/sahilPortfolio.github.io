from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
from werkzeug.utils import secure_filename
from PIL import Image

app = Flask(__name__)
CORS(app)

# ============================
# CONFIGURATION
# ============================
PROFILE_FOLDER = 'profile'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'webp'}
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5 MB
PROFILE_FILENAME = 'sahil.webp'   # Always saved with this name so HTML never changes

app.config['MAX_CONTENT_LENGTH'] = MAX_FILE_SIZE

os.makedirs(PROFILE_FOLDER, exist_ok=True)


def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


def optimize_and_save(file, save_path):
    """Open uploaded image, resize to a nice profile size, save as WebP."""
    with Image.open(file) as img:
        # Convert to RGB (handles PNG with alpha, etc.)
        if img.mode in ('RGBA', 'P', 'LA'):
            background = Image.new('RGB', img.size, (20, 20, 20))
            if img.mode == 'P':
                img = img.convert('RGBA')
            background.paste(img, mask=img.split()[-1] if img.mode in ('RGBA', 'LA') else None)
            img = background
        elif img.mode != 'RGB':
            img = img.convert('RGB')

        # Resize to 600x600 max (keeps aspect ratio)
        img.thumbnail((600, 600), Image.LANCZOS)

        # Save as WebP for best quality/size
        img.save(save_path, 'WEBP', quality=90, optimize=True)


# ============================
# ROUTES
# ============================

@app.route('/')
def index():
    profile_exists = os.path.exists(os.path.join(PROFILE_FOLDER, PROFILE_FILENAME))
    return jsonify({
        "status": "running",
        "profile_image_set": profile_exists,
        "profile_url": f"/profile/{PROFILE_FILENAME}" if profile_exists else None
    })


@app.route('/upload-profile', methods=['POST'])
def upload_profile_image():
    """
    Replace the hero section profile image.
    Send a multipart POST with field name: 'file'
    """
    if 'file' not in request.files:
        return jsonify({"error": "No file sent. Use field name 'file'"}), 400

    file = request.files['file']

    if file.filename == '':
        return jsonify({"error": "No file selected"}), 400

    if not allowed_file(file.filename):
        return jsonify({
            "error": f"File type not allowed. Use: {', '.join(ALLOWED_EXTENSIONS)}"
        }), 400

    save_path = os.path.join(PROFILE_FOLDER, PROFILE_FILENAME)

    try:
        optimize_and_save(file, save_path)
    except Exception as e:
        return jsonify({"error": f"Image processing failed: {str(e)}"}), 500

    return jsonify({
        "message": "Profile image updated successfully!",
        "url": f"/profile/{PROFILE_FILENAME}"
    }), 200


@app.route('/profile/<filename>')
def serve_profile(filename):
    """Serve the profile image to your website."""
    return send_from_directory(PROFILE_FOLDER, filename)


@app.route('/delete-profile', methods=['DELETE'])
def delete_profile():
    """Remove the profile image (reverts to placeholder)."""
    path = os.path.join(PROFILE_FOLDER, PROFILE_FILENAME)
    if os.path.exists(path):
        os.remove(path)
        return jsonify({"message": "Profile image deleted."})
    return jsonify({"error": "No profile image found."}), 404


# ============================
# ERROR HANDLERS
# ============================
@app.errorhandler(413)
def too_large(e):
    return jsonify({"error": "File too large. Max size is 5 MB."}), 413


if __name__ == '__main__':
    print("🖼️  Profile Image Backend running at http://localhost:5000")
    print(f"📁 Saving images to: {os.path.abspath(PROFILE_FOLDER)}/")
    app.run(debug=True, host='0.0.0.0', port=5000)