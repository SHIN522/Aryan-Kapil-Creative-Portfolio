import {NextResponse} from 'next/server';

// The portfolio uses the direct email link on /about. No public mail relay is needed.
export function POST(){
  return NextResponse.json(
    {success:false,error:'This contact form is no longer available. Please use the email link on the About Me page.'},
    {status:410,headers:{'Cache-Control':'no-store'}}
  );
}
