from fastapi import FastAPI
from fastapi.responses import JSONResponse
from pydanticValidation import Item, UserOut, UserIn, UserDelete, UserError, Register, Login
from fastapi.middleware.cors import CORSMiddleware
from database.engine import engine
from database.models import User, Auth
from database.engine import get_db
from sqlalchemy.orm import Session
from fastapi import Depends
from sqlalchemy import update
from sqlalchemy.exc import DBAPIError
from fastapi import FastAPI
from starlette.requests import Request
from starlette.middleware.sessions import SessionMiddleware

app = FastAPI()

app.add_middleware(SessionMiddleware, secret_key="secret")

@app.on_event("startup")
def startup_event():
    User.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Your React dev server URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/insert")
def read_root(payload: Item, db: Session = Depends(get_db)):  
    try:
        if db.query(User).filter(User.email == payload.email).first():
            return JSONResponse(
                status_code=400,
                content=UserError(message="User already exists").model_dump()
            )
        
        db.add(User(name=payload.name, email=payload.email, password=payload.password))
        db.commit()
        return JSONResponse(status_code=200, content={"message": "User created successfully"})
    except Exception as e:
        db.rollback()
        print(e)
        return JSONResponse(
            status_code=500,
            content=UserError(message="Error creating user").model_dump()
        )

@app.get("/api/get", response_model=list[UserOut])
def read_root(db: Session = Depends(get_db)):
    users = db.query(User).all()
    return users

@app.delete("/api/delete")
def read_root(payload: UserDelete, db: Session = Depends(get_db)):
    print(payload)
    user = db.query(User).filter(
        User.name == payload.name,
        User.email == payload.email,
        User.password == payload.password
    ).first()

    # 2. Handle the case where no matching user is found
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # 3. Delete the persisted instance and commit
    db.delete(user)
    db.commit()
    return JSONResponse(status_code=200, content={"message": "User deleted successfully"})

@app.put("/api/update")
def read_root(payload: UserIn, db: Session = Depends(get_db)):
    stmt = (
            update(User)
            .where(User.email == payload.email)
            .values(name=payload.name, password=payload.password)
        )    
    db.execute(stmt)
    db.commit()
    return JSONResponse(status_code=200, content={"message": "User updated successfully"})

@app.post("/api/register")
def read_root(payload: Register, db: Session = Depends(get_db)):
    try:
        print(payload)
        db.add(Auth(name=payload.name, email=payload.email, password=payload.password))
        db.commit()
        return JSONResponse(status_code=200, content={"message": "User registered successfully"})
    except DBAPIError as e:
        print(e)
        return JSONResponse(status_code=500, content={"message": "Error registering user"})

@app.post("/api/login")
def read_root(payload: Login, db: Session = Depends(get_db)):
    try:
        if db.query(Auth).filter(Auth.email == payload.email, Auth.password == payload.password).first():
            request.session["user"] = payload.email
            return JSONResponse(status_code=200, content={"message": "User logged in successfully"})
        else:
            return JSONResponse(status_code=401, content={"message": "Invalid credentials"})
    except Exception as e:
        print(e)
        return JSONResponse(status_code=500, content={"message": "Error logging in user"})