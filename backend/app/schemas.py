
from pydantic import BaseModel, Field, ConfigDict


# Data received during signup
class UserCreate(BaseModel):
    full_name: str
    email: str
    password: str = Field(min_length=8)


# Data received during login
class UserLogin(BaseModel):
    email: str
    password: str


# Data returned to the frontend
class UserResponse(BaseModel):
    id: int
    full_name: str
    email: str

    model_config = ConfigDict(from_attributes=True)
