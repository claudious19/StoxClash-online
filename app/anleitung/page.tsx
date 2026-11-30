import type {Metadata} from 'next';
import {Guide} from './guide';
import './guide.css';

export const metadata:Metadata={title:'Spielanleitung · Stox Clash Online',description:'So funktioniert Stox Clash: Ziel, Spielzug, Markt, Karten und Wirtschaftsevents.'};

export default function Page(){return <Guide/>}
