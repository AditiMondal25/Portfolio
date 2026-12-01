---
name: infinitetalk
description: >-
  Generate unlimited-length, audio-driven talking videos and sparse-frame video
  dubbing using MeiGen-AI/InfiniteTalk. Use when the user asks to set up,
  configure, or run InfiniteTalk locally (generate_infinitetalk.py or Gradio
  app.py), prepare single- or multi-speaker input JSON payloads, optimize low-VRAM
  inference, or integrate hosted InfiniteTalk APIs (fal.ai, kie.ai, Segmind)
  from macOS or web applications.
---

# InfiniteTalk (`MeiGen-AI/InfiniteTalk`)

Audio-driven sparse-frame video dubbing and unlimited-length talking video generation built on Wan2.1-I2V-14B. Supports both **Image-to-Video** (animating a portrait) and **Video-to-Video** (dubbing an existing video while preserving identity, posture, and background).

> **Platform note:** Local inference requires an NVIDIA CUDA GPU (`torch` CUDA, `xformers`, `flash-attn`). On macOS or CPU-only machines, use a remote Linux/CUDA host or the hosted APIs in [cloud-apis.md](./references/cloud-apis.md).

## Choose a Workflow

| Goal | Workflow | Reference |
| :--- | :--- | :--- |
| Batch / scripted GPU generation | Local CLI (`generate_infinitetalk.py`) | [local-inference.md](./references/local-inference.md) |
| Interactive local demo / multi-speaker UI | Gradio Web UI (`app.py`) | [local-inference.md](./references/local-inference.md) |
| Run from macOS or integrate into a web app | Hosted API (`fal.ai`, `kie.ai`, `segmind`) | [cloud-apis.md](./references/cloud-apis.md) |

## Quick Start: Local CLI (CUDA GPU)

1. Prepare an input JSON (single-speaker example):
   ```json
   {
     "prompt": "A person talking naturally, high quality, clear face.",
     "cond_video": "examples/source_image.png",
     "cond_audio": "examples/target_audio.wav"
   }
   ```
   *(For multi-speaker inputs, map `"person1"` / `"person2"` inside `"cond_audio"` with `"audio_type": "para"` or `"add"`.)*

2. Run streaming inference at 480p:
   ```bash
   python generate_infinitetalk.py \
     --ckpt_dir weights/Wan2.1-I2V-14B-480P \
     --wav2vec_dir weights/chinese-wav2vec2-base \
     --infinitetalk_dir weights/InfiniteTalk/single/infinitetalk.safetensors \
     --input_json examples/single_example_image.json \
     --size infinitetalk-480 \
     --sample_steps 40 \
     --mode streaming \
     --motion_frame 9 \
     --save_file infinitetalk_res
   ```

3. Verify the output video file (`infinitetalk_res.mp4`) was written and check lip-sync / frame continuity before scaling to 720p (`--size infinitetalk-720`).

## Quick Start: Hosted API (macOS / Web Apps)

Use `@fal-ai/client` (`fal-ai/infinitetalk` for Image-to-Video or `fal-ai/infinitetalk/video-to-video` for Video-to-Video) when running without a local CUDA GPU. See [cloud-apis.md](./references/cloud-apis.md) for payload schemas and alternative providers (`kie.ai`, `segmind`).
