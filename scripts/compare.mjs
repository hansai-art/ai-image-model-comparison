// compare.mjs: send the same prompt to the 6 models on this site at once
import { generate } from './gmi.mjs';

const PROMPT = 'Generate an image of: consistent warm film grade, lifted blacks, soft highlights, a Taiwanese couple in their 30s, a man with short black hair in a beige knit sweater and a woman with shoulder-length hair in a rust corduroy jacket, sharing noodles at a street stall, soft dusk light. No text, no captions, no watermark, no logos.';
// Each model names its size options differently. These are the exact options this site sends
const MODELS = [
  ['gemini-2.5-flash-image',          { aspect_ratio: '16:9' }],
  ['gemini-nano-banana-3',            { aspect_ratio: '16:9', image_size: '1K', thinking: 'medium' }],
  ['gpt-image-2.6-sunburst-generate', { size: '1536x864', quality: 'medium', n: 1, output_format: 'png' }],
  ['gpt-image-2.6-flare-generate',    { size: '1536x864', quality: 'medium', n: 1, output_format: 'png' }],
  ['hy-image-v3.5-preview',           { size: '1920x1080' }],
  ['luma-uni-1.1',                    { aspect_ratio: '16:9' }],
];

const files = await Promise.all(MODELS.map(([model, opts]) => generate(model, { prompt: PROMPT, ...opts }, model)));
console.log(files);
