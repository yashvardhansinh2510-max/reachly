import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  try {
    const { linkedinUrl, productDescription, tone } = await req.json()

    let prospectContext = linkedinUrl

    if (process.env.FIRECRAWL_API_KEY) {
      try {
        const scrapeRes = await fetch('https://api.firecrawl.dev/v0/scrape', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.FIRECRAWL_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            url: linkedinUrl,
            pageOptions: { onlyMainContent: true },
          }),
        })
        const scrapeData = await scrapeRes.json()
        if (scrapeData.data?.content) {
          prospectContext = scrapeData.data.content.slice(0, 2000)
        }
      } catch {
        console.log('Scrape failed, using URL as context')
      }
    }

    const stream = await client.messages.stream({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: `You are an elite cold outreach copywriter with a 40%+ reply rate track record. You NEVER use: "I hope this finds you well", "I wanted to reach out", "touching base", or any filler. Every message references something SPECIFIC about the prospect. Tone: ${tone || 'Direct, human, confident'}. Respond ONLY with valid JSON. No markdown. No explanation.`,
      messages: [
        {
          role: 'user',
          content: `Prospect: ${prospectContext}
Seller product: ${productDescription}

Return ONLY this exact JSON:
{
  "prospectName": "first name or their",
  "company": "company name",
  "researchSignals": ["signal 1", "signal 2", "signal 3", "signal 4"],
  "email": {
    "subject": "subject line",
    "body": "email body 80-120 words"
  },
  "dm": {
    "body": "linkedin dm max 60 words"
  },
  "followUp": {
    "subject": "follow up subject",
    "body": "follow up body 60-80 words"
  }
}`,
        },
      ],
    })

    const encoder = new TextEncoder()
    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          if (
            chunk.type === 'content_block_delta' &&
            chunk.delta.type === 'text_delta'
          ) {
            controller.enqueue(encoder.encode(chunk.delta.text))
          }
        }
        controller.close()
      },
    })

    return new NextResponse(readable, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
        'Cache-Control': 'no-cache',
      },
    })
  } catch (error: unknown) {
    console.error('Generate error:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
