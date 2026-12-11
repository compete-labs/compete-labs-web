import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_IPFS_API_KEY, getIpfsApiUrl } from '@/lib/ipfs';

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const ipfsEndpoint = getIpfsApiUrl();
        const apiKey = process.env.IPFS_API_KEY || DEFAULT_IPFS_API_KEY;

        const res = await fetch(ipfsEndpoint, {
            method: 'POST',
            headers: { 'X-API-KEY': apiKey },
            body: formData,
        });

        if (!res.ok) {
            const errText = await res.text();
            return NextResponse.json({ error: `IPFS upload failed: ${errText}` }, { status: res.status });
        }

        const text = await res.text();
        const lines = text.trim().split('\n');
        const lastLine = lines[lines.length - 1] || '{}';
        const data = JSON.parse(lastLine);

        const cid = data.Hash || data.Cid?.['/'] || data.cid || '';

        return NextResponse.json({ cid, hash: cid, data });
    } catch (err: any) {
        return NextResponse.json({ error: err?.message || 'Failed to upload to IPFS' }, { status: 500 });
    }
}
