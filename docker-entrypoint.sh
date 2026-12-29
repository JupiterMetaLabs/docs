#!/bin/sh
set -e

# Never write secrets into /app/build: every visitor can download those files.

# Hand over to the original command (serve)
exec "$@"
