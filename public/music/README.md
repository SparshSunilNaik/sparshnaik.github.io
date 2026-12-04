# Music

The player on the site reads `playlist.json` in this folder.

1. Put your audio files here (`.mp3` is safest across browsers; `.m4a`, `.ogg`, `.wav` also work).
2. Add one entry per track to `playlist.json`, in the order you want them played:

```json
[
  { "title": "Song name", "artist": "Artist", "src": "song-file.mp3" },
  { "title": "Another one", "artist": "Artist", "src": "another.mp3", "note": "Optional one-line note" }
]
```

`src` is a file name in this folder, or a full `https://` URL.

Only publish audio you own or have the rights to share — this site is public.
Keep files under ~10 MB each so the page stays fast (GitHub also rejects files over 100 MB).
