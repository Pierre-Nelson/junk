# backend/auth.py  (COMPLETE REPLACEMENT)
from __future__ import annotations
from functools import wraps
from typing import Any, Callable, Awaitable, Dict, Optional

# IMPORTANT: use Quart, not Flask
from quart import Blueprint, request, jsonify, current_app

# This constant must exist in your config module.
# If your project keeps it elsewhere, update this import line.
from config import CONFIG_AUTH_CLIENT

bp_auth = Blueprint("auth", __name__)

# -------------------------------
# Bearer-token decorator (Entra)
# -------------------------------

class _MissingToken(Exception): ...
class _InvalidToken(Exception): ...

def _get_bearer_token() -> str:
    auth = request.headers.get("Authorization") or ""
    if not auth.startswith("Bearer "):
        raise _MissingToken("Authorization header missing or not Bearer")
    return auth.split(" ", 1)[1].strip()

def authenticated(fn: Callable[..., Awaitable]):
    """Validate Authorization: Bearer <token> using AuthenticationHelper in app.config,
    injects auth_claims into the wrapped route. Returns 401 JSON on auth failures."""
    @wraps(fn)
    async def wrapper(*args, **kwargs):
        try:
            token = _get_bearer_token()

            # Pull your AuthenticationHelper placed in app config during startup
            auth_helper = current_app.config.get(CONFIG_AUTH_CLIENT)
            if not auth_helper:
                # Server misconfigured (not a caller problem) -> 500
                return jsonify({"error": "server not configured: auth helper missing"}), 500

            # Support either validate_bearer_token(...) or validate(...)
            validate = getattr(auth_helper, "validate_bearer_token", None) or getattr(auth_helper, "validate", None)
            if validate is None:
                return jsonify({"error": "server not configured: no validator on auth helper"}), 500

            claims = validate(token)
            if hasattr(claims, "__await__"):
                claims = await claims  # support async validators
            if not isinstance(claims, dict):
                raise _InvalidToken("claims not a dict")

            kwargs["auth_claims"] = claims
            return await fn(*args, **kwargs)

        except _MissingToken as e:
            return jsonify({"error": f"unauthorized: {e}"}), 401
        except _InvalidToken as e:
            return jsonify({"error": f"unauthorized: invalid token ({e})"}), 401
        except Exception as e:
            # Any other validation error -> 401 (caller problem)
            return jsonify({"error": f"unauthorized: {e}"}), 401
    return wrapper

# Legacy alias for older routes that still use @authenticated_path
def authenticated_path(fn: Callable[..., Awaitable]):
    return authenticated(fn)

# -------------------------------
# Diagnostics / helpers
# -------------------------------

@bp_auth.route("/auth/diag", methods=["GET"])
async def auth_diag():
    """Unprotected: shows whether the server has the auth helper wired up.
    Returns 200 with a tiny status payload; does NOT reveal secrets."""
    cfg_present = CONFIG_AUTH_CLIENT in current_app.config
    helper_cls = type(current_app.config.get(CONFIG_AUTH_CLIENT)).__name__ if cfg_present else None
    return jsonify({
        "ok": True,
        "auth_helper_configured": cfg_present,
        "auth_helper_class": helper_cls,
    })

@bp_auth.route("/auth/ping", methods=["GET"])
@authenticated
async def auth_ping(auth_claims: Dict[str, Any]):
    """Protected: proves that auth works and shows a few non-sensitive claims."""
    return jsonify({
        "ok": True,
        "sub": auth_claims.get("sub"),
        "aud": auth_claims.get("aud"),
        "scp": auth_claims.get("scp"),
        "roles": auth_claims.get("roles"),
        "tid": auth_claims.get("tid"),
    })
