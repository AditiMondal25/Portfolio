# InfiniteTalk Local Setup, CLI & Gradio Reference

Source repository: [github.com/MeiGen-AI/InfiniteTalk](https://github.com/MeiGen-AI/InfiniteTalk)

## 1. Environment & Dependencies (Linux + CUDA)

```bash
git clone https://github.com/MeiGen-AI/InfiniteTalk.git
cd InfiniteTalk

conda create -n multitalk python=3.10
conda activate multitalk

# Install PyTorch & xformers matching your CUDA version (example: CUDA 12.1)
pip install torch==2.4.1 torchvision==0.19.1 torchaudio==2.4.1 --index-url https://download.pytorch.org/whl/cu121
pip install -U xformers==0.0.28 --index-url https://download.pytorch.org/whl/cu121

# Build tools & Flash Attention
pip install misaki[en] ninja psutil packaging wheel
pip install flash-attn==2.7.4.post1

# Repo requirements & media tools
pip install -r requirements.txt
conda install -c conda-forge librosa ffmpeg
```

## 2. Download Model Weights

```bash
# Base Wan2.1 I2V 14B model
huggingface-cli download Wan-AI/Wan2.1-I2V-14B-480P --local-dir ./weights/Wan2.1-I2V-14B-480P

# Audio encoder
huggingface-cli download TencentGameMate/chinese-wav2vec2-base --local-dir ./weights/chinese-wav2vec2-base
huggingface-cli download TencentGameMate/chinese-wav2vec2-base model.safetensors --revision refs/pr/1 --local-dir ./weights/chinese-wav2vec2-base

# InfiniteTalk weights
huggingface-cli download MeiGen-AI/InfiniteTalk --local-dir ./weights/InfiniteTalk
```

Expected layout:
```text
weights/
├── Wan2.1-I2V-14B-480P/
├── chinese-wav2vec2-base/
└── InfiniteTalk/
    ├── single/
    │   └── infinitetalk.safetensors
    └── multi/
        └── infinitetalk.safetensors
```

## 3. Input JSON Schemas

### Single-Speaker (Image-to-Video or Video-to-Video)
Set `cond_video` to either a source image (`.png`/`.jpg`) or source video (`.mp4`):
```json
{
  "prompt": "A person talking naturally, high quality, clear face.",
  "cond_video": "examples/source_image.png",
  "cond_audio": "examples/target_audio.wav"
}
```

### Multi-Speaker (Conversation / Dual Audio)
Use `person1` and `person2` under `cond_audio`, paired with `weights/InfiniteTalk/multi/infinitetalk.safetensors`:
```json
{
  "prompt": "In a car, a man and a woman are having a conversation",
  "cond_video": "examples/multi/ref_img.png",
  "audio_type": "para",
  "cond_audio": {
    "person1": "examples/multi/1-man.wav",
    "person2": "examples/multi/1-woman.wav"
  }
}
```
- `"audio_type": "para"` — keeps speaker tracks in parallel streams (standard turn-taking dialogue).
- `"audio_type": "add"` — zero-pads and sums tracks into a combined mix.

## 4. CLI Flags & Optimization (`generate_infinitetalk.py`)

| Flag | Values / Notes |
| :--- | :--- |
| `--mode` | `streaming` (unlimited-length generation) or `clip` (short chunk) |
| `--size` | `infinitetalk-480` (480p, fits 24GB GPUs like RTX 4090) or `infinitetalk-720` |
| `--sample_steps` | Diffusion steps (commonly `40`; lower when using acceleration LoRAs) |
| `--motion_frame` | Motion context frames across chunks (commonly `9`) |
| `--sample_text_guide_scale` | Text guidance scale (default ~`5.0`; use `1.0` with FusionX LoRA) |
| `--sample_audio_guide_scale` | Audio guidance scale (typically `3.0`–`5.0`; use `2.0` with FusionX LoRA; higher = tighter lip-sync) |
| `--use_teacache` | Enables TeaCache acceleration (~2x–3x speedup) |
| `--lora_dir` | Path to LoRA weights (e.g., FusionX acceleration LoRA; watch for color shift past 1 min) |
| `--num_persistent_param_in_dit` | Set to `0` to offload DiT parameters and reduce VRAM usage |

## 5. Gradio Web UI (`app.py`)

Launch the interactive Gradio interface (example with multi-speaker weights and low-VRAM offloading):
```bash
python app.py \
  --ckpt_dir weights/Wan2.1-I2V-14B-480P \
  --wav2vec_dir weights/chinese-wav2vec2-base \
  --infinitetalk_dir weights/InfiniteTalk/multi/infinitetalk.safetensors \
  --num_persistent_param_in_dit 0 \
  --motion_frame 9
```
