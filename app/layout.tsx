import type {Metadata} from "next";
import "./globals.css";
import {Header} from "@/components/Header";
import {Footer} from "@/components/Footer";
export const metadata:Metadata={
  title:{default:"BlueHatch Digital | Free CSV analysis and pricing tools",template:"%s | BlueHatch Digital"},
  description:"Analyse CSV sales data and calculate prices from costs and target margins. Free browser tools from Collinalitics Ltd. No account required.",
  robots:{index:false,follow:false},
  icons:{icon:"/favicon.svg"},
  openGraph:{title:"BlueHatch Digital",description:"Free CSV analysis and pricing tools",type:"website"},
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en-GB"><body><Header/>{children}<Footer/></body></html>;
}

