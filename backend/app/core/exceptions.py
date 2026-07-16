class AppException(Exception):
    """
    Base application exception.
    """

    def __init__(
        self,
        message: str,
    ):
        self.message = message
        super().__init__(message)


class AlreadyExistsException(AppException):
    """Raised when a resource already exists."""


class NotFoundException(AppException):
    """Raised when a resource is not found."""


class UnauthorizedException(AppException):
    """Raised when authentication fails."""


class ValidationException(AppException):
    """Raised when validation fails."""