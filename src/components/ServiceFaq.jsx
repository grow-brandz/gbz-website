import { useState } from "react";

const inactiveFaqIcon = `
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="44" height="44" rx="22" fill="#EFECFD"/>
  <path d="M16 19L22 25L28 19" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" stroke-linejoin="round"/>
  </svg>
`;

const activeFaqIcon = `
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="44" height="44" rx="22" fill="#6842EF"/>
  <path d="M16 19L22 25L28 19" stroke="#EFECFD" strokeWidth="2" strokeLinecap="round" stroke-linejoin="round"/>
  </svg>
`;

function ServiceFaq({ title, items }) {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="homeFAQ">
      <h2>{title}</h2>
      <div className="FAQ">
        {items.map((item, index) => {
          const paragraphs = Array.isArray(item.answer)
            ? item.answer
            : [item.answer];

          return (
            <div
              key={item.question}
              className={`faqItem ${activeIndex === index ? "open" : ""}`}
              onClick={() =>
                setActiveIndex(activeIndex === index ? null : index)
              }
            >
              <div className="faqQuestion">
                {item.question}
                <div
                  className={`faqIcon ${activeIndex === index ? "rotate" : ""}`}
                  dangerouslySetInnerHTML={{
                    __html:
                      activeIndex === index ? activeFaqIcon : inactiveFaqIcon,
                  }}
                />
              </div>
              {activeIndex === index &&
                paragraphs.map((paragraph) => (
                  <p className="faqAnswer" key={paragraph}>
                    {paragraph}
                  </p>
                ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ServiceFaq;
