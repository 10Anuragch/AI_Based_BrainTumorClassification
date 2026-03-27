
import numpy as np
import tensorflow as tf
from flask import Flask, request, jsonify
from flask_cors import CORS
from tensorflow.keras.preprocessing.image import img_to_array, load_img
from tensorflow.keras import layers
import io
import base64
from PIL import Image

app = Flask(__name__)
CORS(app)


class SEBlock(layers.Layer):
    def __init__(self, ratio=16, **kwargs):
        super(SEBlock, self).__init__(**kwargs)
        self.ratio = ratio

    def build(self, input_shape):
        self.channels = input_shape[-1]
        self.global_pool = layers.GlobalAveragePooling2D()
        self.fc1 = layers.Dense(self.channels // self.ratio, activation='swish')
        self.fc2 = layers.Dense(self.channels, activation='sigmoid')
        self.reshape = layers.Reshape((1, 1, self.channels))

    def call(self, inputs):
        se = self.global_pool(inputs)
        se = self.fc1(se)
        se = self.fc2(se)
        se = self.reshape(se)
        return inputs * se


class Avg2MaxPooling(layers.Layer):
    def __init__(self, pool_size=3, strides=2, padding='same', **kwargs):
        super(Avg2MaxPooling, self).__init__(**kwargs)
        self.avg_pool = layers.AveragePooling2D(pool_size, strides, padding)
        self.max_pool = layers.MaxPooling2D(pool_size, strides, padding)
        self.bn = layers.BatchNormalization()

    def call(self, inputs):
        x = self.avg_pool(inputs) - 2 * self.max_pool(inputs)
        return self.bn(x)


class DepthwiseSeparableConv(layers.Layer):
    def __init__(self, filters, kernel_size=3, strides=1, se_ratio=16, **kwargs):
        super(DepthwiseSeparableConv, self).__init__(**kwargs)
        self.filters = filters
        self.kernel_size = kernel_size
        self.strides = strides
        self.se_ratio = se_ratio

        self.dw = layers.DepthwiseConv2D(kernel_size, strides, padding='same')
        self.pw = layers.Conv2D(filters, 1, use_bias=False)
        self.bn = layers.BatchNormalization()
        self.se = SEBlock(se_ratio)

        self.proj = layers.Conv2D(filters, 1, use_bias=False) if strides != 1 else None
        self.proj_bn = layers.BatchNormalization() if strides != 1 else None

    def call(self, inputs):
        residual = inputs

        x = self.dw(inputs)
        x = self.pw(x)
        x = self.bn(x)
        x = tf.nn.swish(x)
        x = self.se(x)

        if self.proj is not None:
            residual = self.proj(residual)
            residual = self.proj_bn(residual)

        return x + residual if residual.shape == x.shape else x


MODEL_PATH = "model.h5"

model = tf.keras.models.load_model(MODEL_PATH, custom_objects={
    'SEBlock': SEBlock,
    'Avg2MaxPooling': Avg2MaxPooling,
    'DepthwiseSeparableConv': DepthwiseSeparableConv
})


classifier_model = tf.keras.models.load_model("modality_classifier.h5")



def preprocess_image(file, size):
    img = img_to_array(load_img(io.BytesIO(file.read()), target_size=size)) / 255.0
    file.seek(0)
    return img


def preprocess_and_fuse(mri_file, ct_file):
    mri_img = preprocess_image(mri_file, (224, 224))
    ct_img = preprocess_image(ct_file, (224, 224))
    return (0.7 * mri_img) + (0.3 * ct_img)


def check_image_type(file, expected_type):
    img = preprocess_image(file, (128, 128))
    img = np.expand_dims(img, axis=0)

    pred = classifier_model.predict(img)[0][0]

    predicted = "MRI" if pred > 0.5 else "CT"

    return predicted == expected_type



@app.route('/analyze', methods=['POST'])
def analyze():
    try:
        if 'mri' not in request.files or 'ct' not in request.files:
            return jsonify({"error": "Please upload both MRI and CT images"}), 400

        mri_file = request.files['mri']
        ct_file = request.files['ct']

        if not check_image_type(mri_file, "MRI"):
            return jsonify({"error": "MRI field must contain MRI image"}), 400

        if not check_image_type(ct_file, "CT"):
            return jsonify({"error": "CT field must contain CT image"}), 400

        fused = preprocess_and_fuse(mri_file, ct_file)

        prediction_input = np.expand_dims(fused, axis=0)
        pred_prob = model.predict(prediction_input)[0][0]

        label = "Tumor Detected" if pred_prob > 0.5 else "Healthy"
        confidence = float(pred_prob if pred_prob > 0.5 else 1 - pred_prob) * 100

        fused_pil = Image.fromarray((fused * 255).astype(np.uint8))
        buffered = io.BytesIO()
        fused_pil.save(buffered, format="PNG")

        fused_base64 = base64.b64encode(buffered.getvalue()).decode()

        return jsonify({
            "prediction": label,
            "confidence": f"{confidence:.2f}%",
            "preprocessed_image": f"data:image/png;base64,{fused_base64}"
        })

    except Exception as e:
        print("ERROR:", str(e))  
        return jsonify({"error": str(e)}), 400


if __name__ == '__main__':
    app.run(debug=True, port=5000)