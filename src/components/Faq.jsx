import { useState } from "react";
import "./Faq.css";

const faqData = [
  {
    question: "What is StreamFlix?",
    answer:
      "StreamFlix is a movie and TV show discovery platform where you can explore trending, popular, and top-rated content from around the world. You can search movies, view details, and manage your profile securely using Google authentication.",
  },
  {
    question: "Is StreamFlix free to use?",
    answer:
      "Yes, StreamFlix is completely free to use. You only need to sign in using Google to access personalized features like saved profiles and protected routes.",
  },
  {
    question: "Where does the movie data come from?",
    answer:
      "All movie and TV show data on StreamFlix is fetched from The Movie Database (TMDB) API, which provides up-to-date and reliable information including posters, ratings, and descriptions.",
  },
  {
    question: "Do I need to create an account?",
    answer:
      "You don’t need to create a separate account. Simply log in using your Google account, and you’re good to go. This keeps your experience secure and simple.",
  },
  {
    question: "Can I use StreamFlix on mobile devices?",
    answer:
      "Yes, StreamFlix is fully responsive and works smoothly on mobile phones, tablets, laptops, and desktops through any modern web browser.",
  },
  {
    question: "Is StreamFlix safe for kids?",
    answer:
      "StreamFlix only displays publicly available movie information. However, parental guidance is recommended as content ratings vary depending on the movie data provided by TMDB.",
  },
];

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <h2 className="faq-title">Frequently Asked Questions</h2>

      <div className="faq-list">
        {faqData.map((item, index) => (
          <div className="faq-item" key={index}>
            <button className="faq-question" onClick={() => toggleFAQ(index)}>
              <span>{item.question}</span>
              <span
                className={`faq-icon ${
                  activeIndex === index ? "open" : ""
                }`}
              >
                +
              </span>
            </button>

            <div
              className={`faq-answer ${
                activeIndex === index ? "show" : ""
              }`}
            >
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faq;
