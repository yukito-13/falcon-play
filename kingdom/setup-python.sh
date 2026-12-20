#!/bin/sh
# Run from kingdom before serving dist with an HTTP server.
set -eu
dest="$PWD/dist"
temp=$(mktemp -d)
trap 'rm -rf "$temp"' EXIT
cd "$temp"
archive=$(npm pack --silent @micropython/micropython-webassembly-pyscript@1.29.0-6)
tar -xzf "$archive" package/micropython.mjs package/micropython.wasm
cp package/micropython.* "$dest/"
