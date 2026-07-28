from typing import Any


def success_response(
    message: str,
    data: Any = None,
):
    """
    Standard success response.
    """

    return {
        "success": True,
        "message": message,
        "data": data,
    }
