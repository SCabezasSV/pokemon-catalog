import './Loanding.css';
import imagenCarga from '../../assets/pokebolaLoanding.gif'

export default function Loanding() {
    return (
        <img
            src={imagenCarga}
            alt="Cargando..."
            className="loading"
        />
    );
}
