#!/bin/bash
# Unlock the Pixabay sounds (their licence forbids sharing the raw files, and this repo is public). Key: PX_KEY, kept only in the owner's scheduled task.
# Without it, scripts/motion-audio.mjs swaps each px-* sound for a similar open-licence one, so a reel still renders.
cd "$(dirname "$0")/../assets/sfx/pixabay" && ls px-*.mp3 >/dev/null 2>&1 && { echo "sounds already there"; exit 0; }
[ -n "$PX_KEY" ] && openssl enc -d -aes-256-cbc -pbkdf2 -in pack.enc -pass env:PX_KEY 2>/dev/null | tar x 2>/dev/null; ls px-*.mp3 >/dev/null 2>&1 && echo "unlocked $(ls px-*.mp3 | wc -l) sounds" || echo "not unlocked: stand-in sounds will be used"
