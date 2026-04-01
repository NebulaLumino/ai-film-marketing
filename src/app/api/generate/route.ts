import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

let _client: OpenAI | null = null;
function getClient() {
  if (!_client) {
    _client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });
  }
  return _client;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const keys = ["genre","logline","setting","tone","length","archetype","title","format","budget","location","audience","platform","content_type","demographics","release_date","episodes","source_lang","target_lang","age_rating","runtime","voice_style","pages","experience","protagonist_name","antagonist","supporting","world_rules","conflict","resolution","themes","shooting_schedule","characters","timeline","props","costumes","era","terrain","climate","lighting","budget_amount","inconsistency_type","script_content","festival_type","premiere_goal","bts_content_type","distribution","dialogue_sample","reading_level","ep_num","season_count","episode_runtime","pacing_notes","critics_praise","critics_concerns","languages"];
    let prompt = `You are a film marketing strategist. Create a campaign plan for: Title: {title}, Genre: {genre}, Platform: {platform}, Budget: {budget}, Release: {release_date}, Audience: {audience}. Provide: 1) 12-week campaign phases, 2) Key messages and taglines, 3) Social media strategy by platform, 4) Talent publicity, 5) Press strategy, 6) Poster/key art recommendations, 7) Trailer release plan, 8) Festival premiere strategy, 9) Influencer partnerships, 10) Opening weekend projections.`;
    for (const key of keys) {
      prompt = prompt.replace(new RegExp("{" + key + "}", "g"), String(body[key] || ""));
    }
    const completion = await getClient().chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are a world-class expert in this domain. Provide detailed, actionable, well-structured output." },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
