# SignBridge-AI Study Guide

A study website for **SignBridge-AI**, our university project on **Continuous Sign Language Recognition (CSLR)** for one-handed Arabic Sign Language. I built it to revise the project properly before the exam and the project discussion, and to have everything in one place: the pipeline, the experiments, the results and the theory behind them.

**Live site:** https://morsyadham.github.io/signbridge-study-guide/

**Main project repo:** https://github.com/hamsaaboelghit/SignBridge-AI

## About the project

SignBridge-AI takes a selfie video of a person signing a full sentence and outputs the sequence of signs (glosses) in order. It is trained and evaluated on the **Isharah-Selfie** dataset under the signer-independent protocol, so the test signers are never seen during training.

The pipeline:

1. **Pose extraction** with MediaPipe Holistic (87 keypoints per frame)
2. **Shoulder normalisation**, so the features don't depend on where the person stands or how far the phone is (176 features per frame)
3. **Temporal Conv1D blocks** that pick up short motions and downsample the sequence by 4
4. **BiLSTM / Transformer** sequence model, trained with **CTC loss** (no frame-level labels needed)
5. **Decoding**: greedy CTC, blank penalty, model ensembles and a bigram language model with prefix beam search

| Model | Test WER (%) |
|---|---|
| Baseline BiLSTM | 70.77 |
| Transformer + augmentation | 52.96 |
| + blank penalty, ensemble and bigram LM (final) | **27.25** |
| Best model reported in the Isharah-Selfie paper (CorrNet+, RGB) | 40.10 |

## What's in the guide

- **Study guide**: the project in seven parts (dataset, preprocessing, model and CTC, training, metrics, decoding, comparison with the paper), with charts, worked examples, practice questions and likely discussion questions
- **Answers**: worked answers to every question, plus a full 55-mark practice exam
- **Glossary**: every term used in the project and in neural networks, with a short definition and how it applies to SignBridge-AI
- **PDF versions** of all three pages in [`pdf/`](pdf/), for studying offline

There is also a small interactive demo in Part 6 that shows how the blank penalty changes the CTC decoder's output and the WER.

## Built with

- Plain HTML, CSS and JavaScript (no framework)
- Charts drawn as inline SVG from the project's real results (`history.csv`, the evaluation reports and the gloss counts)
- PDFs printed from the same pages, so the website and the PDFs match

## Run locally

No build step is needed. Clone the repo and open `index.html`, or serve the folder:

```bash
git clone https://github.com/MorsyAdham/signbridge-study-guide.git
cd signbridge-study-guide
python -m http.server 8000
```

Then go to http://localhost:8000.

## Structure

```
index.html      study guide
answers.html    answer key and practice exam
glossary.html   terms and definitions
style.css       styles (screen and print)
app.js          scroll animations and the decoder demo
img/            pictures
fonts/          web fonts
pdf/            PDF versions
```

## Credits

- Numbers, figures and results come from the SignBridge-AI repository and its report.
- Dataset: Isharah-Selfie (Abul Hasanaath et al., 2026).
- Engravings of the manual alphabet: Wellcome Collection (V0016554, V0016550), CC BY 4.0, via Wikimedia Commons.
