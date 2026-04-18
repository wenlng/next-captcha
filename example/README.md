# node-captcha Example Project

This is an example HTTP server project demonstrating the use of the node-captcha library.


## Download the font file
The font file size exceeds the limit. Please download the required fonts from https://github.com/wenlng/go-captcha-resources/tree/master/sourcedata/fonts and move them to `assets/fonts/` directory.

## Running the Project

1. First, compile the node-captcha library:
```bash
   cd ../node-captcha
   npm install
   npm run build
```

2. Install dependencies for the example project (this will automatically install node-captcha and all its dependencies, including @napi-rs/canvas):
```bash
   cd ../example
   npm install
# Or use pnpm
pnpm install
```

3. Start the server:
```bash
   npm start
```

4. Open http://localhost:3001 in your browser.

## API Endpoints

### Click Captcha
- `POST /api/captcha/click/generate` - Generate click-to-verify captcha
- `POST /api/captcha/click/verify` - Verify click-to-verify captcha

### Slide Captcha
- `POST /api/captcha/slide/generate` - Generate slide captcha
- `POST /api/captcha/slide/verify` - Verify slide captcha

### Rotate Captcha
- `POST /api/captcha/rotate/generate` - Generate rotate captcha
- `POST /api/captcha/rotate/verify` - Verify rotate captcha

## Notes

- This example uses in-memory storage for captcha data; for production applications, a persistent store like Redis should be used.
- Captchas are valid for 5 minutes.
- The images in this example are programmatically generated; real-world applications should use actual background images and puzzle piece resources.
- This example uses @napi-rs/canvas as the Canvas implementation (automatically installed via node-captcha dependencies, no separate installation required).