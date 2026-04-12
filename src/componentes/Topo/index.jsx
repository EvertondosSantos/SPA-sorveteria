import Image from "next/image";
import Logo from "../../../public/logo.png";
import Link from "next/link";
import styles from "./Topo.module.css";


export default function Topo() {
    return (
        <header className={styles.header}>
            <div>
                <figure className={styles.figure}>
                    <Image alt="Logo da gelateria" src={Logo} />
                </figure>
                <nav className={styles.nav}>
                    <Link href="/">Home</Link>
                    <Link href="/sabores">Sabores</Link>
                    <Link href="/sobre">Sobre</Link>
                </nav>
            </div>
        </header>
    );
}