import { quotes } from '../assets';

const FeedbackCard = ({ content, name, title, img }) => (
  <div className="flex justify-between flex-col px-8 py-10 rounded-[20px] w-full h-full feedback-card">
    <img src={quotes} alt="double_quotes" className="w-[42px] h-[27px] object-contain" />
    <p className="font-inter font-normal text-[16px] leading-[28px] text-white my-8 whitespace-pre-wrap">{content}</p>

    <div className="flex flex-row items-center mt-auto">
      <img src={img} alt={name} className="w-[64px] h-[64px] rounded-full" />

      <div className="flex flex-col ml-4">
        <h4 className="font-inter font-semibold text-[20px] leading-[32px] text-white">{name}</h4>
        <p className="font-inter font-normal text-[16px] leading-[24px] text-dimWhite">{title}</p>
      </div>
    </div>
  </div>
);

export default FeedbackCard