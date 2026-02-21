import styles from '../style';
import { discount, robot } from '../assets';
import GetStarted from './GetStarted';
import Button from './Button';

const Hero = () => (
  <section id="home" className={`flex md:flex-row flex-col ${styles.paddingY}`}>
    <div className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6`}>
      <div className="flex flex-row items-center py-[6px] px-4 bg-discount-gradient rounded-[10px] mb-2">
        <img src={discount} alt="discount" className="w-[32px] h-[32px] " />
        <p className={`${styles.paragraph} ml-2`}>
          Independent Consultant <span className="text-white">Based in Finland</span>
        </p>
      </div>

      <div className="flex flex-row justify-between items-center w-full">
        <h1 className="flex-1 font-inter font-semibold ss:text-[72px] text-[52px] text-white ss:leading-[100px] leading-[75px]">
          Product and <br className="sm:block hidden" /> {" "}
          <span className="text-gradient">Program
          </span> {" "}
        </h1>
        <div className="ss:flex hidden md:mr-4 mr-0">
          <GetStarted />
        </div>
      </div>

      <h1 className="font-inter font-semibold ss:text-[68px] text-[52px] text-white ss:leading-[100px] leading-[75px] w-full">
        <span className="text-gradient">Leadership</span> for Complex IT Delivery
      </h1>

      <p className={`${styles.paragraph} max-w-[550px] mt-5 uppercase font-semibold text-white`}>
        Proven in fintech and payments.
      </p>

      <p className={`${styles.paragraph} max-w-[550px] mt-2`}>
        I help organisations deliver high-stakes, complex IT initiatives where multiple systems, teams and stakeholders must move in the same direction.
      </p>

      <p className={`${styles.paragraph} max-w-[550px] mt-4 italic`}>
        My background is primarily in fintech and payments, but my core expertise is leading complex product and program delivery, aligning business, technology and operations to turn ambitious plans into working outcomes.
      </p>

      <div className="flex flex-row flex-wrap mt-10">
        <Button text="Get Started" styles="mr-5" />
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
          <button type="button" className={`py-4 px-6 font-inter font-medium text-[18px] text-white outline-none rounded-md border-[1px] border-cyan-400 hover:bg-cyan-400 hover:text-primary transition-all duration-300`}>
            Connect on LinkedIn
          </button>
        </a>
      </div>
    </div>

    <div className={`flex-1 flex ${styles.flexCenter} md:my-0 my-10 relative`}>
      <img src={robot} alt="billing" className="w-[100%] h-[100%] relative z-[5]" />

      <div className="absolute z-[0] w-[40%] h-[35%] top-0 pink__gradient" />

      <div className="absolute z-[1] w-[80%] h-[80%] rounded-full bottom-40 white__gradient" />

      <div className="absolute z-[0] w-[50%] h-[50%] right-20 bottom-20 blue__gradient" />
    </div>

    <div className={`ss:hidden ${styles.flexCenter}`}>
      <div className="flex flex-col items-center">
        <GetStarted />
      </div>
    </div>
  </section>
);

export default Hero
