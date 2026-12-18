from pydantic import BaseModel
from datetime import datetime

class Item(BaseModel):
    name: str
    email: str
    password: str

# 1. Define the output schema
class UserOut(BaseModel):
    id: int
    name: str
    email: str
    password: str

class UserIn(BaseModel):
    name: str
    email: str
    password: str

class UserDelete(BaseModel):
    name: str
    email: str
    password: str

class UserError(BaseModel):
    message: str

class Login(BaseModel):
    email: str
    password: str

class Register(BaseModel):
    name: str
    email: str
    password: str


