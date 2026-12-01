# InfiniteTalk Hosted Cloud APIs (macOS & Web Integration)

Use hosted inference endpoints when developing on macOS or integrating InfiniteTalk into a web backend without provisioning local CUDA GPUs.

## 1. Fal.ai

- **Image-to-Video endpoint:** `fal-ai/infinitetalk`
- **Video-to-Video endpoint:** `fal-ai/infinitetalk/video-to-video`

```typescript
import { fal } from "@fal-ai/client";

const result = await fal.subscribe("fal-ai/infinitetalk", {
  input: {
    image_url: "https://example.com/portrait.jpg",
    audio_url: "https://example.com/speech.mp3",
    prompt: "A professional woman speaking confidently to the camera.",
    resolution: "480p",
  },
  logs: true,
});
```

Common input fields:
- `image_url` *(string, required for I2V)*: Publicly accessible image URL.
- `video_url` *(string, required for V2V)*: Publicly accessible source video URL.
- `audio_url` *(string, required)*: Driving speech/singing audio URL (`.wav`/`.mp3`).
- `prompt` *(string, optional)*: Scene/expression guidance.
- `resolution` *(string, optional)*: `"480p"` or `"720p"`.
- `seed` *(integer, optional)*: Reproducibility seed.

## 2. Kie.ai (Async Task Queue)

Submit via `POST /v1/tasks` and poll `GET /v1/tasks/{id}` (or configure `callBackUrl`):

```json
{
  "model": "infinitetalk",
  "image": "https://example.com/image.jpg",
  "audio": "https://example.com/audio.mp3",
  "prompt": "A person speaking directly to the camera.",
  "resolution": "720p",
  "callBackUrl": "https://your-server.com/webhook"
}
```

## 3. Segmind

- **Endpoint:** `POST https://api.segmind.com/v1/infinite-talk`
- **Common fields:** `image`, `audio`, `prompt`, `resolution` (`"480p"` / `"720p"`), `fps` (default ~`25`), `seed`.
