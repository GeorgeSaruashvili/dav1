import styles from "./page.module.css";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";

export default function Home() {
  return (
    <div className={styles.page}>
      <Navbar list={list} />
      <Footer socmedia={socmedia} />
    </div>
  );
}
const list = ["Home", "About", "Contact", "Cart"];
const socmedia = ["Facebook", "Twitter", "Instagram", "viber", "LinkedIn"];
