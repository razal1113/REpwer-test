import { capabilities } from '../constants';
import styles from '../style';

const Clients = () => (
  <section className={`${styles.flexCenter} sm:mt-0 mt-0 sm:mb-8 mb-4`}>
    <div className={`${styles.flexCenter} flex-wrap w-full`}>
      {capabilities.map((capability) => (
        <div key={capability.id} className={`flex-1 ${styles.flexCenter} sm:min-w-[192px] min-w-[120px] m-4`}>
          <h4 className="font-poppins font-semibold text-dimWhite hover:text-cyan-400 transition-colors duration-300 text-[14px] sm:text-[18px] text-center uppercase tracking-wider">
            {capability.name}
          </h4>
        </div>
      ))}
    </div>
  </section>
);

export default Clients