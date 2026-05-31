import hashlib
import hmac

class Security:
    @staticmethod
    def hash_password(password):
        return hashlib.sha256(password.encode()).hexdigest()
    
    @staticmethod
    def verify_password(password, hash_value):
        return Security.hash_password(password) == hash_value