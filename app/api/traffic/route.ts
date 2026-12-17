import { NextResponse } from "next/server";

const API_URL = "https://api.trafikinfo.trafikverket.se/v2/data.json";

export const dynamic = "force-dynamic";

export async function GET() {
    const apiKey = process.env.TRAFIKVERKET_API_KEY?.trim(); // ? if API key is missing JS wont try to call trim() on undefined.
    if (!apiKey) {
        return NextResponse.json(
            { error: "API-key is missing in .env" },
            { status: 500 } // HTTP status code 500 indicates a server error
        )
    }
    const query = `
<REQUEST>
<LOGIN authenticationkey="${apiKey}" />

<QUERY objecttype="Situation">
    <INCLUDE>Id</INCLUDE>
    <INCLUDE>ModifiedTime</INCLUDE>
</QUERY>
</REQUEST>
`;

const response = await fetch(API_URL, {
    method: "POST",
    headers: {
        "Content-Type": "text/xml; charset=utf-8",
        Accept: "application/json",
    },
    body: query,
    cache: "no-store",
})
const data = await response.text();

if (!response.ok) {
    return NextResponse.json(
        {
            error: "Trafikverket API error",
            status: response.status,
            details: data,
        },
        { status: response.status }
    ); 
} 

let json;

try { json = JSON.parse(data);

} catch { return NextResponse.json(
    { error: "Trafikverket returned invalid JSON" },
    { status: 502 }
);}
return NextResponse.json(json);

}
