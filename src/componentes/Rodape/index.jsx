import styles from './Rodape.module.css';
import Image from 'next/image';
import Logo from '../../../public/logo.png';

export function Rodape() {
    return (
        <footer className={styles.rodape}>
            <div className={styles.area_limite}>
                <div className={styles.card_rodape}>
                    <figure>
                        <Image alt="Logo da Gelateria" src={Logo}/>
                    </figure>
                    <div>
                        <h3>Endereço</h3>
                        <p>Av. Bernardino de Campos, 98</p>
                        <p>São Paulo, SP 12345-678</p>
                    </div>
                    <div>
                        <h3>CONTATO</h3>
                        <p>info@meusite.com</p>
                        <p>Tel: (11) 3456-7890</p>
                    </div>
                    <div>
                        <h3>HORÁRIOS</h3>
                        <p>ABERTO TODOS OS DIAS</p>
                        <p>10:00 - 22:00</p>
                    </div>
                </div>
                <div className={styles.desenvolvido}>
                    <p>Gelateria. Orgulhosamente desenvolvido por <strong>Everton Simões</strong></p>
                </div>
            </div>
        </footer>
    );
}