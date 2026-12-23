# AI Tools

A curated collection of AI tools organized by capability, including productivity assistants, enterprise search, development, analytics, speech, customer experience, vision, and document intelligence.

## Sample application

This repository includes a Node.js and Express web application that creates and queries an Azure AI Search index.

### Prerequisites

- Node.js 22 or later
- An Azure account
- An Azure AI Search service
- An Azure AI Search admin API key

### Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment template:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell, use:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Update `.env` with the endpoint and admin API key for your Azure AI Search service.

4. Create the index and upload the sample documents:

   ```bash
   npm run setup
   ```

5. Start the application:

   ```bash
   npm start
   ```

6. Open `http://localhost:3000`.

### Azure resources

In the Azure portal:

1. Create an **Azure AI Search** resource.
2. Copy the endpoint from the resource overview.
3. Open **Keys** and copy an admin API key.
4. Add both values to `.env`.

### API

The application exposes:

```text
GET /api/search?q=<text>&category=<category>
```

Example:

```text
http://localhost:3000/api/search?q=developer
```

## Productivity Assistants

| Tool | Description |
| --- | --- |
| Claude Desktop | Conversational AI that helps with writing, brainstorming, and knowledge tasks safely. |
| Amazon Q | Generative AI assistant for enterprise knowledge, code, and AWS ecosystem tasks. |
| Google Gemini for Workspace | AI assistance for Google Workspace and cloud development, including code, documents, and workflows. |
| Microsoft Copilot | Embedded AI that enhances Microsoft 365 apps for drafting, summarizing, and workflow automation. |

## Workplace and Knowledge Search

| Tool | Description |
| --- | --- |
| Azure AI Search | Indexes and retrieves enterprise content using semantic ranking and vector search. |
| Amazon Kendra | Provides intelligent search across enterprise content sources with connectors and relevance tuning. |
| Vertex AI Search | Provides AI-powered search and retrieval-augmented generation over enterprise content with connectors and generative answers. |

## Coding and Developer Tools

| Tool | Description |
| --- | --- |
| Claude Code | Agentic coding tool that runs in a terminal and helps turn ideas into code more quickly. |
| Windsurf | Next-generation AI coding assistant and AI-powered IDE for writing, understanding, refactoring, and maintaining codebases using deep code comprehension and agentic workflows. |
| Gemini Code Assist / Antigravity / CLI | AI-powered assistance for development teams to build, deploy, and operate applications. |
| GitHub Copilot | AI pair programmer that suggests code, completes functions, and explains code in IDEs such as VS Code and JetBrains. |

## Data and Analytics Intelligence

| Tool | Description |
| --- | --- |
| Amazon SageMaker | Managed machine learning platform for building, training, and deploying models end to end. |
| Microsoft Fabric | Unified data and analytics platform for lakehouse workloads, business intelligence, and real-time analytics. |

## Speech, Language, and Translation

| Tool | Description |
| --- | --- |
| Cloud Speech API | Automatic speech recognition for real-time and batch transcription with domain adaptation. |
| Amazon Transcribe | Automatic speech recognition for transcripts and call analytics. |
| Sanas AI | Real-time speech accent equalization and clarity for global customer interactions. Already procured for project-specific needs. |
| Amazon Polly | Natural-sounding speech synthesis in multiple languages and voices. |
| Cloud Text-to-Speech API | Neural text-to-speech with voice selection and SSML controls. |
| Azure AI Translator | Real-time and batch machine translation with custom glossaries. |
| Azure AI Content Safety | Detects and filters harmful or unsafe content across text and images to protect users and applications. |
| Amazon Translate | Neural machine translation with custom terminology and batch workflows. |

## Customer Experience and Personalization

| Tool | Description |
| --- | --- |
| Amazon Personalize | Provides real-time personalized recommendations for products, content, and campaigns. |
| Geocoding API | Converts addresses into geographic coordinates and vice versa. |
| Amazon Lex | Builds chatbots and interactive voice response systems using automatic speech recognition and natural language understanding, integrated with AWS services. |
| Recommendations AI | Uses machine learning to deliver product and content recommendations at scale for retail and media. |

## Vision, Image, and Media Intelligence

| Tool | Description |
| --- | --- |
| Amazon Rekognition | Analyzes images and videos for labels, faces, moderation, and text detection. |
| Vertex AI Vision | Provides managed pipelines for image and video analytics with prebuilt models and tools. |
| Google Cloud Vision API | Performs image analysis, including labels, optical character recognition, landmarks, and moderation. |
| Azure AI Vision | Provides computer vision capabilities that enable applications to analyze images, read text, and detect faces using prebuilt image tagging. |

## Document Intelligence and OCR

| Tool | Description |
| --- | --- |
| Azure AI Document Intelligence | Extracts, classifies, and structures data from forms, invoices, identification documents, and other documents. |
| Amazon Extract | Extracts structured data from scanned documents, forms, and tables. |
| Cloud Document AI API | Reads, parses, and extracts data from documents at scale. |
