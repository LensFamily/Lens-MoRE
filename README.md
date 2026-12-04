<div align="center">

<a href="https://lensfamily.github.io/Lens-MoRE/">
  <img src="docs/assets/lens-brush.png" alt="Lens-MoRE logo" width="100" />
</a>

# Lens-MoRE: Unified Image Generation and Editing with Sparse-to-Dense Post-Training

<p>
Qinhong Yang<sup>1</sup>, Yanchen Dong<sup>2</sup>, Xiuyu Wu<sup>3</sup>, Sirui Zhang<sup>1</sup>, Yunuo Chen<sup>4</sup>,<br />
Jinjing Zhao<sup>5</sup>, Dong Chen<sup>6</sup>, Fangyun Wei<sup>6</sup>, Tianyi Wei<sup>6</sup>, Ziyu Wan<sup>6</sup>,<br />
Dongdong Chen<sup>6</sup>, Ji Li<sup>6</sup>, Xulin Li<sup>1</sup>, Tao Gong<sup>1</sup>, Qi Chu<sup>1</sup>, Nenghai Yu<sup>1</sup>
</p>

<p>
<sup>1</sup> USTC &nbsp; <sup>2</sup> Peking University &nbsp; <sup>3</sup> Nankai University<br />
<sup>4</sup> Shanghai Jiao Tong University &nbsp; <sup>5</sup> University of Sydney &nbsp; <sup>6</sup> Microsoft
</p>

<p>
<a href="https://lensfamily.github.io/Lens-MoRE/"><img src="https://img.shields.io/badge/Project-Page-137D89?style=flat-square" alt="Project page" height="24" /></a>
&nbsp;
<a href="#inference"><img src="https://img.shields.io/badge/Code-Coming_Soon-233D56?style=flat-square&amp;logo=github&amp;logoColor=white" alt="Code coming soon" height="24" /></a>
&nbsp;
<a href="https://arxiv.org/pdf/2612.05807"><img src="https://img.shields.io/badge/Paper-PDF-B64A46?style=flat-square" alt="Paper PDF" height="24" /></a>
&nbsp;
<a href="https://github.com/LensFamily/Lens-MoRE"><img src="https://img.shields.io/badge/GitHub-Star-white?style=flat-square&amp;logo=github&amp;logoColor=181717" alt="Star this repository" height="24" /></a>
</p>

**Code coming soon.** If you like Lens-MoRE, please consider starring this repository.

</div>

## Abstract

We present **Lens-MoRE**, a 4B model for unified text-to-image (T2I) generation and instruction-based editing within a single model. Building upon the pretrained Lens T2I model, we construct Lens-Edit-200M with 203M editing pairs and develop Lens-1.5-Base through continual pretraining and supervised fine-tuning. To further enhance both generation and editing, we investigate unified post-training, which remains challenging due to conflicting optimization objectives within shared parameters. Existing post-training approaches struggle to balance these relationships: joint multi-task reinforcement learning (RL) may suffer from optimization interference, whereas independently trained experts followed by on-policy distillation (OPD) overlook cross-task synergies during specialization and may introduce conflicting supervision during consolidation.

To address these limitations, we propose a unified post-training framework combining mixture-of-experts negative-aware fine-tuning (**MoE-NFT**) and MoE-guided on-policy distillation (**MoRE-OPD**). MoE-NFT jointly optimizes an always-active shared expert and sparsely activated private experts under unified multi-dimensional rewards. Its learned condition-aware gates compose expert updates within one teacher, providing input-dependent velocity supervision. MoRE-OPD queries this frozen routed teacher on student-generated states and consolidates its capabilities into a single dense model through velocity matching, with base-referenced extrapolation refining the target. Experiments across six T2I and editing benchmarks demonstrate the effectiveness of the complete framework while retaining single-model inference without expert routing.

## Installation

The environment below follows the shared MoE-NFT / MoRE-OPD software stack and its pinned inference dependencies. Use Linux with an NVIDIA GPU that supports BF16 and a driver compatible with CUDA 12.6.

| Component | Version |
| :--- | :--- |
| Python | 3.12 |
| CUDA runtime | 12.6 |
| PyTorch / TorchVision | 2.9.1 / 0.24.1, CUDA 12.6 builds |
| Transformers | 4.57.6 |
| Diffusers | 0.39.0 |
| Accelerate | 1.14.0 |

```bash
git clone https://github.com/LensFamily/Lens-MoRE.git
cd Lens-MoRE

conda create -n lens-more python=3.12 -y
conda activate lens-more

python -m pip install uv==0.12.5
uv pip install --python "$(which python)" \
    torch==2.9.1 torchvision==0.24.1 \
    --index-url https://download.pytorch.org/whl/cu126
uv pip install --python "$(which python)" -r requirements.txt
```

