"""
start_deployment.py
Orchestrates deployment of the Hospital Risk & Claim Intelligence Platform:
1. Launches FastAPI/Uvicorn server on http://127.0.0.1:8000
2. Verifies local health check
3. Launches Cloudflare Tunnel (cloudflared.exe) to expose the app globally
4. Extracts and records the public HTTPS URL in deployment_url.txt
"""

import os
import sys
import time
import re
import urllib.request
import subprocess
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
URL_FILE = BASE_DIR / "deployment_url.txt"
LOG_FILE = BASE_DIR / "deployment.log"
CLOUDFLARED_BIN = BASE_DIR / "cloudflared.exe"

def main():
    print("[DEPLOY] Starting Hospital Risk & Claim Intelligence Platform Deployment...")
    with open(LOG_FILE, "w", encoding="utf-8") as log:
        log.write(f"[DEPLOY] Initiated at {time.strftime('%Y-%m-%d %H:%M:%S')}\n")

    # 1. Start Uvicorn process
    print("[DEPLOY] Launching Uvicorn ASGI server on http://127.0.0.1:8000...")
    uvicorn_cmd = [sys.executable, "-m", "uvicorn", "api.main:app", "--host", "127.0.0.1", "--port", "8000", "--log-level", "info"]
    uvicorn_proc = subprocess.Popen(
        uvicorn_cmd,
        cwd=str(BASE_DIR),
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        bufsize=1
    )

    # 2. Wait for FastAPI health check
    health_url = "http://127.0.0.1:8000/api/health"
    server_ready = False
    for i in range(25):
        time.sleep(1)
        try:
            with urllib.request.urlopen(health_url, timeout=2) as resp:
                if resp.status == 200:
                    server_ready = True
                    print("[DEPLOY] Local FastAPI server is online and healthy!")
                    break
        except Exception:
            pass

    if not server_ready:
        print("[DEPLOY ERROR] FastAPI server failed to respond within 25 seconds.")
        uvicorn_proc.terminate()
        sys.exit(1)

    # 3. Launch Cloudflare Tunnel
    if not CLOUDFLARED_BIN.exists():
        print(f"[DEPLOY ERROR] cloudflared binary not found at {CLOUDFLARED_BIN}")
        sys.exit(1)

    print("[DEPLOY] Establishing Cloudflare Secure Public Edge Tunnel...")
    cf_cmd = [str(CLOUDFLARED_BIN), "tunnel", "--url", "http://127.0.0.1:8000"]
    cf_proc = subprocess.Popen(
        cf_cmd,
        cwd=str(BASE_DIR),
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        bufsize=1
    )

    # 4. Extract public trycloudflare.com URL
    public_url = None
    url_pattern = re.compile(r"https://[a-zA-Z0-9-]+\.trycloudflare\.com")

    for line in cf_proc.stdout:
        with open(LOG_FILE, "a", encoding="utf-8") as log:
            log.write(line)
        match = url_pattern.search(line)
        if match:
            public_url = match.group(0)
            print("=" * 72)
            print(f"  GLOBAL PUBLIC DEPLOYMENT URL: {public_url}")
            print(f"  INTERACTIVE DASHBOARD:        {public_url}/")
            print(f"  OPENAPI DOCUMENTATION:        {public_url}/docs")
            print("=" * 72)
            with open(URL_FILE, "w", encoding="utf-8") as f:
                f.write(public_url.strip())
            break

    # Keep both processes running
    try:
        while True:
            time.sleep(2)
            if uvicorn_proc.poll() is not None:
                print("[DEPLOY ERROR] Uvicorn process terminated unexpectedly.")
                break
            if cf_proc.poll() is not None:
                print("[DEPLOY ERROR] Cloudflared process terminated unexpectedly.")
                break
    except KeyboardInterrupt:
        print("[DEPLOY] Shutting down deployment processes...")
    finally:
        uvicorn_proc.terminate()
        cf_proc.terminate()

if __name__ == "__main__":
    main()
