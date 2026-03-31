import Image from 'next/image';
import vitoImg from '@/public/hydry.webp'; 


export default function Banner() {
    return (
        <div className="relative w-full h-80  rounded-lg overflow-hidden flex items-center justify-center">
            <Image className="scale-[1] object-cover" src={vitoImg} alt="Hydrogen" placeholder="blur" />
        </div>
    )
}

    