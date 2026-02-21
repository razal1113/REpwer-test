import { bill } from '../assets';
import styles, { layout } from '../style';

const Billing = () => (
  <section id="positioning" className={layout.sectionReverse}>
    <div className={layout.sectionImgReverse}>
      <img src={bill} alt="billing" className="w-[100%] h-[100%] relative z-[5]" />

      <div className="absolute z-[3] -left-1/2 top-0 w-[50%] h-[50%] rounded-full white__gradient" />
      <div className="absolute z-[0] -left-1/2 bottom-0 w-[50%] h-[50%] rounded-full pink__gradient" />
    </div>

    <div className={layout.sectionInfo}>
      <h2 className={styles.heading2}>Operating Where Complexity <br className="sm:block hidden" /> Meets Accountability</h2>
      <p className={`${styles.paragraph} max-w-[550px] mt-5 uppercase font-semibold text-white`}>
        I work in environments where delivery failure is not an option.
      </p>
      <p className={`${styles.paragraph} max-w-[550px] mt-2`}>
        Complex IT landscapes, regulatory requirements and cross-functional dependencies require structured leadership and disciplined execution.
      </p>
      <p className={`${styles.paragraph} max-w-[550px] mt-4`}>
        My role is to bridge executive intent and operational reality, ensuring strategy becomes measurable delivery.
      </p>
    </div>
  </section>
);

export default Billing