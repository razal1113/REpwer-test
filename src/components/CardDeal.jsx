import { card } from '../assets';
import styles, { layout } from '../style';
import Button from './Button';

const CardDeal = () => (
  <section id="how-i-work" className={layout.section}>
    <div className={layout.sectionInfo}>
      <h2 className={styles.heading2}>How I Work</h2>
      <div className="mt-5">
        <div className="mb-4">
          <h4 className="font-inter font-semibold text-white text-[18px]">Clarity First</h4>
          <p className={styles.paragraph}>Establish shared definitions and realistic scope before execution accelerates.</p>
        </div>
        <div className="mb-4">
          <h4 className="font-inter font-semibold text-white text-[18px]">Leadership Alignment</h4>
          <p className={styles.paragraph}>Work directly with executive sponsors to ensure clear priorities and accountability.</p>
        </div>
        <div className="mb-4">
          <h4 className="font-inter font-semibold text-white text-[18px]">Transparent Execution</h4>
          <p className={styles.paragraph}>Surface risks and dependencies early rather than discovering them late.</p>
        </div>
        <div className="mb-4">
          <h4 className="font-inter font-semibold text-white text-[18px]">Structured Momentum</h4>
          <p className={styles.paragraph}>Reduce friction through disciplined collaboration and visible decision ownership.</p>
        </div>
      </div>

      <Button text="Get Started" styles="mt-10" />
    </div>

    <div className={layout.sectionImg}>
      <img src={card} alt="card" className="w-[100%] h-[100%]" />
    </div>
  </section>
);

export default CardDeal