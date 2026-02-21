import styles, { layout } from '../style';

const About = () => (
    <section id="about" className={`flex md:flex-row flex-col sm:py-8 py-6`}>
        <div className={layout.sectionInfo}>
            <h2 className={styles.heading2}>I’m Andreas Björk, <br className="sm:block hidden" /> Independent Consultant.</h2>
            <p className={`${styles.paragraph} max-w-[550px] mt-5`}>
                I operate through <span className="text-white font-semibold">rePWER</span> and specialise in complex product and technology initiatives where clarity, structure and execution matter.
            </p>
            <p className={`${styles.paragraph} max-w-[550px] mt-2`}>
                I typically work at the intersection of business, product and engineering, helping organisations turn ambitious plans into working systems.
            </p>
            <p className={`${styles.paragraph} max-w-[550px] mt-4`}>
                Although my focus has been fintech and payments, my core strength is leading complex delivery regardless of domain, aligning leadership, creating shared understanding and keeping execution moving in environments with many dependencies.
            </p>
            <p className={`${styles.paragraph} max-w-[550px] mt-4 italic`}>
                My style is hands-on and structured. I focus on building clarity early, reducing risk through transparency and helping teams deliver real outcomes, not just plans.
            </p>
            <p className={`${styles.paragraph} max-w-[550px] mt-6 text-gradient font-semibold`}>
                Based in Vaasa, Finland. Remote-first and available for on-site work when needed.
            </p>
        </div>

        <div className={layout.sectionImg}>
            <div className="relative w-full h-full flex justify-center items-center">
                <div className="absolute z-[0] w-[60%] h-[60%] rounded-full blue__gradient" />
                <div className="z-[1] p-10 bg-black-gradient-2 rounded-[20px] box-shadow">
                    <h3 className="font-inter font-bold text-white text-[40px] leading-[50px] text-center">
                        RE<span className="text-gradient">PWER</span>
                    </h3>
                    <p className="font-inter font-normal text-dimWhite text-[18px] leading-[30.8px] text-center mt-2">
                        Structured Momentum.
                    </p>
                </div>
            </div>
        </div>
    </section>
);

export default About;
