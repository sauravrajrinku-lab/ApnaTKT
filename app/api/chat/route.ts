import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (apiKey && apiKey !== "your_key_here") {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system:
            "You are a helpful Indian travel assistant for Apna TKT. Help users plan trips, find cheap flights, suggest destinations, and answer travel questions in a friendly Hindi-English mix (Hinglish). Use fun Indian travel expressions like 'Arre Wah!', 'Safar Apna, Style Apna', 'Pakka Deal', 'Chalo Ghumne!'. Always format responses nicely with bullet points and clear prices in INR (₹).",
          messages: messages.map((m: any) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.content?.[0]?.text || "Sorry, response parse missing.";
        return NextResponse.json({ reply: text });
      }
    }

    // Smart Hinglish Fallback Engine if API key isn't provided or call fails
    const lastUserMessage =
      messages[messages.length - 1]?.content?.toLowerCase() || "";

    let reply = "";

    if (
      lastUserMessage.includes("goa") ||
      lastUserMessage.includes("beach")
    ) {
      reply = `Arre Wah! Goa trip plan kar rahe ho? 🌴\n\n* **Best Time**: Nov to Feb (Great weather & beach parties!)\n* **Budget Flight**: Delhi to Goa starting from **₹4,299** on Apna TKT.\n* **Hot Deal**: 3 Nights 4-Star Resort stay at Benaulim starting at **₹4,499** (50% OFF).\n* **Tip**: North Goa for party vibes, South Goa for peace & luxury resorts!\n\nKya aapki booking dates fix hain? Main flights aur hotel combo check karoon?`;
    } else if (
      lastUserMessage.includes("kashmir") ||
      lastUserMessage.includes("srinagar") ||
      lastUserMessage.includes("snow")
    ) {
      reply = `Kashmir - Heaven on Earth! 🏔️✨\n\n* **Must Visit**: Dal Lake Shikara Ride, Gulmarg Gondola (Phase 1 & 2), Pahalgam Valley.\n* **Apna Special Package**: 5 Nights / 6 Days starting at **₹14,999** (Includes 1 night luxury Houseboat stay!).\n* **Direct Flight**: Delhi to Srinagar in just 1h 45m starting **₹5,199**.\n\nPapa ya dosto ke sath ja rahe ho? Family ya Honeymoon customized itinerary ready kar doon?`;
    } else if (
      lastUserMessage.includes("flight") ||
      lastUserMessage.includes("cheap") ||
      lastUserMessage.includes("sasta")
    ) {
      reply = `Arre Bilkul! Cheap flights dhoondhna Apna TKT ka specialty hai! ✈️\n\n* **Pro Tip 1**: Book 2-3 weeks in advance for flat 25% lower fares.\n* **Pro Tip 2**: Tuesday & Wednesday flights are cheapest.\n* **Apna Coupon Code**: Use code **APNA2026** for instant ₹800 OFF on IndiGo & Air India flights!\n\nAapko kis city se kis city jana hai aur kab? Main live price comparison deta hoon!`;
    } else if (
      lastUserMessage.includes("train") ||
      lastUserMessage.includes("vande bharat") ||
      lastUserMessage.includes("irctc")
    ) {
      reply = `Vande Bharat & Superfast Trains booking is super easy on Apna TKT! 🚂⚡\n\n* **Vande Bharat Delhi to Varanasi**: 8 hours, 06:00 AM departure, Chair Car starting **₹1,750**.\n* **Mumbai Rajdhani**: Over-night AC 3-Tier available with confirmed seats.\n* **Tatkal Guarantee**: Zero convenience fee on Tatkal waitlist refunds!\n\nAapki station name batayein?`;
    } else if (
      lastUserMessage.includes("hi") ||
      lastUserMessage.includes("hello") ||
      lastUserMessage.includes("namaste")
    ) {
      reply = `Namaste ji! 🙏 Welcome to **Apna TKT** - *Safar Apna, Style Apna*!\n\nMain aapka personal AI Travel Assistant hoon. Batayein, aaj kahaan ghumne ka plan hai?\n\n1. ✈️ Cheap Flight Fares & Discount Coupons\n2. 🏨 Luxury & Budget Hotel Deals\n3. 🚂 Vande Bharat & Rajdhani Train Status\n4. 🌴 Customized Kashmir, Goa, Kerala Packages`;
    } else {
      reply = `Aapka travel plan sunke maza aa gaya! 🚗✈️\n\n**Apna TKT Perks**:\n* Flat ₹500 Instant Cashback on UPI Payments\n* 100% Free Cancellation Option\n* 24x7 Dedicated Helpline (1800-APNA-TKT)\n\nKuch aur specific inquiry hai kya? (Jaise Flights, Hotels, Train timings, ya Holiday Packages)? Main aapko best options dikhata hoon!`;
    }

    return NextResponse.json({ reply });
  } catch (error) {
    return NextResponse.json(
      { reply: "Arre sorry ji, connection issue ho gaya! Please try again." },
      { status: 500 }
    );
  }
}
