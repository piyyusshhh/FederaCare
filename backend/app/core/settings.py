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

    model_config = SettingsConfigDict(
        env_file=".env",
        case_sensitive=False,
    )


settings = Settings()