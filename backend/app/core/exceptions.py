class AppException(Exception):
    """
    Base application exception.
    """

    def __init__(
        self,
        message: str,
        status_code: int = 400,
    ):
        self.message = message
        self.status_code = status_code
        super().__init__(message)

class AlreadyExistsException(AppException):
    def __init__(self, message: str):
        super().__init__(message, status_code=409)


class NotFoundException(AppException):
    def __init__(self, message: str):
        super().__init__(message, status_code=404)


class UnauthorizedException(AppException):
    def __init__(self, message: str):
        super().__init__(message, status_code=401)


class ValidationException(AppException):
    def __init__(self, message: str):
        super().__init__(message, status_code=400)