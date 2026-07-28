from app.core.settings import settings

print("=" * 50)
print("FederaCare Configuration Test")
print("=" * 50)

print(f"App Name       : {settings.app_name}")
print(f"Environment    : {settings.app_env}")
print(f"Debug Mode     : {settings.debug}")
print(f"Database URL   : {settings.database_url}")
print(f"JWT Algorithm  : {settings.algorithm}")

print("=" * 50)
print("Configuration Loaded Successfully ✅")
print("=" * 50)
