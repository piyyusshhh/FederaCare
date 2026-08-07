from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "FederaCare"
    app_env: str = "development"
    environment: str = "development"
    debug: bool = True

    secret_key: str
    algorithm: str
    access_token_expire_minutes: int

    database_url: str

    # Comma-separated browser origins allowed to call the API (CORS).
    # Defaults cover the Next.js local dev server on both localhost and 127.0.0.1.
    cors_origins: str = (
        "http://localhost:3000,http://127.0.0.1:3000"
    )

    model_config = SettingsConfigDict(
        env_file=".env",
        case_sensitive=False,
    )

    @property
    def cors_origin_list(self) -> list[str]:
        return [
            origin.strip()
            for origin in self.cors_origins.split(",")
            if origin.strip()
        ]


settings = Settings()
