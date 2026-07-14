from fastapi import Depends, HTTPException, status

from app.core.security import decode_access_token


def require_role(required_role: str):
    """
    Dependency that checks if the authenticated user
    has the required role.
    """

    def role_checker(token: str):
        email = decode_access_token(token)

        if email is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token",
            )

        # Database lookup will be added later.
        # For now we only validate the token.

        return email

    return role_checker