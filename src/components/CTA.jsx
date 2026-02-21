import styles from '../style';
import Button from './Button';

const CTA = () => (
  <section className={`${styles.flexCenter} ${styles.marginY} ${styles.padding} sm:flex-row flex-col bg-black-gradient-2 rounded-[20px] box-shadow`}>
    <div className="flex-1 flex flex-col">
      <h2 className={styles.heading2}>Leading a Complex Initiative</h2>
      <p className={`${styles.paragraph} max-w-[650px] mt-5`}>
        If you are navigating platform transformation, fintech product scaling or cross-functional delivery challenges, let’s have a structured conversation.
      </p>
    </div>

    <div className={`${styles.flexCenter} sm:ml-10 ml-0 sm:mt-0 mt-10`}>
      <Button text="Schedule a Conversation" />
    </div>
  </section>
)

export default CTA