import re
from langdetect import detect
from deep_translator import GoogleTranslator


class TextPreprocessor:
    """
    Cleans, normalizes, detects language, and translates text before
    feeding it to the transformer model.
    """

    def __init__(self):
        # Regex patterns
        self.url_pattern = re.compile(r"http\S+|www\S+")
        self.html_pattern = re.compile(r"<.*?>")
        self.mention_pattern = re.compile(r"@\w+")
        self.hashtag_pattern = re.compile(r"#\w+")
        self.special_pattern = re.compile(r"[^a-zA-Z\s]")

    def clean(self, text: str) -> str:
        """Remove noise, HTML, hashtags, etc."""
        text = text.lower().strip()
        text = self.url_pattern.sub("", text)
        text = self.html_pattern.sub("", text)
        text = self.mention_pattern.sub("", text)
        text = self.hashtag_pattern.sub("", text)
        text = self.special_pattern.sub("", text)
        text = re.sub(r"\s+", " ", text)
        return text.strip()

    def detect_language(self, text: str) -> str:
        """Detects language of the given text."""
        try:
            return detect(text)
        except Exception:
            return "unknown"

    def translate_to_english(self, text: str, src_lang: str) -> str:
        """Translates non-English text to English using Google Translator."""
        if src_lang.lower().startswith("en"):
            return text
        try:
            translated = GoogleTranslator(source=src_lang, target="en").translate(text)
            return translated
        except Exception:
            return text  # fallback

    def preprocess(self, text: str) -> tuple[str, str]:
        """Runs cleaning + language detection + translation pipeline."""
        text = self.clean(text)
        lang = self.detect_language(text)
        if lang != "en":
            text = self.translate_to_english(text, lang)
        return text, lang
