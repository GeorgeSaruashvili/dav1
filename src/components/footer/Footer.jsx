const Footer = ({ socmedia }) => {
  return (
    <div className={styles.footer}>
      {socmedia.map((item) => (
        <div key={item}>
          <button>{item}</button>
        </div>
      ))}
    </div>
  );
};
export default Footer;
import styles from "@/components/footer/Footer.module.css";
