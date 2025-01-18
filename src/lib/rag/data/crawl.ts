import axios from "axios";
import { nvidaApiUrls } from "./nvidia-apis";
import fs from "fs";
import path from "path";

// Function to sleep for a given number of milliseconds
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Function to fetch JSON data from a URL with specific headers
async function fetchJson(url: string): Promise<any> {
    const response = await axios.get(url, {
        headers: {
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:126.0) Gecko/20100101 Firefox/126.0',
            'Accept': '*/*',
            'Accept-Language': 'en-GB,en;q=0.5',
            'Accept-Encoding': 'gzip, deflate, br, zstd',
            'Referer': url.replace("?json=on", ""),
            'x-requested-with': 'XMLHttpRequest',
            'sentry-trace': 'c0748f2a820f46cd881361a2fd5de68f-a1daab25f9e01a0c-0',
            'Alt-Used': 'docs.api.nvidia.com',
            'Connection': 'keep-alive',
            'Cookie': 'AMCV_F207D74D549850760A4C98C6%40AdobeOrg=1176715910%7CMCMID%7C71925931462745580648342301636277820456%7CMCAID%7CNONE%7CvVersion%7C5.4.0; mbox=PC#af520ab80eca470d832ae460585641c5.37_0#1781177361|session#ca0a1c61a0694896a5e26b58fcdea347#1717934435; nvweb_A=b03b6ca3-d2e9-47d3-becc-e71dbc748cc4; SESSls=gseo; SESSlsd=https%3A%2F%2Fwww.google.com%2F; OptanonConsent=isGpcEnabled=0&datestamp=Sun+Jun+09+2024+13%3A11%3A38+GMT%2B0200+(Central+European+Summer+Time)&version=202304.1.0&browserGpcFlag=0&isIABGlobal=false&hosts=&consentId=bcddc260-201c-4d91-8436-f5c2030d2adf&interactionCount=2&landingPath=NotLandingPage&groups=C0001%3A1%2CC0002%3A0%2CC0004%3A0%2CC0003%3A0&AwaitingReconsent=false&geolocation=AT%3B5; nvidiaCart={"cart":[],"lastAction":null}; SESSncid=em-anno-156607; OptanonAlertBoxClosed=2024-05-23T09:23:53.973Z; at_check=true; nv_country_code=AT; nvweb_E=uUA-4AlRSJObTjNv4WFrQt_FLqSw5NsOKruR9p-c2mRjSE4fylV8wIA6_ue7E7AykZi7g2_tWQ0Pn1Ciz5bvqg; nvweb_S=vfwcd8ntiNwrnfdF3CN9vDf-SpHa03bqWnkAzyA911L8HD2N6UPknJN8V4ExPKkDKoYaLT05lL_U6IGpRdU6hg; readme_language=shell; readme_library={"shell":"curl","node":"api"}; ekfls-2024-05=NjVlZjM4ZjRhMmVhYzkwMDRiNzdkMzVk-12337bb8-6d6a-4ce6-a10a-fe065a873356',
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'same-origin',
            'Priority': 'u=1',
            'Pragma': 'no-cache',
            'Cache-Control': 'no-cache',
            'TE': 'trailers'
        },
        decompress: true
    });
    return response.data;
}


// Function to download all URLs one by one with a 2-second delay in between
async function downloadUrls(urls: string[]): Promise<any[]> {
    const combinedData: any[] = [];
    const uniqueUrls = Array.from(new Set(urls)); // Remove duplicates

    for (const url of uniqueUrls) {
        try {
            const data = await fetchJson(url);
            combinedData.push(data);
            console.log(url);
        } catch (error) {
            console.error(`Error fetching ${url}:`, error.message);
        }
        await sleep(5000); // Wait for 2 seconds
    }

    return combinedData;
}

// Example usage
export const runCrawl = async () => {
  const urls = nvidaApiUrls;

  try {
    const combinedJson = await downloadUrls(urls);
    // console.log(JSON.stringify(combinedJson, null, 2));
    console.log('Exporting: ...')
    fs.writeFileSync(
      "src/lib/rag/data/nvidia-apis.json",
      JSON.stringify(combinedJson),
        "utf-8"
    );
  } catch (error) {
    console.error("An error occurred:", error);
  }
};
