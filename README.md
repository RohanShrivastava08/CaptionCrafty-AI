<h1 align="center">CaptionCrafty AI</h1>

<p align="center">Create platform-specific social captions and blog content with a guided generative AI workflow.</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-111827?style=flat-square&amp;logo=nextdotjs&amp;logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&amp;logo=typescript&amp;logoColor=white" />
  <img alt="Gemini" src="https://img.shields.io/badge/Gemini-4285F4?style=flat-square&amp;logo=googlegemini&amp;logoColor=white" />
  <img alt="Genkit" src="https://img.shields.io/badge/Genkit-475569?style=flat-square&amp;logo=firebase&amp;logoColor=white" />
</p>

<p align="center">
  <a href="https://caption-crafty-ai.vercel.app/">Live demo</a> · <a href="#getting-started">Getting started</a> · <a href="https://github.com/RohanShrivastava08/CaptionCrafty-AI/issues">Report an issue</a>
</p>

![CaptionCrafty AI application preview](https://github.com/user-attachments/assets/7eed315e-a2d5-47a3-b7c4-6e2054bc9a26)

## Overview

CaptionCrafty helps creators and marketers draft written content from a topic or media input. It combines configurable content options with Genkit flows and a responsive Next.js interface.

## Key features

- Caption generation for Instagram, LinkedIn, X and YouTube, plus blog content.
- Text and media input for contextual writing.
- Platform, tone/style and optional theme controls.
- Generation and content refinement flows with structured outputs.
- Responsive interface with light and dark theme support.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Application | Next.js 15 · React 18 · TypeScript |
| UI | Tailwind CSS · shadcn/ui · next-themes |
| AI | Genkit · Google Gemini |
| Validation | Zod |

## Architecture

```text
Topic or media → content preferences → generation flow → draft → review and refinement
```

## Getting started

### 1. Clone and install

Use a compatible Node.js version (Node.js 22.12+ recommended) and npm. The repository includes a package lockfile.

```bash
git clone https://github.com/RohanShrivastava08/CaptionCrafty-AI.git
cd CaptionCrafty-AI
npm ci
```

### 2. Configure the application

Create `.env.local` in the repository root:

```dotenv
GOOGLE_API_KEY=your_google_ai_api_key
```

Obtain a Google AI API key and keep it on the server. The configured model is Gemini 3.8 Flash; if it is unavailable, review `src/ai/genkit.ts` and select a supported model.

### 3. Start the development server

```bash
npm run dev
```

Open `http://localhost:9002` (or the URL printed by the development server).

Optional: run the Genkit developer UI in a separate terminal using `npm run genkit:dev` or `npm run genkit:watch`.

## Usage

1. Enter a topic or select media using the uploader.
2. Choose the platform and available content preferences.
3. Generate a draft, review the result, and refine or reuse it as needed.

## Project structure

```text
src/app/                            # App Router and global styles
src/components/caption-generator.tsx # Input and generation UI
src/components/caption-card.tsx      # Result display
src/components/file-uploader.tsx     # Media input
src/ai/flows/generate-caption.ts     # Content generation
src/ai/flows/tune-caption.ts         # Refinement flow
src/ai/genkit.ts                     # Gemini configuration
docs/                               # Project blueprint
```

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | `next dev --turbopack -p 9002` |
| `npm run genkit:dev` | `genkit start -- tsx src/ai/dev.ts` |
| `npm run genkit:watch` | `genkit start -- tsx --watch src/ai/dev.ts` |
| `npm run build` | `next build` |
| `npm run start` | `next start` |
| `npm run lint` | `next lint` |
| `npm run typecheck` | `tsc --noEmit` |

## Additional screenshots

<details>
<summary>View 6 additional project screenshots</summary>

![CaptionCrafty AI screenshot 2](https://github.com/user-attachments/assets/378b80b7-24f0-4d28-ac24-aed597229039)

![CaptionCrafty AI screenshot 3](https://github.com/user-attachments/assets/d0368a08-d672-4d1a-86ba-f783f0788dc6)

![CaptionCrafty AI screenshot 4](https://github.com/user-attachments/assets/83f7305b-130f-4c7d-b143-ab5734fb0fa3)

![CaptionCrafty AI screenshot 5](https://github.com/user-attachments/assets/8c883b55-d12d-47a1-860b-fd517a06613e)

![CaptionCrafty AI screenshot 6](https://github.com/user-attachments/assets/efad9219-9875-4d5d-817b-a50f23b6c00a)

![CaptionCrafty AI screenshot 7](https://github.com/user-attachments/assets/3bb5a698-53c2-4044-bb13-96c04d9cd24c)

</details>

## Notes and limitations

If Gemini 3.8 Flash reports a service-unavailable error, the application makes one attempt with Gemini 3.5 Flash-Lite. Availability and quota still depend on the provider.

Generated text can be inaccurate or unsuitable for publication. Review it before posting. Media support and request size depend on the configured model and application validation. Do not upload private material unless you are comfortable sending it to the AI provider.

## Contributing

Issues and pull requests with a clear description are welcome. For larger changes, please discuss the proposal first.

## Author

**Rohan Shrivastava** · [GitHub](https://github.com/RohanShrivastava08) · [Portfolio](https://minimal-portfolio-ten-chi.vercel.app/) · [Peerlist](https://peerlist.io/rohansh08)
