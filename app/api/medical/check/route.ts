import { NextResponse } from 'next/server';
const keys:Record<string,string>={R01:'MED-02',R02:'vendor-02',R03:'B-102',B01:'STAFF003',B02:'WS-04',B03:'B-202'};
export async function POST(request:Request){
 try { const body=await request.json(); if(!body||typeof body.id!=='string'||typeof body.answer!=='string'||body.answer.length>120||!Object.prototype.hasOwnProperty.call(keys,body.id))return NextResponse.json({error:'Invalid request'},{status:400}); return NextResponse.json({correct:keys[body.id].toLowerCase()===body.answer.trim().toLowerCase()}); }
 catch {return NextResponse.json({error:'Invalid request'},{status:400});}
}
