import './Loanding.css';
import pokebolaLoanding from '../../assets/pokebolaLoanding.gif'
import Image from 'next/image';

export default function Loanding() {
    return (
        <div className='imagenCarga'>
            <Image
                src={pokebolaLoanding}
                alt="Cargando..."
                unoptimized
            />
        </div>
    );
}
