import hmac, hashlib

def hash_email(email: str) -> str:
    m = hmac.new(b'manab secret key', digestmod=hashlib.blake2s)
    m.update(email.encode('utf-8'))
    return m.hexdigest()