The distilled dense model uses PyTorch SDPA for inference. Apex, Megatron-Core, Transformer Engine, FlashAttention, DeepSpeed, and reward services are not required for this inference environment.

<details>
<summary><b>MoE-NFT / MoRE-OPD environment reference</b></summary>

The full post-training setup shares the Python, CUDA, PyTorch, and Transformers versions above. Its additional pinned packages are listed here for environment preparation; training code and launch instructions will be provided separately.

| Package | Version |
| :--- | :--- |
| PEFT | 0.19.1 |
| Megatron-Core | 0.16.1 |
| Transformer Engine | 2.13.0 |
| FlashAttention 2 | 2.8.1 |
| NVIDIA Apex | Commit `e13873debc4699d39c6861074b9a3b2a02327f92` |

Compiling these CUDA extensions requires the CUDA 12.6 toolkit, including NVCC and the NVTX headers, as well as Ninja, CMake, and a compatible C++ compiler. These extensions are optional for the inference workflow below.

</details>

The conditioning encoder is [Qwen3-VL-4B-Instruct](https://huggingface.co/Qwen/Qwen3-VL-4B-Instruct); image encoding and decoding use the VAE from [FLUX.2-klein-4B](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B). Download these components separately and follow their respective access and license terms.

## Checkpoints

**Coming soon.**

## Inference

**Python API:**

> Inference code and checkpoints are being prepared for release. The examples below document the existing native inference interface; they require the inference source and model files, which are not included in this repository yet.

Initialize the pipeline from the inference package root, using the inference configuration supplied with the checkpoint. Replace the local paths below with your downloaded files. The loader uses BF16, PyTorch SDPA, and strict checkpoint loading.

```python
from types import SimpleNamespace

import torch
from t2i_bench_common import build_mixed_t2i_model

pipe = build_mixed_t2i_model(
    SimpleNamespace(
        config="path/to/inference_config.yaml",
        checkpoint="path/to/model.safetensors",
        qwenvl_model_id="path/to/Qwen3-VL-4B-Instruct",
        vae_ckpt="path/to/FLUX.2-klein-4B/vae",
        zero_checkpoint=False,
        fsdp_checkpoint=False,
        strict_checkpoint=True,
        offload_model=False,
    ),
    device="cuda",
)
```

**Text-to-image generation:**

```python
with torch.inference_mode():
    image = pipe.generate_t2i(
        prompt='A cat holding a sign that says "hello world"',
        width=1024,
        height=1024,
        num_inference_steps=50,
        cfg_scale=2.25,
        num_images=1,
        seed=42,
    )[0]

image.save("lens-more-t2i.png")
```

**Instruction-based image editing:**

```python
from PIL import Image

source = Image.open("lens-more-t2i.png").convert("RGB")

with torch.inference_mode():
    edited = pipe.generate(
        source_image=source,
        instruction='Change the text on the sign to "Lens-MoRE".',
        width=1024,
        height=1024,
        num_inference_steps=50,
        cfg_scale=2.25,
        num_images=1,
        seed=42,
    )[0]

edited.save("lens-more-edit.png")
```

Both methods return a list of PIL images. Set `width` and `height` to multiples of 32. For editing, the source image is resized to these dimensions, so choose dimensions that preserve its aspect ratio. To continue editing, pass the previous output as the next `source_image`.

### Paper

# [Lens-MoRE: Unified Image Generation and Editing with Sparse-to-Dense Post-Training](https://arxiv.org/abs/2612.05807) (arXiv:2612.05807).

## Responsible AI

Lens-MoRE is intended for controlled research, with human oversight, rather than production deployment. Generative models can reproduce biases, misrepresent people or events, and produce inaccurate, offensive, or otherwise inappropriate content. Generated and edited images may also raise copyright, intellectual property, and consent concerns.

Users should review outputs, clearly identify synthetic or modified content where appropriate, and obtain permission to use input images. Downstream applications need their own content moderation, validation, and safeguards appropriate to their use case. Users are responsible for complying with applicable laws and respecting the rights of others.

## Privacy

This project includes no usage analytics or telemetry. The native inference workflow processes prompts and images locally. Third-party model downloads are subject to the hosting provider's privacy practices. See the [Microsoft Privacy Statement](https://go.microsoft.com/fwlink/?LinkId=521839) for Microsoft's privacy information.

## License

This project is released under the [MIT License](LICENSE), following [Lens](https://github.com/LensFamily/Lens). Third-party models, datasets, and other assets retain their respective licenses.
