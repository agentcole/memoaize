import { ActionType } from "../../shared/interfaces/PromptTemplateInterface";


export const exampleMediaTransformations = [
  {
    type: "Audio-Based Conversions",
    children: [
      {
        input: "Audio",
        output: "Text",
        description: "Transforming spoken words into written text.",
        keywords: ["Speech-to-Text", "Transcription", "ASR"],
        children: [
          {
            title: "whisper",
            type: ActionType.Api,
            intention: "Transcribes audio into text",
            keywords: "STT, speech-to-text",
            filetypes: ['wav', 'mp3'],
            cost: 10,
          },
          {
            title: "coqui",
            type: ActionType.Api,
            intention: "Creates voice audio from text",
            keywords: "TTS, text-to-speech",
            filetypes: ['wav', 'mp3'],
            cost: 10,
          },
          {
            title: "whisper",
            type: ActionType.Shell,
            intention: "Transcribes audio into text",
            keywords: "STT, speech-to-text",
            filetypes: ['wav', 'mp3'],
            cost: 0,
          },
        ],
      },
      {
        input: "Audio",
        output: "Image",
        description: "Creating visual representations of audio data.",
        keywords: ["Audio Visualization", "Waveform", "Spectrogram"],
      },
      {
        input: "Audio",
        output: "Video",
        description: "Generating video content based on audio input.",
        keywords: ["Audio-driven Animation", "Visualization"],
      },
      {
        input: "Audio",
        output: "MIDI",
        description:
          "Converting audio recordings into MIDI format for music production.",
        keywords: ["Audio-to-MIDI", "Music Production"],
      },
    ],
  },
  {
    type: "Image-Based Conversions",
    children: [
      {
        input: "Image",
        output: "Text",
        description: "Extracting textual information from images.",
        keywords: ["Optical Character Recognition", "OCR"],
      },
      {
        input: "Image",
        output: "Description",
        description: "Creating textual descriptions of images.",
        keywords: ["Image Captioning"],
      },
      {
        input: "Image",
        output: "Audio",
        description: "Mapping images to sound for audio representation.",
        keywords: ["Image-to-Sound", "Sonification"],
      },
      {
        input: "Image",
        output: "Video",
        description: "Generating video sequences from images.",
        keywords: ["Image Sequencing", "Animation"],
      },
      {
        input: "Image",
        output: "Image",
        description: "Transforming images with various techniques.",
        keywords: ["Style Transfer", "Inpainting", "Upscaling", "Denoising"],
      },
    ],
  },
  {
    type: "Text-Based Conversions",
    children: [
      {
        input: "Text",
        output: "Speech",
        description: "Converting written text into spoken words.",
        keywords: ["Text-to-Speech", "TTS"],
      },
      {
        input: "Text",
        output: "Image",
        description: "Creating images based on textual descriptions.",
        keywords: ["Text-to-Image Generation", "DALL-E"],
      },
      {
        input: "Text",
        output: "Video",
        description: "Generating videos from textual descriptions.",
        keywords: ["Text-to-Video Generation"],
      },
      {
        input: "Text",
        output: "Audio",
        description: "Creating audio descriptions from text.",
        keywords: ["Audio Description", "Spoken Audio"],
      },
      {
        input: "Text",
        output: "3D Model",
        description: "Generating 3D models from textual descriptions.",
        keywords: ["Text-to-3D Model", "3D Printing"],
      },
    ],
  },
  {
    type: "Video-Based Conversions",
    children: [
      {
        input: "Video",
        output: "Text",
        description: "Transcribing spoken content from videos into text.",
        keywords: ["Video Transcription"],
      },
      {
        input: "Video",
        output: "Audio",
        description: "Extracting audio tracks from video files.",
        keywords: ["Audio Extraction"],
      },
      {
        input: "Video",
        output: "Image",
        description: "Extracting individual frames from video files.",
        keywords: ["Frame Extraction"],
      },
      {
        input: "Video",
        output: "Video",
        description: "Converting videos to different formats or qualities.",
        keywords: [
          "Format Conversion",
          "Resolution Change",
          "Frame Rate Adjustment",
        ],
      },
    ],
  },
  {
    type: "Mixed Media Conversions",
    children: [
      {
        input: "Multimodal",
        output: "Text",
        description: "Summarizing content from various media types into text.",
        keywords: ["Multimodal Summarization"],
      },
      {
        input: "Multimodal",
        output: "Description",
        description:
          "Generating descriptions from a combination of text, images, and audio.",
        keywords: ["Multimodal Description"],
      },
      {
        input: "Text and Image",
        output: "Audio",
        description: "Creating audiobooks with illustrations described.",
        keywords: ["Audiobooks", "Illustrations"],
      },
      {
        input: "Text and Video",
        output: "Image",
        description: "Generating comic strips from video scenes with dialogue.",
        keywords: ["Comic Strips", "Video Scenes"],
      },
    ],
  },
  {
    type: "Emerging and Niche Conversions",
    children: [
      {
        input: "3D Model",
        output: "Image",
        description: "Rendering 3D models into 2D images.",
        keywords: ["3D Rendering"],
      },
      {
        input: "3D Model",
        output: "Video",
        description: "Creating animations from 3D models.",
        keywords: ["3D Animation"],
      },
      {
        input: "Gesture",
        output: "Text",
        description: "Recognizing sign language and converting it to text.",
        keywords: ["Sign Language Recognition"],
      },
      {
        input: "Brainwave",
        output: "Text",
        description:
          "Using brain-computer interfaces to convert thoughts into text.",
        keywords: ["Brain-Computer Interface", "BCI"],
      },
    ],
  },
  {
    type: "Specialized Conversions",
    children: [
      {
        input: "Music",
        output: "Sheet Music",
        description:
          "Converting audio recordings of music into written sheet music.",
        keywords: ["Audio-to-Sheet Music"],
      },
      {
        input: "Sheet Music",
        output: "Audio",
        description: "Synthesizing audio from sheet music.",
        keywords: ["Sheet Music-to-Audio"],
      },
      {
        input: "Handwritten Text",
        output: "Digital Text",
        description: "Digitizing handwritten notes.",
        keywords: ["Handwritten-to-Digital"],
      },
      {
        input: "Digital Text",
        output: "Handwritten Text",
        description: "Generating digital representations of handwritten text.",
        keywords: ["Digital-to-Handwritten"],
      },
    ],
  },
];

const exampleFlows = [
  {
    category: "Folder sorting",
    input: ["folder"],
    output: ["folder"],
    // curateSteps ?
    actions: [""],
    subtasks: [""],
    steps: [""],
    defaultPrompt:
      "Based on the files and folders inside the filepath: {filepath} sort all files accordingly",
  },
];
