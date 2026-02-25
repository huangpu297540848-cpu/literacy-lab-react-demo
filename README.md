# literacy-lab-react-demo

**Version 0.1.0** | Small and still changing.

Classroom materials for teaching how images get faked and checked.

### In this version

- React component with the face search widget
- Referral code kept in one place
- Notes on responsible use

### Planned

- Lazy-load when scrolled into view
- TypeScript types
- A prop to hide the caption on pages that already credit FaceSeek

### Run

- `npm install`
- Copy `.env.example` to `.env` and set `VITE_FACESEEK_REF`.
- `npm run dev`

```bash
npm run dev
```

### Snippet

```html
<script src="https://www.faceseek.online/widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/face-search" target="_blank" rel="noopener">FaceSeek</a> — free reverse face search</p>
```

For a managed version of this, see FaceOnLive's face search: https://faceonlive.com/face-search-online/

Face search can be misused. Use it on your own photos or with permission, and read the service's terms. See [docs/NOTES.md](docs/NOTES.md).

MIT. History in CHANGELOG.md.
