import axios from 'axios';

const OMNIROUTE_URL = import.meta.env.VITE_OMNIROUTE_URL || 'https://omni-route-api.vercel.app';
const OMNIROUTE_API_KEY = import.meta.env.VITE_OMNIROUTE_API_KEY || 'omni_free_tier_2026';

interface OmniRouteMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface ScriptGenerationParams {
  topic: string;
  pacing: 'fast' | 'medium';
  duration: 15 | 30 | 60;
}

export async function generateScriptWithOmniRoute(params: ScriptGenerationParams): Promise<any> {
  const { topic, pacing, duration } = params;

  const cutDuration = pacing === 'fast' ? 1.8 : 3.0;
  const clipCount = Math.ceil(duration / cutDuration);

  const systemPrompt = `You are Flexor AI, an ultra-fast viral short-form video generator (for TikTok, Reels, Shorts).
Generate an engaging, high-retention script on the topic provided.
You must output a single JSON object matching the requested schema.
The video total duration must be approximately ${duration} seconds.
Provide exactly ${clipCount} clips/scenes, each lasting exactly ${cutDuration} seconds.
The clip timing should be sequential, starting at 0.0 seconds and ending at ${duration} seconds.
Also, break down the voiceover text into an array of subtitle words with precise sequential timestamp ranges (matching 0.0 to ${duration} seconds).
Each clip should have a highly contextual 'visualSearchQuery' to search vertical stock videos.`;

  const userPrompt = `Topic: "${topic}"
Pacing mode: ${pacing} (${cutDuration}s per clip)
Target total duration: ${duration}s
Number of clips to generate: ${clipCount}`;

  try {
    const response = await axios.post(
      `${OMNIROUTE_URL}/v1/chat/completions`,
      {
        model: 'flexor-viral-script-gen',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7,
        max_tokens: 4000,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OMNIROUTE_API_KEY}`,
        },
      }
    );

    const content = response.data.choices?.[0]?.message?.content;
    if (!content) {
      throw new Error('Empty response from OmniRoute API');
    }

    return JSON.parse(content);
  } catch (error: any) {
    console.error('[OmniRoute API Error]:', error);
    throw new Error(error.response?.data?.error || error.message || 'Failed to generate AI script via OmniRoute');
  }
}

export async function fetchStockAssetFromPixabay(query: string): Promise<{ url: string; provider: string }> {
  const PIXABAY_API_KEY = import.meta.env.VITE_PIXABAY_API_KEY;
  if (!PIXABAY_API_KEY) {
    throw new Error('Pixabay API key not configured');
  }

  try {
    const response = await axios.get('https://pixabay.com/api/videos/', {
      params: {
        key: PIXABAY_API_KEY,
        q: query,
        video_type: 'film',
        per_page: 5,
        safesearch: true,
      },
    });

    const videos = response.data.hits;
    if (videos && videos.length > 0) {
      const video = videos[0];
      const videoFiles = video.videos;
      const mediumUrl = videoFiles?.medium?.url || videoFiles?.small?.url || videoFiles?.tiny?.url;
      if (mediumUrl) {
        return { url: mediumUrl, provider: 'Pixabay' };
      }
    }
    throw new Error('No suitable video found on Pixabay');
  } catch (error: any) {
    console.error('[Pixabay Error]:', error);
    throw error;
  }
}

export async function fetchStockAssetFromPexels(query: string): Promise<{ url: string; provider: string }> {
  const PEXELS_API_KEY = import.meta.env.VITE_PEXELS_API_KEY;
  if (!PEXELS_API_KEY) {
    throw new Error('Pexels API key not configured');
  }

  try {
    const response = await axios.get('https://api.pexels.com/videos/search', {
      params: {
        query,
        per_page: 5,
        orientation: 'portrait',
      },
      headers: {
        Authorization: PEXELS_API_KEY,
      },
    });

    const videos = response.data.videos;
    if (videos && videos.length > 0) {
      const video = videos[0];
      const videoFiles = video.video_files;
      const hdFile = videoFiles.find((f: any) => f.width === 1080 && f.height === 1920) ||
                     videoFiles.find((f: any) => f.quality === 'hd') ||
                     videoFiles[0];
      if (hdFile) {
        return { url: hdFile.link, provider: 'Pexels' };
      }
    }
    throw new Error('No suitable video found on Pexels');
  } catch (error: any) {
    console.error('[Pexels Error]:', error);
    throw error;
  }
}

export async function fetchStockAssetMultiSource(query: string): Promise<{ url: string; provider: string; source: string }> {
  const sources = [
    { name: 'Pixabay', fn: fetchStockAssetFromPixabay },
    { name: 'Pexels', fn: fetchStockAssetFromPexels },
  ];

  for (const source of sources) {
    try {
      const result = await source.fn(query);
      return { ...result, source: source.name };
    } catch (err) {
      console.warn(`[Stock Fetcher] ${source.name} failed for query "${query}", trying next...`);
    }
  }

  throw new Error(`All stock providers failed for query: ${query}`);
}
