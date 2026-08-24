import "./globals.css";
import type { ReactNode } from "react";
import { SITE_ORIGIN } from "../lib/site";

export const metadata = {
  "metadataBase": new URL(SITE_ORIGIN || "http://localhost:3000"),
  "title": "Memories.ai — AI Video Analysis & Visual Memory Platform",
  "description": "Memories.ai is an AI video intelligence platform for large-scale search, summarization, and multimodal understanding. Build faster workflows with contextual memory, timeline insights, and enterprise-ready video automation.",
  "alternates": {
    "canonical": "/"
  },
  "openGraph": {
    "title": "Memories.ai — AI Video Analysis & Visual Memory Platform",
    "description": "Memories.ai is an AI video intelligence platform for large-scale search, summarization, and multimodal understanding. Build faster workflows with contextual memory, timeline insights, and enterprise-ready video automation.",
    "type": "website",
    "images": [
      "https://cdn.prod.website-files.com/6a26a66c0461307a4feed480/6a4bf1c8f79ac056f4b6214f_OG%20Image.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Memories.ai — AI Video Analysis & Visual Memory Platform",
    "description": "Memories.ai is an AI video intelligence platform for large-scale search, summarization, and multimodal understanding. Build faster workflows with contextual memory, timeline insights, and enterprise-ready video automation.",
    "site": "@memories_ai",
    "creator": "@memories_ai"
  },
  "icons": {
    "icon": [
      {
        "url": "/assets/cloned/images/902f7da754c4.png",
        "type": "image/png",
        "sizes": "32x32",
        "media": "(prefers-color-scheme: light)"
      },
      {
        "url": "/assets/cloned/images/9b00251cfda6.png",
        "type": "image/png",
        "sizes": "32x32",
        "media": "(prefers-color-scheme: dark)"
      },
      {
        "url": "/assets/cloned/images/905108173b80.png",
        "type": "image/png",
        "sizes": "48x48"
      },
      {
        "url": "/assets/cloned/images/ae3b0795b805.jpg",
        "type": "image/png",
        "sizes": "192x192"
      },
      {
        "url": "/assets/cloned/images/3b0a2b465f10.jpg",
        "type": "image/png",
        "sizes": "512x512"
      }
    ],
    "apple": [
      {
        "url": "/assets/cloned/images/a368f119768b.jpg",
        "sizes": "180x180"
      }
    ]
  }
};
export const viewport = {
  "width": "device-width",
  "initialScale": 1
};


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={"en"}>
      <head>
        <script
          key="ditto-json-ld-0"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: ["{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"", "/#website\",\n      \"url\": \"", "/\",\n      \"name\": \"Memories.ai\",\n      \"alternateName\": \"Memories.ai - AI Video Analysis Platform\",\n      \"description\": \"AI video analysis platform powered by the Large Visual Memory Model (LVMM). Analyze, search, and understand video content at scale.\",\n      \"inLanguage\": \"en\",\n      \"publisher\": {\n        \"@id\": \"", "/#organization\"\n      }\n    },\n    {\n      \"@type\": \"Organization\",\n      \"@id\": \"", "/#organization\",\n      \"name\": \"Memories.ai\",\n      \"alternateName\": \"Memories AI\",\n      \"url\": \"", "/\",\n      \"logo\": {\n        \"@type\": \"ImageObject\",\n        \"url\": \"https://cdn.prod.website-files.com/6a26a66c0461307a4feed480/6a29473b61d39d62bcf807bb_Logotype.svg\",\n        \"width\": 512,\n        \"height\": 512\n      },\n      \"image\": \"https://resource.memories.ai/public/twitter-card.png\",\n      \"description\": \"Memories.ai develops the Large Visual Memory Model (LVMM) — AI infrastructure for persistent, structured, searchable visual memory. Enterprise video intelligence for security, media, manufacturing, and device OEMs.\",\n      \"slogan\": \"The multimodal memory infrastructure for AI\",\n      \"foundingDate\": \"2023\",\n      \"areaServed\": \"Worldwide\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/company/memoriesai/\",\n        \"https://x.com/memories_ai\",\n        \"https://www.youtube.com/@memories_dot_ai\",\n        \"https://www.tiktok.com/@memories_dot_ai\",\n        \"https://www.instagram.com/memories_dot_ai\",\n        \"https://discord.gg/dAqjfdJaQz\",\n        \"https://www.producthunt.com/products/memories-ai\",\n        \"https://github.com/Memories-ai-labs\"\n      ],\n      \"contactPoint\": [\n        {\n          \"@type\": \"ContactPoint\",\n          \"contactType\": \"sales\",\n          \"email\": \"sales@memories.ai\",\n          \"url\": \"", "/contact-sales\",\n          \"availableLanguage\": \"en\"\n        }\n      ],\n      \"knowsAbout\": [\n        \"AI Video Analysis\",\n        \"Large Visual Memory Model\",\n        \"Multimodal AI\",\n        \"Video Understanding\",\n        \"Scene Detection\",\n        \"Video OCR\",\n        \"Computer Vision\",\n        \"Video Intelligence\"\n      ]\n    },\n    {\n      \"@type\": \"SoftwareApplication\",\n      \"@id\": \"", "/#software\",\n      \"name\": \"Memories.ai\",\n      \"applicationCategory\": \"BusinessApplication\",\n      \"applicationSubCategory\": \"AI Video Analysis\",\n      \"operatingSystem\": \"Web\",\n      \"url\": \"", "/\",\n      \"description\": \"AI-powered video analysis platform. Extract transcripts, summaries, key moments, and structured insights from any video. Supports YouTube, TikTok, Instagram, and 15+ platforms.\",\n      \"offers\": {\n        \"@type\": \"Offer\",\n        \"price\": \"0\",\n        \"priceCurrency\": \"USD\",\n        \"description\": \"Free tier available\"\n      },\n      \"featureList\": [\n        \"AI Video Analysis\",\n        \"Video Transcription\",\n        \"Video Summarization\",\n        \"Key Moment Detection\",\n        \"Cross-Platform Support (15+ platforms)\",\n        \"Natural Language Video Search\",\n        \"Real-Time Threat Detection\",\n        \"Human Re-Identification\",\n        \"Enterprise API\"\n      ],\n      \"screenshot\": \"https://resource.memories.ai/public/twitter-card.png\",\n      \"provider\": {\n        \"@id\": \"", "/#organization\"\n      }\n    },\n    {\n      \"@type\": \"FAQPage\",\n      \"@id\": \"", "/#faq\",\n      \"mainEntity\": [\n        {\n          \"@type\": \"Question\",\n          \"name\": \"What is AI video analysis and how does Memories.ai do it?\",\n          \"acceptedAnswer\": {\n            \"@type\": \"Answer\",\n            \"text\": \"AI video analysis uses machine learning to automatically interpret video content — identifying objects, understanding context, extracting speech, and detecting key moments. Memories.ai goes beyond single-clip analysis with its Large Visual Memory Model (LVMM), which maintains persistent context across videos for cross-video search, pattern recognition, and long-term visual memory.\"\n          }\n        },\n        {\n          \"@type\": \"Question\",\n          \"name\": \"Is Memories.ai free to use?\",\n          \"acceptedAnswer\": {\n            \"@type\": \"Answer\",\n            \"text\": \"Yes, basic video analysis is free with no signup required. For higher volume, team collaboration, and enterprise API access, paid plans are available.\"\n          }\n        },\n        {\n          \"@type\": \"Question\",\n          \"name\": \"How is Memories.ai different from ChatGPT or Gemini for video?\",\n          \"acceptedAnswer\": {\n            \"@type\": \"Answer\",\n            \"text\": \"ChatGPT and Gemini have limited video context windows. Memories.ai is purpose-built for video analysis with unlimited video context, powered by the Large Visual Memory Model (LVMM). Independent benchmarks show Memories.ai outperforms both Gemini and ChatGPT on video understanding tasks.\"\n          }\n        },\n        {\n          \"@type\": \"Question\",\n          \"name\": \"What enterprise use cases does Memories.ai support?\",\n          \"acceptedAnswer\": {\n            \"@type\": \"Answer\",\n            \"text\": \"Enterprise use cases include real-time security threat detection, human re-identification across cameras, slip and fall detection, customer service monitoring, sports video analysis, and content intelligence at scale. Memories.ai is trusted by Qualcomm and Samsung for production-grade video intelligence.\"\n          }\n        },\n        {\n          \"@type\": \"Question\",\n          \"name\": \"What is the Large Visual Memory Model (LVMM)?\",\n          \"acceptedAnswer\": {\n            \"@type\": \"Answer\",\n            \"text\": \"LVMM is Memories.ai's core technology — a visual memory architecture that gives AI persistent, structured, searchable memory across video content. Unlike frame-by-frame analysis, LVMM maintains long-term context, enabling cross-video search, temporal pattern recognition, and accumulated visual understanding over time.\"\n          }\n        }\n      ]\n    }\n  ]\n}"].join(SITE_ORIGIN) }}
        />
        <script
          key="ditto-json-ld-1"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: ["[{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"@id\":\"", "/#organization\",\"name\":\"Memories.ai\",\"url\":\"", "\",\"logo\":{\"@type\":\"ImageObject\",\"url\":\"", "/images/logo.svg\",\"width\":512,\"height\":512},\"image\":\"https://resource.memories.ai/public/twitter-card.png\",\"description\":\"Memories.ai is an AI video analysis platform that uses multimodal AI with long-term visual memory to help teams see, remember, and understand video content at scale. The platform processes videos from 20+ social and video platforms, providing scene detection, OCR, object recognition, and timestamped summaries.\",\"foundingDate\":\"2023\",\"sameAs\":[\"https://www.linkedin.com/company/memoriesai/\",\"https://x.com/memories_ai\",\"https://www.youtube.com/@memoriesai\"],\"contactPoint\":[{\"@type\":\"ContactPoint\",\"contactType\":\"sales\",\"email\":\"contact@memories.ai\",\"availableLanguage\":\"en\"},{\"@type\":\"ContactPoint\",\"contactType\":\"customer support\",\"email\":\"contact@memories.ai\",\"availableLanguage\":\"en\"}],\"knowsAbout\":[\"AI Video Analysis\",\"Multimodal AI\",\"Video Understanding\",\"Scene Detection\",\"Video OCR\",\"Computer Vision\",\"Large Visual Memory Models\"]},{\"@context\":\"https://schema.org\",\"@type\":\"WebSite\",\"@id\":\"", "/#website\",\"url\":\"", "\",\"name\":\"Memories.ai\",\"description\":\"AI video analysis platform for scene detection, OCR, object recognition, and timestamped summaries across 20+ video platforms.\",\"publisher\":{\"@id\":\"", "/#organization\"}}]"].join(SITE_ORIGIN) }}
        />
      </head>
      <body className="cn0">
        {children}
      </body>
    </html>
  );
}
