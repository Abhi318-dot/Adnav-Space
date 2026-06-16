import streamlit as st
import pandas as pd
import string
import nltk

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from nltk.corpus import stopwords

nltk.download('stopwords')

# -------------------------------
# Load Dataset
# -------------------------------
df = pd.read_csv("news.csv")

# -------------------------------
# Text Cleaning
# -------------------------------
stop_words = set(stopwords.words('english'))

def clean_text(text):
    text = text.lower()
    text = "".join([char for char in text if char not in string.punctuation])
    words = text.split()
    words = [word for word in words if word not in stop_words]
    return " ".join(words)

df['text'] = df['text'].apply(clean_text)

# -------------------------------
# Train Model
# -------------------------------
X = df['text']
y = df['label']

vectorizer = TfidfVectorizer(max_features=5000)
X_vec = vectorizer.fit_transform(X)

model = LogisticRegression()
model.fit(X_vec, y)

# -------------------------------
# Prediction Function
# -------------------------------
def predict_news(news_text):
    cleaned = clean_text(news_text)
    vectorized = vectorizer.transform([cleaned])
    prediction = model.predict(vectorized)

    if prediction[0] == 1:
        return "✅ Real News"
    else:
        return "❌ Fake News"

# -------------------------------
# Streamlit UI
# -------------------------------
st.set_page_config(page_title="Fake News Detector", layout="centered")

st.title("🧠 Fake News Detection App")
st.write("Enter a news article below to check if it's Real or Fake")

news_input = st.text_area("📰 Enter News Text Here:")

if st.button("🔍 Check News"):
    if news_input.strip() == "":
        st.warning("Please enter some news text!")
    else:
        result = predict_news(news_input)
        
        if "Real" in result:
            st.success(result)
        else:
            st.error(result)