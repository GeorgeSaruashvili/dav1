const Navbar = ({ list }) => {
  return (
    <div className={styles.navbar}>
      {list.map((item) => (
        <div key={item}>
          <button>{item}</button>
        </div>
      ))}
    </div>
  );
};
export default Navbar;
import styles from "@/components/navbar/Navbar.module.css";
